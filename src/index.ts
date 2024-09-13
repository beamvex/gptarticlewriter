import { createScrollingTextVideo } from "./createvideo";
import { generateArticle } from "./generate";
import { getParameter } from "./parameters";
import { uploadFileToS3 } from "./s3";
import { getTrends } from "./trends";

async function main() {
  const test = true;

  if (test) return;

  const GPT_API_KEY = (await getParameter("/articlewriter/GPT-KEY")) ?? "";

  console.log("GPT_API_KEY", GPT_API_KEY);

  const trends = await getTrends();

  const keys = Object.keys(trends);

  const topic = keys[Math.floor(Math.random() * keys.length - 1)];

  console.log(topic);

  const res = await generateArticle(GPT_API_KEY, topic);

  if (res) {
    const { filename, textFilename, videofilename } = res;
    await uploadFileToS3("gptartwriter", filename, filename);
    await uploadFileToS3("gptartwriter", textFilename, textFilename);
    await createScrollingTextVideo(textFilename, videofilename);
  }
}

main();
