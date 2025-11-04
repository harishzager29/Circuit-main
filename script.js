#!/usr/bin/env node
import { execSync } from "child_process";
import fs from "fs";

// 🧠 Read Harish's GitHub token from token.txt
const token = fs.readFileSync("token.txt", "utf8").trim();

// 🧱 Update only this for each project
const repo = "https://github.com/harishzager29/Circuit-main.git";

// Construct an authenticated URL
const authedRepo = repo.replace(
  "https://github.com/",
  `https://harishzager29:${token}@github.com/`
);

function run(cmd, msg) {
  console.log(`\n▶️ ${msg}`);
  execSync(cmd, { stdio: "inherit" });
}

try {
  if (!fs.existsSync(".git")) {
    run("git init", "Initializing new Git repository...");
  } else {
    console.log("✅ Git already initialized.");
  }

  run("git add .", "Adding all files...");

  try {
    run('git commit -m "first commit"', "Creating commit...");
  } catch {
    console.log("⚠️ No new changes to commit.");
  }

  run("git branch -M main", "Setting branch to main...");

  try {
    execSync("git remote remove origin", { stdio: "ignore" });
  } catch {}
  run(`git remote add origin ${authedRepo}`, "Setting remote origin...");

  run("git push -u origin main", "Pushing to GitHub...");

  console.log(`\n✅ Done! Code pushed to: ${repo}`);
} catch (err) {
  console.error("\n❌ Error:", err.message);
  process.exit(1);
}
