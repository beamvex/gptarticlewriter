import axios from "axios";

// Function to get trending searches from Google Trends
export async function getGoogleTrends(): Promise<void> {
  const TRENDING_SEARCHES_URL =
    "https://trends.google.com/trends/api/dailytrends?hl=en-US&tz=360&geo=US";

  try {
    // Fetch trending searches data from Google Trends
    const response = await axios.get(TRENDING_SEARCHES_URL, {
      headers: {
        "Accept-Language": "en-US,en;q=0.9",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3",
      },
    });

    // Extract data from the response (removing the prefix characters before JSON)
    const data = JSON.parse(response.data.replace(")]}',", ""));

    // Get the list of trending searches
    data.default.trendingSearchesDays.forEach((day: any) => {
      const trendingSearches = day.trendingSearches;

      trendingSearches.forEach((search: any) => {
        search.articles.forEach((article: any) => {
          console.log(article.title);
        });
      });
    });

    //console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error fetching Google Trends:", error);
  }
}
