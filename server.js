const express = require("express");
const path = require("path");
// const { Server } = require("http");


const app = express();

const expressServer = app.listen(8000, () => {
    console.log("express server listening on post 8000");
});


const io = require("socket.io")(expressServer);
// const io = require(Socket)



app.use(express.static(path.join(__dirname, "/web_rtc_demo/build")));

io.on("connection", (socket) => {
    console.log("connecting....")
    console.log("connected with socket id :- ", socket.id);
})