import { ApifyClient } from 'apify-client';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    // Validate API token
    const apiToken = process.env.APIFY_API_TOKEN;
    if (!apiToken) {
      return NextResponse.json(
        { error: 'APIFY_API_TOKEN is not configured' },
        { status: 500 }
      );
    }

    // Initialize the ApifyClient with API token
    const client = new ApifyClient({
      token: apiToken,
    });

    // Prepare Actor input
    const input = {
      "startUrls": [
        {
          "url": url
        }
      ],
      "useSitemaps": false,
      "respectRobotsTxtFile": true,
      "crawlerType": "playwright:adaptive",
      "includeUrlGlobs": [],
      "excludeUrlGlobs": [],
      "keepUrlFragments": false,
      "ignoreCanonicalUrl": false,
      "ignoreHttpsErrors": false,
      "maxCrawlDepth": 20,
      "maxCrawlPages": 9999999,
      "initialConcurrency": 0,
      "maxConcurrency": 200,
      "initialCookies": [],
      "proxyConfiguration": {
        "useApifyProxy": true
      },
      "maxSessionRotations": 10,
      "maxRequestRetries": 3,
      "requestTimeoutSecs": 60,
      "minFileDownloadSpeedKBps": 128,
      "dynamicContentWaitSecs": 10,
      "waitForSelector": "",
      "softWaitForSelector": "",
      "maxScrollHeightPixels": 5000,
      "keepElementsCssSelector": "",
      "removeElementsCssSelector": `nav, footer, script, style, noscript, svg, img[src^='data:'],
        [role="alert"],
        [role="banner"],
        [role="dialog"],
        [role="alertdialog"],
        [role="region"][aria-label*="skip" i],
        [aria-modal="true"]`,
      "removeCookieWarnings": true,
      "blockMedia": true,
      "expandIframes": true,
      "clickElementsCssSelector": "[aria-expanded=\"false\"]",
      "htmlTransformer": "readableText",
      "readableTextCharThreshold": 100,
      "aggressivePrune": false,
      "debugMode": false,
      "debugLog": false,
      "saveHtml": false,
      "saveHtmlAsFile": false,
      "saveMarkdown": true,
      "saveFiles": false,
      "saveScreenshots": false,
      "maxResults": 9999999,
      "clientSideMinChangePercentage": 15,
      "renderingTypeDetectionPercentage": 10
    };

    // Run the Actor and wait for it to finish
    const run = await client.actor("aYG0l9s7dbB7j3gbS").call(input);

    // Fetch and print Actor results from the run's dataset (if any)
    const { items } = await client.dataset(run.defaultDatasetId).listItems();

    return NextResponse.json({
      success: true,
      data: items,
      runId: run.id,
      datasetId: run.defaultDatasetId
    });

  } catch (error: any) {
    console.error('Error scraping URL:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to scrape URL' },
      { status: 500 }
    );
  }
}
