# GitHub Commit Stats API

A Node.js API to fetch and analyze commit statistics from any public or private GitHub repository. This project uses **Express.js** for the server and **Axios** to interact with the GitHub REST API.  

It provides:

- Total number of commits in a repository.
- Commits grouped by month (YYYY-MM format).
- Easy-to-use API endpoint for integration into other projects.

---

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Server](#running-the-server)
- [API Usage](#api-usage)
- [Response Example](#response-example)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Features

- **Fetch Total Commits:** Quickly get the total number of commits in a repository.
- **Monthly Commits:** Breakdown of commits per month for easier tracking.
- **Authentication:** Uses GitHub Personal Access Token (PAT) for secure access.
- **Easy Setup:** Minimal setup required with Node.js and `.env` configuration.

---

## Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) installed.
- **npm** or **yarn** for dependency management.
- A **GitHub Personal Access Token**.  
  - Go to [GitHub Settings → Developer settings → Personal Access Tokens](https://github.com/settings/tokens)
  - Generate a token with `repo` access for private repositories or `public_repo` for public repositories.

---

## Installation

1. **Clone the repository**

```bash
git clone <repo-url>
cd <repo-folder>
