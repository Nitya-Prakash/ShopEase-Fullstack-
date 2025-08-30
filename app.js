const express = require("express");
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const expressSession = require("express-session");
const index = require("./routes/index");
const userRouter = require("./routes/userRouter");
const ownerRouter = require("./routes/adminRouter");
const db = require("./config/mongooseConnection");

require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());
app.use(
  expressSession({
    resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET,
  })
);
app.use(flash());

app.set("view engine", "ejs");

app.use("/", index);
app.use("/user", userRouter);
app.use("/admin", ownerRouter);

app.listen(3000);
