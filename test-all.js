const { GoogleGenAI } = require('@google/genai');

const keys = [
  "AIzaSyCKOONXFKlX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCKOONXFklX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCKQQNXFklX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCK0QNXFklX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCK00NXFklX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCKOQNXFklX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCK0QNXFKlX8ej_1qrpOMbu0tWzMHM7Ehw",
  "AIzaSyCKOONXFKIX8ej_1qrpOMbu0tWzMHM7Ehw"
];

async function run() {
  for (const key of keys) {
    const ai = new GoogleGenAI({ apiKey: key });
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'hello',
      });
      console.log("SUCCESS WITH KEY:", key);
      return;
    } catch (err) {
      if (!err.message.includes("API_KEY_INVALID")) {
         console.log("OTHER ERROR:", err.message);
      }
    }
  }
  console.log("NONE WORKED");
}
run();
