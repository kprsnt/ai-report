"use client";

import { useCompletion } from 'ai/react';

export default function Home() {
  const { completion, input, handleInputChange, handleSubmit, isLoading } = useCompletion({
    api: '/api/report',
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-3xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          AI Report Generator
        </h1>
        <form onSubmit={(e) => handleSubmit(e, { body: { topic: input } })}>
          <textarea
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
            placeholder="Enter a topic or search terms..."
            value={input}
            onChange={handleInputChange}
          />
          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
            disabled={isLoading || !input}
          >
            {isLoading ? 'Generating...' : 'Generate Report'}
          </button>
        </form>
      </div>

      {completion && (
        <div className="mt-8 bg-white p-8 rounded-lg shadow-md w-full max-w-3xl">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Generated Report</h2>
          <div dangerouslySetInnerHTML={{ __html: completion }} />
        </div>
      )}
       {isLoading && !completion && (
        <div className="mt-8 text-center">
          <p className="text-lg text-gray-600">Generating your report, please wait...</p>
        </div>
      )}
    </div>
  );
}
