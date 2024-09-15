import { createScrollingTextVideo } from "./createvideo";
import { generateArticle } from "./generate";
import { getParameter } from "./parameters";
import { uploadFileToS3 } from "./s3";
import { getTrends } from "./trends";
import { openAuthLogin, uploadVideo } from "./uploadvideo";

async function main() {
  const GPT_API_KEY = (await getParameter("/articlewriter/GPT-KEY")) ?? "";

  const CLIENT_ID = (await getParameter("/articlewriter/VIDEO_API_KEY")) ?? "";
  const CLIENT_SECRET =
    (await getParameter("/articlewriter/VIDEO_API_SEC")) ?? "";
  const REFRESH_TOKEN =
    (await getParameter("/articlewriter/VIDEO_REFRESH")) ?? "";
  const oauth = openAuthLogin(CLIENT_ID, CLIENT_SECRET);

  console.log("GPT_API_KEY", GPT_API_KEY);

  const trends = await getTrends();

  const keys = Object.keys(trends);

  const topic = keys[Math.floor(Math.random() * keys.length - 1)];

  console.log(topic);

  const res = await generateArticle(GPT_API_KEY, topic);

  if (res) {
    const { filename, textFilename, videofilename, title, content } = res;
    await uploadFileToS3("gptartwriter", filename, filename);
    await uploadFileToS3("gptartwriter", textFilename, textFilename);
    await createScrollingTextVideo(textFilename, videofilename);
    await uploadFileToS3("gptartwriter", videofilename, videofilename);
    await uploadVideo(videofilename, title, content, oauth, REFRESH_TOKEN);
  }
}

main();
