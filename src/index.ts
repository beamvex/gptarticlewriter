import { getParameter } from "./parameters";

async function main() {
  const GPT_API_KEY = getParameter("/articlewriter/GPT-KEY");

  console.log("GPT_API_KEY", GPT_API_KEY);
}

main();
