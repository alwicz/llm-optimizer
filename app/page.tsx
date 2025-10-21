'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to scrape URL');
      }

      setResults(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">URL to Markdown Scraper</h1>
          <p className="text-gray-600">
            Enter a URL to scrape its content as markdown using Apify
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url" className="block text-sm font-medium mb-2">
              Website URL
            </label>
            <input
              type="url"
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Scraping...' : 'Scrape URL'}
          </button>
        </form>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">Error:</p>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {results && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                Successfully scraped {results.data?.length || 0} page(s)!
              </p>
              <p className="text-sm text-green-600 mt-1">
                Run ID: {results.runId}
              </p>
            </div>

            {results.data && results.data.length > 0 && (
              <div className="space-y-4">
                {results.data.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-6 space-y-3"
                  >
                    <div>
                      <h3 className="font-semibold text-lg">{item.url}</h3>
                      {item.metadata?.title && (
                        <p className="text-gray-600">{item.metadata.title}</p>
                      )}
                    </div>

                    {item.markdown && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">Markdown Content:</h4>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(item.markdown);
                              alert('Copied to clipboard!');
                            }}
                            className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded transition-colors"
                          >
                            Copy
                          </button>
                        </div>
                        <pre className="bg-gray-50 p-4 rounded overflow-x-auto text-sm max-h-96 overflow-y-auto">
                          {item.markdown}
                        </pre>
                      </div>
                    )}

                    {item.text && (
                      <div>
                        <h4 className="font-medium mb-2">Text Content:</h4>
                        <div className="bg-gray-50 p-4 rounded max-h-64 overflow-y-auto">
                          <p className="text-sm whitespace-pre-wrap">
                            {item.text.substring(0, 1000)}
                            {item.text.length > 1000 && '...'}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
