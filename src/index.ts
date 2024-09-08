import { generateArticle } from "./generate";
import { getParameter } from "./parameters";
import { uploadFileToS3 } from "./s3";
import { getGoogleTrends } from "./trends";

async function main() {
  const GPT_API_KEY = (await getParameter("/articlewriter/GPT-KEY")) ?? "";

  console.log("GPT_API_KEY", GPT_API_KEY);

  await getGoogleTrends();

  //const filename = await generateArticle(GPT_API_KEY);

  //await uploadFileToS3("gptartwriter", filename, filename);
}

main();
