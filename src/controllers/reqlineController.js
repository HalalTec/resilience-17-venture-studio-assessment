// src/controllers/reqlineController.js
const axios = require("axios");
const { parseReqline } = require("../services/reqlineService");

async function handleReqline(req, res) {
    try {
        const { reqline } = req.body;
        const parsed = parseReqline(reqline);

        const start = Date.now();
        const response = await axios({
            method: parsed.method.toLowerCase(),
            url: parsed.full_url,
            headers: parsed.headers,
            data: parsed.body
        });
        const stop = Date.now();

        res.status(200).json({
            request: {
                query: parsed.query,
                body: parsed.body,
                headers: parsed.headers,
                full_url: parsed.full_url
            },
            response: {
                http_status: response.status,
                duration: stop - start,
                request_start_timestamp: start,
                request_stop_timestamp: stop,
                response_data: response.data
            }
        });

    } catch (err) {
        if (err.response && err.response.status === 404) {
        res.status(404).json({
            error: true,
            message: "The requested resource was not found (404)."
        });
    }else {
        res.status(400).json({
            error: true,
            message: err.message
        });
    }
        
    }
}

module.exports = { handleReqline };
