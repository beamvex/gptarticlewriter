import { generateArticle } from "./generate";
import { getParameter } from "./parameters";
import { uploadFileToS3 } from "./s3";

async function main() {
  const GPT_API_KEY = await getParameter("/articlewriter/GPT-KEY");

  console.log("GPT_API_KEY", GPT_API_KEY);

  await generateArticle();

  await uploadFileToS3("gptartwriter", "article.json", "article.json");
}

main();
