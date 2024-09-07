import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { Readable } from "stream";
import fs from "fs";

// Function to upload a file to S3
export async function uploadFileToS3(
  bucketName: string,
  key: string,
  filePath: string
): Promise<void> {
  // Create an S3 client
  const s3Client = new S3Client({});

  try {
    // Read the file as a stream
    const fileStream: Readable = fs.createReadStream(filePath);

    // Create the PutObjectCommand to upload the file
    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: fileStream,
    });

    // Send the command to upload the file
    await s3Client.send(command);

    console.log(`File uploaded successfully to ${bucketName}/${key}`);
  } catch (error) {
    console.error("Error uploading file:", error);
  }
}
