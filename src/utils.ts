// Function to make a string safe for use as an S3 key
export function makeSafeS3Key(input: string): string {
  // Define a set of characters to replace with safe alternatives
  const unsafeChars: Record<string, string> = {
    " ": "-", // Replace spaces with hyphens
    "\\": "-", // Replace backslashes
    "/": "-", // Replace forward slashes
    "&": "and", // Replace ampersands
    "#": "-", // Replace hash symbols
    "?": "-", // Replace question marks
    "<": "-", // Replace angle brackets
    ">": "-",
    "%": "-", // Replace percentage symbols
    "{": "-",
    "}": "-",
    "^": "-",
    "|": "-",
    "~": "-",
    "`": "-",
  };

  // Replace unsafe characters
  let safeKey = input.replace(
    /[\s\\/&?#<>{}^|%~`]/g,
    (char) => unsafeChars[char] || "-"
  );

  // Optionally, URL encode to ensure all characters are safe
  safeKey = encodeURIComponent(safeKey).replace(/%/g, "-");

  // Truncate if necessary (optional step, S3 key max length is 1024 characters)
  if (safeKey.length > 1024) {
    safeKey = safeKey.substring(0, 1024);
  }

  return safeKey;
}
