const { POST } = require('./.next/server/app/api/certificate/route.js');
async function test() {
  const req = {
    json: async () => ({
      userName: "Pandu",
      courseName: "JavaScript",
      level1Score: 85,
      level2Score: 100,
      issueDate: new Date().toISOString()
    })
  };
  console.log("running");
  const res = await POST(req);
  console.log(res);
}
test().catch(e => console.error(e));
