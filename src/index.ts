import { getParameter } from "./parameters";

async function main() {
  const GPT_API_KEY = await getParameter("/articlewriter/GPT-KEY");

  console.log("GPT_API_KEY", GPT_API_KEY);
}

main();
