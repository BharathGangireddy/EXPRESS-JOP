function authentication(req, res, next) {
    console.log("Authentication"),
    next() // sends to next middleWare
}

module.exports = authentication
