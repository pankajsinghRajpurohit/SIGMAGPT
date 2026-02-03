import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.API, // Gemini API key
});

const getGeminiAPIResponse = async (message) => {
  try {
    const response = await ai.models.generateContent({
model: "gemini-2.5-flash",
      contents: message, //   input 
    });

    // Same role as: data.choices[0].message.content
    return response.text;
  } catch (err) {
    console.error("Gemini error:", err.message);
  }
};

export default getGeminiAPIResponse;


// import { OpenRouter } from "@openrouter/sdk";

// const openrouter = new OpenRouter({
//   apiKey: process.env.OPENROUTER_API_KEY, // ✅ FIXED
// });

// const getGeminiAPIResponse = async (message) => {
//     try {
//     const response = await openrouter.chat.send({
//       model: "openai/gpt-3.5-turbo", // ✅ FREE MODEL
//       messages: [
//         {
//           role: "user",
//           content: message,
//         },
//       ],
//     });
//     return response.choices[0].message.content;

//   } catch (err) {
//     console.error("OpenRouter error:", err.message);
//     return null; // 🔒 never crash DB
//   }
// };

// export default getGeminiAPIResponse;
