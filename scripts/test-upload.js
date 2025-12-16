const fs = require('fs');
const path = require('path');

async function testUpload() {
    const filePath = path.join(process.cwd(), 'public', 'kumar.pdf');
    const fileBuffer = fs.readFileSync(filePath);
    const blob = new Blob([fileBuffer], { type: 'application/pdf' });

    const formData = new FormData();
    formData.append('file', blob, 'kumar.pdf');

    try {
        console.log("Uploading...");
        const res = await fetch('http://localhost:3000/api/parse-resume', {
            method: 'POST',
            body: formData,
        });

        if (!res.ok) {
            throw new Error(`Server responded with ${res.status}: ${res.statusText}`);
        }

        const json = await res.json();
        console.log("Response:", JSON.stringify(json, null, 2));
    } catch (err) {
        console.error("Test Failed:", err);
    }
}

testUpload();
