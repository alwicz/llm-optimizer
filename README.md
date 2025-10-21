# URL to Markdown Scraper

A simple Next.js application that scrapes website content as markdown using Apify's Website Content Crawler. Built for easy deployment on Vercel.

## Features

- Simple and clean UI for URL input
- Powered by Apify's Website Content Crawler
- Extracts markdown content from any website
- Copy-to-clipboard functionality for scraped content
- Responsive design with Tailwind CSS

## Prerequisites

- Node.js 18+ installed
- An Apify account and API token ([Get one here](https://console.apify.com/account/integrations))
- A Vercel account (for deployment)

## Local Development

1. Clone this repository:
```bash
git clone <your-repo-url>
cd llm-optimizer
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```bash
cp .env.example .env.local
```

4. Add your Apify API token to `.env.local`:
```
APIFY_API_TOKEN=your_actual_api_token_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variable:
   - Key: `APIFY_API_TOKEN`
   - Value: Your Apify API token
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Add environment variable:
```bash
vercel env add APIFY_API_TOKEN
```

5. Redeploy with the environment variable:
```bash
vercel --prod
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `APIFY_API_TOKEN` | Your Apify API token from the [Apify Console](https://console.apify.com/account/integrations) | Yes |

## How It Works

1. User enters a URL in the form
2. The frontend sends a POST request to `/api/scrape`
3. The API route initializes the Apify client with your API token
4. Apify's Website Content Crawler scrapes the URL with optimized settings:
   - Removes navigation, footers, and other non-content elements
   - Extracts clean markdown
   - Handles dynamic content
   - Respects robots.txt
5. Results are returned and displayed in the UI

## API Endpoint

### POST /api/scrape

Scrapes a URL and returns markdown content.

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "url": "https://example.com",
      "markdown": "# Page Title\n\nContent...",
      "text": "Plain text content...",
      "metadata": {
        "title": "Page Title"
      }
    }
  ],
  "runId": "run-id",
  "datasetId": "dataset-id"
}
```

## Customization

The scraper configuration can be modified in `app/api/scrape/route.ts`. Key settings include:

- `maxCrawlDepth`: How deep to crawl (default: 20)
- `removeElementsCssSelector`: CSS selectors for elements to remove
- `htmlTransformer`: Output format (default: "readableText")
- `saveMarkdown`: Whether to save as markdown (default: true)

## Tech Stack

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Apify Client](https://docs.apify.com/api/client/js/) - Web scraping
- [Vercel](https://vercel.com) - Deployment platform

## License

MIT

## Support

For issues with:
- This application: Open an issue in this repository
- Apify scraping: Check [Apify Documentation](https://docs.apify.com/)
- Vercel deployment: Check [Vercel Documentation](https://vercel.com/docs)
