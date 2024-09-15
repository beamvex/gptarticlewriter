import { google, GoogleApis, oauth2_v2 } from "googleapis";
import * as open from "open";
import * as fs from "fs";
import * as readline from "readline";

export function openAuthLogin(): OAuth2 {
  const OAuth2 = google.auth.OAuth2;

  // Replace these with your own credentials
  const CLIENT_ID = "<YOUR_CLIENT_ID>";
  const CLIENT_SECRET = "<YOUR_CLIENT_SECRET>";
  const REDIRECT_URI = "http://localhost"; // You can also use a production redirect URI

  const SCOPES = ["https://www.googleapis.com/auth/youtube.upload"];

  const oauth2Client = new OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
  return oauth2Client;
}

// URL to authorize access
const getAuthUrl = () => {
  return oauth2Client.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
  });
};

// Authenticate and get the access token
const getAccessToken = async () => {
  const authUrl = getAuthUrl();
  console.log("Authorize this app by visiting this url:", authUrl);
  await open(authUrl);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise<string>((resolve) => {
    rl.question("Enter the code from that page here: ", (code) => {
      rl.close();
      oauth2Client.getToken(code, (err, token) => {
        if (err || !token) {
          console.error("Error retrieving access token", err);
          return;
        }
        oauth2Client.setCredentials(token);
        resolve(token.access_token!);
      });
    });
  });
};

const uploadVideo = async (
  filePath: string,
  title: string,
  description: string,
  oauth2Client: google.auth.oauth2Client
) => {
  await getAccessToken();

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
};

const filePath = "./video.mp4"; // Replace with the path to your MP4 file
const title = "My YouTube Video";
const description = "Description of the video";

uploadVideo(filePath, title, description).catch(console.error);
