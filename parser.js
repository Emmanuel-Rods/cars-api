const fs = require("fs/promises");
const path = require("path");

async function parseCarsData() {
  const directory = "./"; // Current directory
  const outputFilename = "parsed_results.json";
  const allParsedContexts = []; // Array to hold all the parsed analytics contexts

  try {
    // 1. Get all files in the directory
    const files = await fs.readdir(directory);

    // 2. Filter for files that match "page_X.json"
    const pageFiles = files.filter((file) => /^page_\d+\.json$/.test(file));

    if (pageFiles.length === 0) {
      console.log("No page_*.json files found in the current directory.");
      return;
    }

    // 3. Sort files numerically so page_2 comes before page_10
    pageFiles.sort((a, b) => {
      const numA = parseInt(a.match(/\d+/)[0]);
      const numB = parseInt(b.match(/\d+/)[0]);
      return numA - numB;
    });

    console.log(`Found ${pageFiles.length} page files. Starting extraction...`);

    // 4. Iterate over each file
    for (const file of pageFiles) {
      const filePath = path.join(directory, file);
      const fileContent = await fs.readFile(filePath, "utf-8");

      let jsonContent;
      try {
        jsonContent = JSON.parse(fileContent);
      } catch (err) {
        console.error(
          `❌ Error reading top-level JSON from ${file}. Skipping file.`,
        );
        continue;
      }

      // Navigate to $.data.srpSearch.results safely
      const results = jsonContent?.data?.srpSearch?.results;

      if (!Array.isArray(results)) {
        console.warn(`⚠️ No results array found in ${file}. Skipping.`);
        continue;
      }

      // 5. Loop through the results array
      let extractedCount = 0;
      for (const item of results) {
        // Not all results might be GridCards (could be ads or carousels), so we check safely
        const contextString = item?.analytics?.context;

        if (contextString && typeof contextString === "string") {
          try {
            // Parse the stringified JSON payload
            const parsedContext = JSON.parse(contextString);
            allParsedContexts.push(parsedContext);
            extractedCount++;
          } catch (err) {
            console.error(
              `❌ Failed to parse analytics.context string in ${file}:`,
              err.message,
            );
          }
        }
      }
      console.log(`Processed ${file}: Extracted ${extractedCount} contexts.`);
    }

    // 6. Save all the extracted contexts into one master JSON file
    await fs.writeFile(
      outputFilename,
      JSON.stringify(allParsedContexts, null, 2),
    );

    console.log(`\n✅ Job finished!`);
    console.log(`✅ Total contexts extracted: ${allParsedContexts.length}`);
    console.log(`✅ Saved all data to: ${outputFilename}`);
  } catch (error) {
    console.error("Fatal error during parsing:", error);
  }
}

// Execute the script
parseCarsData();
