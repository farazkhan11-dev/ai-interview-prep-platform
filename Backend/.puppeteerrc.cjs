const { join } = require("path")

/**
 * Store Chrome inside the project folder so it survives
 * from the build step to runtime on Render.
 */
module.exports = {
    cacheDirectory: join(__dirname, ".cache", "puppeteer")
}