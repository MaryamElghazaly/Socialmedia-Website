import https from 'https';

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjoiNjk5MzZhYWYwNTZiZGI3NjI3YzgzNDEwIiwiaWF0IjoxNzcxMjY4ODEyLCJleHAiOjE3NzE4NzM2MTIsImF1ZCI6ImxpbmtlZC1wb3N0cy1jbGllbnQiLCJpc3MiOiJsaW5rZWQtcG9zdHMtYXBpIn0.LI5ZHQDKbCvou097oNXYhF9NZqP_uThF_Nsdv_jyaDI";

const options = {
    hostname: 'route-posts.routemisr.com',
    port: 443,
    path: '/posts',
    method: 'GET',
    headers: {
        'Content-Type': 'application/json',
        'token': token
    }
};

const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (d) => {
        body += d;
    });
    res.on('end', () => {
        try {
            const data = JSON.parse(body);
            if (data.data && data.data.posts) {
                const posts = data.data.posts;
                posts.slice(0, 1).forEach((p, index) => {
                    console.log(`Post ${index + 1}:`, JSON.stringify(p, null, 2));
                });
            }
        } catch (e) {
            console.error("Error parsing JSON:", e);
        }
    });
});

req.on('error', (error) => {
    console.error(error);
});

req.end();
