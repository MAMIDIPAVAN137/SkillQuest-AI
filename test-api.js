const fs = require('fs');

async function run() {
  const r = await fetch('http://localhost:3000/api/certificate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      userName: "Pandu",
      courseName: "JavaScript",
      level1Score: 85,
      level2Score: 100,
      issueDate: new Date().toISOString()
    })
  });
  console.log("STATUS:", r.status);
  const text = await r.text();
  console.log("RESPONSE:", text);
}
run();
