import { createCanvas, CanvasRenderingContext2D } from "canvas";
import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import fs from "fs";
import path from "path";

const width = 1280;
const height = 720;
const fps = 30;
const scrollSpeed = 2; // Adjust this value to change the scroll speed
const lineHeight = 60; // Height of each line, adjust if needed
const outputPath = path.join(__dirname, "scrolling_text_video.mp4");
const maxLineLength = 50; // Maximum length of each line

// Function to read text from a file
function readTextFromFile(filePath: string): string[] {
  try {
    const text = fs.readFileSync(filePath, "utf-8").trim();
    const lines = text.split("\n").flatMap(splitLongLine); // Split lines and adjust length
    return lines;
  } catch (error) {
    console.error("Error reading text file:", error);
    return ["Default scrolling text because file read failed."];
  }
}

// Function to split a line into smaller chunks of maxLineLength without breaking words
function splitLongLine(line: string): string[] {
  if (line.trim() === "") return [""]; // Preserve blank lines

  const words = line.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  words.forEach((word) => {
    // Check if adding the next word would exceed the max line length
    if ((currentLine + word).length > maxLineLength) {
      lines.push(currentLine.trim()); // Add the current line to the list
      currentLine = word + " "; // Start a new line with the current word
    } else {
      currentLine += word + " "; // Add word to the current line
    }
  });

  if (currentLine.trim() !== "") {
    lines.push(currentLine.trim()); // Push the last line if not empty
  }

  return lines;
}

// Read scrolling text from the text file
const lines = readTextFromFile(path.join(__dirname, "text.txt"));

// Calculate the required duration of the video based on text length
const totalHeight = lines.length * lineHeight + height; // Total height the text needs to travel
const duration = Math.ceil(totalHeight / scrollSpeed / fps); // Duration in seconds

// Function to render a frame with vertically scrolling text
function renderFrame(context: CanvasRenderingContext2D, frameNumber: number) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "black";
  context.fillRect(0, 0, width, height);

  context.font = "bold 48px Arial";
  context.fillStyle = "white";

  // Calculate the vertical position for the current frame
  const yOffset = height - frameNumber * scrollSpeed;

  // Render each line with scrolling effect
  lines.forEach((line, index) => {
    const yPosition = yOffset + index * lineHeight;
    // Only render lines that are visible within the canvas height
    if (yPosition > -lineHeight && yPosition < height + lineHeight) {
      context.fillText(line, 50, yPosition); // Adjust x-position as needed
    }
  });
}

// Function to generate frames and save them as PNGs
async function generateFrames() {
  const canvas = createCanvas(width, height);
  const context = canvas.getContext("2d");

  const totalFrames = fps * duration;
  for (let i = 0; i < totalFrames; i++) {
    renderFrame(context, i);
    const buffer = canvas.toBuffer("image/png");
    fs.writeFileSync(path.join(__dirname, `frame_${i}.png`), buffer);
  }
}

// Function to create a video from the generated frames
function createVideoFromFrames() {
  return new Promise<void>((resolve, reject) => {
    ffmpeg()
      .setFfmpegPath(ffmpegPath as string)
      .input(path.join(__dirname, "frame_%d.png"))
      .inputFPS(fps)
      .videoCodec("libx264")
      .outputOptions("-pix_fmt yuv420p")
      .output(outputPath)
      .on("end", () => {
        console.log("Video creation completed:", outputPath);
        resolve();
      })
      .on("error", (err) => {
        console.error("Error during video creation:", err);
        reject(err);
      })
      .run();
  });
}

// Main function to generate video
async function createScrollingTextVideo() {
  console.log("Generating frames...");
  await generateFrames();
  console.log("Creating video from frames...");
  await createVideoFromFrames();
  console.log("Cleaning up temporary frames...");

  // Cleanup frames
  const totalFrames = fps * duration;
  for (let i = 0; i < totalFrames; i++) {
    fs.unlinkSync(path.join(__dirname, `frame_${i}.png`));
  }

  console.log("Scrolling text video created successfully!");
}

createScrollingTextVideo().catch((error) => {
  console.error("Error:", error);
});
