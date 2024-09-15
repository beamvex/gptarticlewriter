import axios from "axios";
import { writeFileSync } from "fs";
import { makeSafeS3Key } from "./utils";

export async function generateArticle(
  apiKey: string,
  topic: string
): Promise<
  | {
      filename: string;
      textFilename: string;
      videofilename: string;
      title: string;
      content: string;
    }
  | undefined
> {
  try {
    // Define the prompt to generate a clickbait title and an article
    const prompt = `Write a clickbait title and a 1500-word long article in json with title, content keys using new line escapes about ${topic}. The article should be informative and engaging. Please ensure you only respond with valid json with no bad control characters.`;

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

    const content = response.data.choices[0].message.content;

    console.log(content);

    // Extract the generated article
    const generatedArticle = JSON.parse(content);

    const title = generatedArticle.title;
    const filename = makeSafeS3Key(title) + ".json";

    // Output the generated HTML article
    writeFileSync(filename, JSON.stringify(generatedArticle));

    const textFilename = makeSafeS3Key(title) + ".txt";
    const textFile =
      generatedArticle["title"] + "\n\n" + generatedArticle["content"];

    console.log(textFile);

    writeFileSync(textFilename, textFile);

    const videofilename = makeSafeS3Key(title) + ".mp4";

    return {
      filename,
      textFilename,
      videofilename,
      title,
      content: generatedArticle["content"],
    };
  } catch (error) {
    console.error("Error generating article:", error);
  }
  return undefined;
}
