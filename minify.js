const fs = require("fs");
const path = require("path");
const { minify } = require("terser");

async function run() {
  const inputPath = path.join(__dirname, "script.js");
  const outputPath = path.join(__dirname, "script.min.js");

  const code = fs.readFileSync(inputPath, "utf8");

  const result = await minify(code, {
    compress: true,
    mangle: true,
    format: {
      comments: false,
    },
  });

  if (result.error) {
    console.error("Minification failed:", result.error);
    process.exit(1);
  }

  fs.writeFileSync(outputPath, result.code, "utf8");

  const originalSize = Buffer.byteLength(code, "utf8");
  const minifiedSize = Buffer.byteLength(result.code, "utf8");
  const reduction = (
    ((originalSize - minifiedSize) / originalSize) *
    100
  ).toFixed(2);

  console.log(`Minified script.js -> script.min.js`);
  console.log(`Original: ${originalSize} bytes`);
  console.log(`Minified: ${minifiedSize} bytes`);
  console.log(`Reduction: ${reduction}%`);
}

run();
