const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');

async function main() {
    const genAI = new GoogleGenerativeAI('AIzaSyBmPh8SPuXxHTpIgwjOd3HjorMv-KlHESk');
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const result = await model.generateContent('Hello');
        fs.writeFileSync('result.txt', await result.response.text());
    } catch (e) {
        fs.writeFileSync('error.txt', JSON.stringify(e, null, 2) + '\n' + e.message);
    }
}

main();
