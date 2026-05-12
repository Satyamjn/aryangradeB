import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import socket from "../socket";

const VideoComponent = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { videoId } = location.state || {};

    const [selectedVideo, setSelectedVideo] = useState(null);
    const [selectedQuality, setSelectedQuality] = useState("720p");
    const [selectedCaption, setSelectedCaption] = useState(null);
    const [showQualityMenu, setShowQualityMenu] = useState(false);
    const [showCaptionMenu, setShowCaptionMenu] = useState(false);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newComment, setNewComment] = useState("");
    const [showAllComments, setShowAllComments] = useState(false);
    const [videoKey, setVideoKey] = useState(0); // Force video re-render

    const videoRef = useRef(null);
    const commentsEndRef = useRef(null);

    // Fetch video details when component mounts
    useEffect(() => {
        if (videoId) {
            fetchVideoDetails();
        } else {
            setError("No video ID provided");
            setLoading(false);
        }
    }, [videoId]);

    // Socket connection
    useEffect(() => {
        socket.connect();

        socket.on("connect", () => {
            console.log("🟢 Socket connected:", socket.id);
        });

        socket.on("disconnect", () => {
            console.log("🔴 Socket disconnected");
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // Live comments listener
    useEffect(() => {
        if (!selectedVideo) return;

        socket.on("liveCommentList", (res) => {
            const formattedComments = (res.data || []).map((item) => ({
                id: item._id,
                user: item.userId?.name || "User",
                userImage: item.userId?.user_image || null,
                text: item.comment,
                time: new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                date: new Date(item.createdAt).toLocaleDateString(),
                likes: 0,
            }));

            setComments(formattedComments);
        });

        return () => {
            socket.off("liveCommentList");
        };
    }, [selectedVideo]);

    // Scroll to bottom of comments when new comment is added
    useEffect(() => {
        commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [comments]);

    const fetchVideoDetails = async () => {
        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://157.66.191.24:3031/api/website/getPopularVideosDetails",
                { videoId },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    }
                }
            );

            if (response.data.success && response.data.data) {
                const videoData = response.data.data;

                // Transform API response to match our video format
                const video = {
                    id: videoData._id,
                    title: videoData.title,
                    thumbnail: `http://157.66.191.24:3031/uploads/${videoData.thumbNail}`,
                    videoUrl: `http://157.66.191.24:3031/videos/${videoData.video}`, // Changed from /videos/ to /uploads/
                    qualities: videoData.qualities || {},
                    captions: videoData.captions || [],
                    duration: videoData.duration || "0:00",
                    description: videoData.description || "",
                    uploadDate: videoData.createdAt || new Date().toISOString(),
                    views: videoData.views || 0,
                    uploader: videoData.userId?.name || "Uploader",
                    uploaderImage: videoData.userId?.user_image || null,
                };

                setSelectedVideo(video);

                // Set default quality if available
                if (videoData.qualities && Object.keys(videoData.qualities).length > 0) {
                    const qualities = Object.keys(videoData.qualities);
                    if (qualities.includes("720p")) {
                        setSelectedQuality("720p");
                    } else {
                        setSelectedQuality(qualities[0]);
                    }
                }

                // Set default caption if available
                if (videoData.captions && videoData.captions.length > 0) {
                    setSelectedCaption(videoData.captions[0]);
                }

                // Join live chat
                socket.emit("joinLive", {
                    videoId: video.id,
                    page: 1,
                    limit: 50,
                });
            } else {
                setError("Failed to fetch video details");
            }
        } catch (err) {
            console.error("Error fetching video details:", err);
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const getVideoUrlWithQuality = () => {
        if (!selectedVideo) return "";

        // If no quality selected or quality doesn't exist, return original video
        if (!selectedQuality || !selectedVideo.qualities || !selectedVideo.qualities[selectedQuality]) {
            return selectedVideo.videoUrl;
        }

        // Construct URL for quality version
        const qualityFile = selectedVideo.qualities[selectedQuality];
        return `http://157.66.191.24:3031/videos/${qualityFile}`;
    };

    const getCaptionUrl = (caption) => {
        if (!caption || !caption.url) return "";
        return `http://157.66.191.24:3031/uploads/${caption.url}`;
    };

    const handleAddComment = async () => {
        if (!newComment.trim() || !selectedVideo) return;

        try {
            const token = localStorage.getItem("token");

            const res = await axios.post(
                "http://157.66.191.24:3031/api/website/addLiveComment",
                {
                    videoId: selectedVideo.id,
                    comment: newComment
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            const savedComment = res.data.data;

            setComments(prev => [
                ...prev,
                {
                    id: savedComment._id,
                    user: "You",
                    text: savedComment.comment,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    date: new Date().toLocaleDateString(),
                    likes: 0
                }
            ]);

            setNewComment("");
        } catch (err) {
            console.error("Comment add failed", err);
            alert("Failed to add comment. Please try again.");
        }
    };

    const handleQualityChange = (quality) => {
        setSelectedQuality(quality);
        setShowQualityMenu(false);
        // Force video to re-render with new source
        setVideoKey(prev => prev + 1);
    };

    const handleCaptionChange = (caption) => {
        setSelectedCaption(caption);
        setShowCaptionMenu(false);
        // Force video to re-render with new caption
        setVideoKey(prev => prev + 1);
    };

    const displayedComments = showAllComments ? comments : comments.slice(0, 5);

    if (loading) {
        return (
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                background: "#0f0f0f",
                color: "#fff"
            }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <span className="ms-3">Loading video...</span>
            </div>
        );
    }

    if (error || !selectedVideo) {
        return (
            <div style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                background: "#0f0f0f",
                color: "#fff",
                padding: "20px",
                textAlign: "center"
            }}>
                <h3 className="mb-3">Error Loading Video</h3>
                <p className="mb-4">{error || "Video not found"}</p>
                <button
                    onClick={() => navigate(-1)}
                    className="btn btn-primary"
                    style={{
                        padding: "10px 20px",
                    }}
                >
                    Go Back
                </button>
            </div>
        );
    }

    const videoUrl = getVideoUrlWithQuality();
    const captionUrl = selectedCaption ? getCaptionUrl(selectedCaption) : null;

    return (
        <div className="container-fluid" style={{
            backgroundColor: "#0f0f0f",
            minHeight: "100vh",
            color: "#fff"
        }}>
            <div className="row g-4 mt-0">
                {/* Left Column - Video Player */}
                <div className="col-lg-8 col-xl-9">
                    {/* Video Player */}
                    <div className="position-relative" style={{
                        backgroundColor: "#000",
                        borderRadius: "12px",
                        overflow: "hidden",
                        aspectRatio: "16/9"
                    }}>
                        <video
                            key={videoKey} // This forces re-render when quality/caption changes
                            ref={videoRef}
                            autoPlay
                            controls
                            playsInline
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                            }}
                        >
                            <source src={videoUrl} type="video/mp4" />
                            
                            {/* Show warning if browser doesn't support video */}
                            Your browser does not support the video tag.
                            
                            {/* CAPTION TRACK */}
                            {selectedCaption && captionUrl && (
                                <track
                                    key={selectedCaption.lang}
                                    kind="subtitles"
                                    srcLang={selectedCaption.lang}
                                    src={captionUrl}
                                    label={selectedCaption.label}
                                    default
                                />
                            )}
                        </video>

                        {/* Quality Control */}
                        {selectedVideo.qualities && Object.keys(selectedVideo.qualities).length > 0 && (
                            <div className="position-absolute" style={{ top: "20px", right: "20px", zIndex: 1000 }}>
                                <div className="dropdown">
                                    <button
                                        className="btn btn-dark btn-sm dropdown-toggle"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            setShowQualityMenu(!showQualityMenu);
                                            setShowCaptionMenu(false);
                                        }}
                                        style={{
                                            background: "rgba(0,0,0,0.8)",
                                            border: "1px solid rgba(255,255,255,0.3)"
                                        }}
                                    >
                                        Quality: {selectedQuality}
                                    </button>

                                    {showQualityMenu && (
                                        <div className="dropdown-menu show" style={{
                                            background: "rgba(0,0,0,0.95)",
                                            border: "1px solid rgba(255,255,255,0.2)",
                                            minWidth: "100px"
                                        }}>
                                            {Object.keys(selectedVideo.qualities).map(quality => (
                                                <button
                                                    key={quality}
                                                    className="dropdown-item"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        e.preventDefault();
                                                        handleQualityChange(quality);
                                                    }}
                                                    style={{
                                                        color: selectedQuality === quality ? "#3ea6ff" : "#fff",
                                                        backgroundColor: selectedQuality === quality ? "rgba(255,255,255,0.1)" : "transparent"
                                                    }}
                                                >
                                                    {quality}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Captions Control */}
                        {selectedVideo.captions && selectedVideo.captions.length > 0 && (
                            <div className="position-absolute" style={{ top: "20px", left: "20px", zIndex: 1000 }}>
                                <div className="dropdown">
                                    <button
                                        className="btn btn-dark btn-sm dropdown-toggle"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            setShowCaptionMenu(!showCaptionMenu);
                                            setShowQualityMenu(false);
                                        }}
                                        style={{
                                            background: "rgba(0,0,0,0.8)",
                                            border: "1px solid rgba(255,255,255,0.3)"
                                        }}
                                    >
                                        CC: {selectedCaption?.label || "Off"}
                                    </button>

                                    {showCaptionMenu && (
                                        <div className="dropdown-menu show" style={{
                                            background: "rgba(0,0,0,0.95)",
                                            border: "1px solid rgba(255,255,255,0.2)",
                                            minWidth: "100px"
                                        }}>
                                            <button
                                                className="dropdown-item"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    setSelectedCaption(null);
                                                    setShowCaptionMenu(false);
                                                    setVideoKey(prev => prev + 1);
                                                }}
                                                style={{
                                                    color: !selectedCaption ? "#3ea6ff" : "#fff",
                                                    backgroundColor: !selectedCaption ? "rgba(255,255,255,0.1)" : "transparent"
                                                }}
                                            >
                                                Off
                                            </button>
                                            {selectedVideo.captions.map(caption => (
                                                <button
                                                    key={caption._id || caption.lang}
                                                    className="dropdown-item"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        e.preventDefault();
                                                        handleCaptionChange(caption);
                                                    }}
                                                    style={{
                                                        color: selectedCaption?.lang === caption.lang ? "#3ea6ff" : "#fff",
                                                        backgroundColor: selectedCaption?.lang === caption.lang ? "rgba(255,255,255,0.1)" : "transparent"
                                                    }}
                                                >
                                                    {caption.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Video Title and Info */}
                    <div className="mt-4">
                        <h1 className="h3 mb-3" style={{ color: "#fff" }}>
                            {selectedVideo.title}
                        </h1>

                  
                     

                        {/* Comments Section */}
                        <div className="card mb-4" style={{
                            backgroundColor: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)"
                        }}>
                            <div className="card-header" style={{
                                backgroundColor: "rgba(255,255,255,0.08)",
                                borderBottom: "1px solid rgba(255,255,255,0.1)"
                            }}>
                                <h5 className="mb-0" style={{ color: "white" }}>
  Comments{" "}
  <span className="badge bg-secondary ms-2" style={{ color: "white" }}>
    {comments.length}
  </span>
</h5>

                            </div>

                            {/* Comments Container with Scrollbar */}
                            <div className="card-body p-0">
                                <div className="p-3" style={{
                                    maxHeight: "400px",
                                    overflowY: "auto"
                                }}>
                                    {displayedComments.length === 0 ? (
                                        <div className="text-center text-muted py-4">
                                            No comments yet. Be the first to comment!
                                        </div>
                                    ) : (
                                        displayedComments.map(comment => (
                                            <div key={comment.id} className="mb-3 pb-3 border-bottom" style={{
                                                borderColor: "rgba(255,255,255,0.1)"
                                            }}>
                                                <div className="d-flex">
                                                    {comment.userImage ? (
                                                        <img
                                                            src={`http://157.66.191.24:3031/uploads/${comment.userImage}`}
                                                            alt={comment.user}
                                                            className="rounded-circle me-3"
                                                            style={{ width: "40px", height: "40px", objectFit: "cover" }}
                                                        />
                                                    ) : (
                                                        <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-3"
                                                            style={{ width: "40px", height: "40px" }}>
                                                            <span className="fw-bold">{comment.user.charAt(0)}</span>
                                                        </div>
                                                    )}

                                                    <div style={{ flex: 1 }}>
                                                        <div className="d-flex justify-content-between align-items-start mb-1">
                                                            <h6 className="mb-0" style={{ color: "#fff" }}>{comment.user}</h6>
                                                            <small className="text-muted">{comment.time}</small>
                                                        </div>
                                                        <small className="text-muted d-block mb-1">{comment.date}</small>
                                                        <p className="mb-0" style={{ color: "#ddd", fontSize: "0.95rem" }}>
                                                            {comment.text}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                    <div ref={commentsEndRef} />
                                </div>

                                {/* Show More/Less Button */}
                                {comments.length > 5 && (
                                    <div className="text-center py-3 border-top" style={{
                                        borderColor: "rgba(255,255,255,0.1)"
                                    }}>
                                        <button
                                            className="btn btn-outline-light btn-sm"
                                            onClick={() => setShowAllComments(!showAllComments)}
                                        >
                                            {showAllComments ? "Show Less" : `Show All Comments (${comments.length})`}
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Comment Input */}
                            <div className="card-footer" style={{
                                backgroundColor: "rgba(255,255,255,0.08)",
                                borderTop: "1px solid rgba(255,255,255,0.1)"
                            }}>
                                <div className="d-flex align-items-center mb-2">
                                    <div className="rounded-circle bg-primary d-flex align-items-center justify-content-center me-3"
                                        style={{ width: "36px", height: "36px" }}>
                                        <span className="fw-bold">Y</span>
                                    </div>
                                    <div className="flex-grow-1">
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    handleAddComment();
                                                }
                                            }}
                                            placeholder="Add a comment..."
                                            style={{
                                                backgroundColor: "rgba(255,255,255,0.1)",
                                                border: "1px solid rgba(255,255,255,0.2)",
                                                color: "#fff"
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={handleAddComment}
                                        disabled={!newComment.trim()}
                                    >
                                        Post Comment
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoComponent;