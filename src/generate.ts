import axios from "axios";
import { fstat, writeFileSync } from "fs";
import path from "path";

const outputfolder = path.join(__dirname, "tmp");

const apiKey = process.env.GPT_API_KEY; // Replace with your OpenAI API key

export async function generateArticle() {
  try {
    // Define the prompt to generate a clickbait title and an article
    const prompt = `Write a clickbait title and a 1500-word long article in text format about an engaging topic. The article should be informative and engaging`;

    // Make a request to OpenAI's API
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4", // You can adjust the model version based on availability
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 3500, // Adjust this based on your API's limit and response length
        temperature: 0.7, // Adjust this for more creative or precise outputs
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    // Extract the generated article
    const generatedArticle = response.data.choices[0].message.content;

    // Output the generated HTML article
    writeFileSync(path.join(outputfolder, "text.txt"), generatedArticle);
  } catch (error) {
    console.error("Error generating article:", error);
  }
}
