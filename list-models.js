const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');

async function main() {
    try {
        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyBmPh8SPuXxHTpIgwjOd3HjorMv-KlHESk');
        const data = await response.json();

        if (data.models) {
            const names = data.models.map(m => m.name).join('\n');
            fs.writeFileSync('available_models.txt', names);
            console.log('Saved to available_models.txt');
        } else {
            fs.writeFileSync('available_models.txt', JSON.stringify(data, null, 2));
        }

    } catch (e) {
        console.error('ERROR:', e);
    }
}

main();
