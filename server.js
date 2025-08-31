require("dotenv").config(); // Load environment variables
const express = require("express");
const axios = require("axios");
const app = express();
const PORT = 3000;

// GitHub API endpoint
const GITHUB_API = "https://api.github.com";

// 🔐 Use token from environment variables
const TOKEN= process.env.GITHUB_TOKEN;

// Route: Get GitHub Commit Stats
app.get("/github-stats/:username/:repo", async (req, res) => {
  const { username, repo } = req.params;

  try {
    // Fetch commits from GitHub API
    const commitsResponse = await axios.get(
      `${GITHUB_API}/repos/${username}/${repo}/commits`,
      {
        headers: {
          Authorization: `token ${TOKEN}`,
          "User-Agent": "GitHub-Stats-App",
        },
        params: { per_page: 100 }, // Fetch up to 100 commits per request
      }
    );

    const commits = commitsResponse.data;

    // Extract commit dates
    const commitDates = commits.map((commit) =>
      commit.commit.author.date.split("T")[0]
    );

    // 1️⃣ Total Commits
    const totalCommits = commitDates.length;

    // 2️⃣ Commits per Month
    const monthlyCommits = {};
    commitDates.forEach((date) => {
      const month = date.slice(0, 7); // YYYY-MM
      monthlyCommits[month] = (monthlyCommits[month] || 0) + 1;
    });

    // Send response
    res.json({
      username,
      repo,
      totalCommits,
      monthlyCommits,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error fetching data from GitHub",
      details: error.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
