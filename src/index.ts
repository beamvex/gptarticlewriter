import { generateImage } from "./createImage";
import { createScrollingTextVideo } from "./createvideo";
import { generateArticle } from "./generate";
import { getParameter } from "./parameters";
import { createThumbnail, resizeImage } from "./resize";
import { uploadFileToS3 } from "./s3";
import { getTrends } from "./trends";
import { openAuthLogin, uploadVideo } from "./uploadvideo";
import { getFullDateTimeString } from "./utils";

// Generate a random HSL color
const getRandomHslColor = (): string => {
  const h = Math.floor(Math.random() * 360);
  const s = Math.floor(Math.random() * 100);
  const l = Math.floor(Math.random() * 100);
  return `hsl(${h}, ${s}%, ${l}%)`;
};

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

    await generateImage(
      GPT_API_KEY,
      `Image of a photo realistic shocked hot young white blonde lady in office attire on looking to her left with the hsl colour background ${getRandomHslColor()}`,
      `thumbnail-background.png`
    );
    await uploadFileToS3(
      "gptartwriter",
      `thumbnail-background-${getFullDateTimeString()}.png`,
      `thumbnail-background.png`
    );

    createThumbnail(`thumbnail-background.png`, `thumbnail-base.png`, title);

    await uploadFileToS3(
      "gptartwriter",
      `thumbnail-base-${getFullDateTimeString()}.png`,
      `thumbnail-base.png`
    );

    resizeImage(`thumbnail-base.png`, `thumbnail.png`, 1280, 720);

    await uploadVideo(
      videofilename,
      title,
      content,
      oauth,
      REFRESH_TOKEN,
      `thumbnail.png`
    );
  }
}

main();
