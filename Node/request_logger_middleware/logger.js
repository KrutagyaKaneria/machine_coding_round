const requestLogger = (req,res,next) => {
    const method = req.method;
    const url = req.originalUrl;
    const timmestamp = new Date().toISOString();

    console.log(`[${timmestamp}] ${method} ${url}`);
    next();
};

module.exports = requestLogger;