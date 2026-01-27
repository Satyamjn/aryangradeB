import React from "react";

const AboutUs = () => {
  return (
    <div
      className="container"
      style={{
        paddingTop: "70px",
        paddingBottom: "70px",
        fontFamily: "'Georgia', serif",
      }}
    >
      {/* MY STORY */}
      <div className="row">
        <div className="col-12">
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "500",
              letterSpacing: "1px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "5px",
                height: "28px",
                backgroundColor: "#ff7a00",
                marginRight: "12px",
                verticalAlign: "middle",
              }}
            ></span>
            MY <span style={{ color: "#ff7a00" }}>STORY</span>
          </h2>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.9",
              color: "#000",
              maxWidth: "1050px",
            }}
          >
            I’m a Chartered Accountant by qualification and a teacher by passion.
            My journey began in the classroom, where I loved simplifying complex
            finance topics for my students. In 2019, I uploaded my very first
            video on the stock market to YouTube. What started as a simple
            experiment soon turned into a viral hit—and that's when I discovered
            the immense power of digital education. Since then, there’s been no
            looking back.
            <br />
            <br />
            Today, I’ve built a vibrant community of over 8 million followers
            across YouTube and other social media platforms, all bound by one
            common goal: to understand money better and make smarter financial
            decisions. My mission is simple—to make financial literacy accessible
            and relatable to everyone.
            <br />
            <br />
            Whether you’re a student, a working professional, a homemaker, or a
            retiree, I believe it’s never too early or too late to take control
            of your finances. Through my YouTube videos and online courses, I
            strive to break down complex concepts into fun, bite-sized, and
            actionable lessons that empower people to secure their financial
            future.
          </p>
        </div>
      </div>

      {/* IMAGE + WHAT WE DO */}
      <div className="row align-items-start" style={{ marginTop: "80px" }}>
        {/* IMAGE */}
        <div className="col-md-5">
          <img
            src="public/assets/bot.png"
            alt="About"
            style={{
              width: "100%",
              maxWidth: "420px",
              height: "auto",
              borderRadius: "2px",
            }}
          />
        </div>

        {/* WHAT WE DO */}
        <div className="col-md-7">
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "500",
              letterSpacing: "1px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "5px",
                height: "28px",
                backgroundColor: "#ff7a00",
                marginRight: "12px",
                verticalAlign: "middle",
              }}
            ></span>
            WHAT <span style={{ color: "#ff7a00" }}>WE</span> DO?
          </h2>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.9",
              color: "#000",
            }}
          >
            Empowering India—One City at a Time. Through our flagship initiative
            ‘Har Ghar Investor’, we’re bringing financial awareness straight to
            the people. We’ve successfully conducted power-packed events in
            cities like Pune, Mumbai, Bengaluru, and many more.
            <br />
            <br />
            These events are not just sessions—they’re movements. We're on a
            mission to take this initiative across India and beyond, with a
            special focus on financial inclusion and women empowerment.
            <br />
            <br />
            <strong>Courses for Every Level of Learner</strong>
            <br />
            Whether you’re just starting out or looking to level up your
            financial knowledge, we’ve got something for you. Our structured
            online courses are divided into Beginner, Intermediate, and Advanced
            levels and cover a wide range of topics like Basics of Stock Market,
            Magic of Mutual Funds, Fundamental Analysis, Technical Analysis, and
            much more.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
