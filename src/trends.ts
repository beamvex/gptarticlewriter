import axios from "axios";
import * as cheerio from "cheerio";

// Function to get trending searches from Google Trends
export async function getTrends(): Promise<Record<string, number>> {
  const result: Record<string, number> = {};
  try {
    // Fetch the HTML content of the URL
    const { data } = await axios.get("https://trends24.in/united-states/");

    // Load the HTML into cheerio for parsing
    const $ = cheerio.load(data);

    // Select all anchor tags with class 'y' and extract their text
    $("a.trend-link").each((index, element) => {
      const anchorText = $(element).text();
      result[anchorText] = 1;
    });
  } catch (error) {
    console.error("Error fetching or parsing the URL:", error);
  }
  return result;
}
