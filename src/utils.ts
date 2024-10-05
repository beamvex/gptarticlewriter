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

export const getFormattedDate = (): string => {
  const date = new Date();

  // Format: YYYY-MM-DD
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getFormattedTime = (): string => {
  const date = new Date();

  // Format: HH:MM:SS
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  return `${hours}-${minutes}-${seconds}`;
};

export const getFullDateTimeString = (): string => {
  const date = new Date();
  return `${getFormattedDate()}-${getFormattedTime()}`;
};
