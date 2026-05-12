import { io } from "socket.io-client";

const socket = io("http://157.66.191.24:3031", {
  transports: ["websocket"],
  autoConnect: false, // manually connect
});

export default socket;
