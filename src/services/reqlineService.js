/*'
    *Services*
    Data Validation
*/
function parseReqline(reqline) {
    if (!reqline || typeof reqline !== "string") {
        throw new Error("Missing reqline input");
    }

    // Check for delimiter spacing
    if (reqline.includes(" |") === false || reqline.includes("| ") === false) {
        throw new Error("Invalid spacing around pipe delimiter");
    }

    // Split using pipe and trim
    const parts = reqline.split("|").map(p => p.trim());

    // HTTP Validation
    if (!parts[0].startsWith("HTTP ")) {
        throw new Error("Missing required HTTP keyword");
    }
    const httpParts = parts[0].split(" ");
    if (httpParts.length !== 2) throw new Error("Invalid HTTP section format");
    if (httpParts[0] !== "HTTP") throw new Error("Missing required HTTP keyword");
    const method = httpParts[1];
    if (!["GET", "POST"].includes(method)) {
        throw new Error("Invalid HTTP method. Only GET and POST are supported");
    }

    // URL Validation
    if (!parts[1].startsWith("URL ")) {
        throw new Error("Missing required URL keyword");
    }
    const url = parts[1].split(" ")[1];
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        throw new Error("Invalid URL format");
    }

    let headers = {};
    let query = {};
    let body = {};

    // Validating HEADERS, QUERY AND BODY
    for (let i = 2; i < parts.length; i++) {
        const section = parts[i];
        if (section.startsWith("HEADERS ")) {
            try {
                headers = JSON.parse(section.substring(8));
            } catch {
                throw new Error("Invalid JSON format in HEADERS section");
            }
        } else if (section.startsWith("QUERY ")) {
            try {
                query = JSON.parse(section.substring(6));
            } catch {
                throw new Error("Invalid JSON format in QUERY section");
            }
        } else if (section.startsWith("BODY ")) {
            try {
                body = JSON.parse(section.substring(5));
            } catch {
                throw new Error("Invalid JSON format in BODY section");
            }
        } else {
            throw new Error("Keywords must be uppercase");
        }
    }

    // URL
    let full_url = url;
    const queryKeys = Object.keys(query);
    if (queryKeys.length > 0) {
        const queryString = queryKeys.map(k => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`).join("&");
        full_url += `?${queryString}`;
    }

    return {
        method,
        url,
        headers,
        query,
        body,
        full_url
    };
}

module.exports = { parseReqline };
