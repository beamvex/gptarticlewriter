import axios from "axios";
import * as fs from "fs";

async function saveImageToLocalFile(url: string, localPath: string) {
  try {
    // Download the image
    const response = await axios.get(url, { responseType: "arraybuffer" });

    // Write the image data to a file
    fs.writeFileSync(localPath, response.data);
    console.log("Image downloaded and saved successfully to", localPath);
  } catch (error) {
    console.error("Error saving image:", error);
  }
}

export const generateImage = async (
  apikey: string,
  prompt: string,
  imagePath: string
) => {
  try {
    const response = await axios.post(
      "https://api.openai.com/v1/images/generations",
      {
        prompt,
        n: 1, // Number of images to generate
        size: "1024x1024", // Image size
        model: "dall-e-3",
      },
      {
        headers: {
          Authorization: `Bearer ${apikey}`,
          "Content-Type": "application/json",
        },
      }
    );

    const imageUrl = response.data.data[0].url;
    console.log("Generated Image URL:", imageUrl);

    await saveImageToLocalFile(imageUrl, imagePath);
  } catch (error) {
    console.error("Error generating image:", JSON.stringify(error, null, 2));
  }
};
