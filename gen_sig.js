const crypto = require('crypto');
const secret = 'mysecret';
const payload = { "object": "instagram", "entry": [{ "id": "123", "messaging": [{ "message": "Hello World" }] }] };
const signature = 'sha256=' + crypto.createHmac('sha256', secret).update(JSON.stringify(payload)).digest('hex');
console.log(signature);
