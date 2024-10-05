import { google } from "googleapis";
import { OAuth2Client } from "google-auth-library";
const open = import("open");
import * as fs from "fs";
import * as readline from "readline";
import { redis } from "googleapis/build/src/apis/redis";

export function openAuthLogin(
  CLIENT_ID: string,
  CLIENT_SECRET: string
): OAuth2Client {
  const OAuth2 = google.auth.OAuth2;

  // Replace these with your own credentials

  const REDIRECT_URI = "https://localhost/recv"; // You can also use a production redirect URI

  const oauth2Client = new OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
  return oauth2Client;
}

// URL to authorize access
const getAuthUrl = (oauth2Client: OAuth2Client) => {
  const SCOPES = ["https://www.googleapis.com/auth/youtube.upload"];

  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
  });
};

// Authenticate and get the access token
const getAccessToken = async (
  oauth2Client: OAuth2Client,
  refreshtoken: string
) => {
  oauth2Client.setCredentials({ refresh_token: refreshtoken });
  return new Promise<string>((resolve) => {
    oauth2Client.getAccessToken((err, token) => {
      if (err || !token) {
        console.error("Error retrieving access token", err);
        return;
      }
      oauth2Client.setCredentials({ access_token: token });
      resolve(token);
    });
  });
};

export const uploadVideo = async (
  filePath: string,
  title: string,
  description: string,
  oauth2Client: OAuth2Client,
  refreshtoken: string,
  thumbnailPath: string
) => {
  await getAccessToken(oauth2Client, refreshtoken);

  const youtube = google.youtube({ version: "v3", auth: oauth2Client });

  const fileSize = fs.statSync(filePath).size;

  const res = await youtube.videos.insert(
    {
      part: ["snippet", "status"],
      requestBody: {
        snippet: {
          title: title,
          description: description,
          tags: ["tag1", "tag2"],
          categoryId: "22", // Category ID, 22 is for "People & Blogs"
        },
        status: {
          privacyStatus: "public", // 'public', 'unlisted', 'private'
        },
      },
      media: {
        body: fs.createReadStream(filePath),
      },
    },
    {
      onUploadProgress: (evt) => {
        const progress = (evt.bytesRead / fileSize) * 100;
        console.log(`Upload progress: ${progress.toFixed(2)}%`);
      },
    }
  );

  console.log("Video uploaded successfully:", res.data);

  if (res && res.data && res.data.id) {
    const response = await youtube.thumbnails.set({
      videoId: res.data.id,
      media: {
        body: fs.createReadStream(thumbnailPath),
      },
    });
  }
};
