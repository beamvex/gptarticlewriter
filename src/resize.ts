import { createCanvas, loadImage, CanvasRenderingContext2D } from "canvas";
import * as fs from "fs";

const MAX_LINE_WIDTH = 1000; // Maximum width for each line of text

const wrapText = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  lineHeight: number
) => {
  const words = text.split(" ");
  let line = "";

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;

    if (testWidth > MAX_LINE_WIDTH && n > 0) {
      ctx.fillText(line, x, y);
      line = words[n] + " ";
      y += lineHeight; // Move down for the next line
    } else {
      line = testLine;
    }
  }

  ctx.fillText(line, x, y); // Draw the last line
};

// Function to resize an image
export const resizeImage = async (
  inputPath: string,
  outputPath: string,
  width: number,
  height: number
) => {
  try {
    // Load the original image
    const image = await loadImage(inputPath);

    // Create a new canvas with the desired width and height
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d");

    // Draw the image onto the canvas, resizing it
    ctx.drawImage(image, 0, 0, width, height);

    // Save the new image to the specified output path
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync(outputPath, buffer);

    console.log(`Resized image saved to ${outputPath}`);
  } catch (error) {
    console.error("Error resizing image:", error);
  }
};

export const createThumbnail = async (
  inputPath: string,
  outputPath: string,
  text: string
) => {
  // Load the original image
  const image = await loadImage(inputPath);

  // Create a new canvas with double the width and the same height
  const canvas = createCanvas(image.width * 2, image.height);
  const ctx = canvas.getContext("2d");

  // Fill the canvas with a black background
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw the original image on the left
  ctx.drawImage(image, 0, 0);

  // Set up the text style
  ctx.font = "bold 122px Arial"; // Adjust font size and type as needed
  ctx.fillStyle = "#FFCC00"; // Bright color for text
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  // Calculate the position for the text (right-hand side)
  const textX = image.width + 40; // Slightly offset from the edge
  const textY = 80; // Center vertically

  // Wrap and draw the text
  wrapText(ctx, text, textX, textY, 132); // Line height is set to 30 pixels

  // Save the new image to the specified output path
  const buffer = canvas.toBuffer("image/png");
  fs.writeFileSync(outputPath, buffer);
  console.log(`Resized image with text saved to ${outputPath}`);
};
