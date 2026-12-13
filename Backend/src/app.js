const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

/* Render runs behind a proxy; needed for secure cookies */
app.set("trust proxy", 1)

/* allowed frontend origins (comma separated in FRONTEND_URL, no trailing slash) */
const allowedOrigins = [
    "http://localhost:5173",
    ...(process.env.FRONTEND_URL || "").split(",").map((o) => o.trim()).filter(Boolean)
]

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true
}))

/* health check */
app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)


/* global error handler: always reply with JSON */
app.use((err, req, res, next) => {
    console.error(err)

    if (err.status === 429 || err.status === 503) {
        return res.status(503).json({
            message: "The AI service is busy right now. Please try again in a minute."
        })
    }

    res.status(err.status || err.statusCode || 500).json({
        message: err.message || "Something went wrong on the server."
    })
})


module.exports = app