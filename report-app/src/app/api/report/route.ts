import { google } from '@ai-sdk/google';
import { streamText } from 'ai';
import { NextResponse } from 'next/server';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();

    if (!topic) {
      return new NextResponse('Topic is required', { status: 400 });
    }

    const result = await streamText({
      model: google('gemini-1.5-flash'),
      tools: {
        google_search: google.tools.googleSearch({}),
      },
      prompt: `You are an expert financial analyst and report writer.
      Your task is to generate a comprehensive market analysis report in HTML format for the following topic: "${topic}".

      **Instructions:**
      1.  Write a full HTML document.
      2.  Use Google Search to find up-to-date information on the topic.
      3.  The report should include:
          - Market size
          - Key players and their market share
          - Primary consumer drivers
          - Recent trends
      4.  Structure the report with clear headings and paragraphs.
      5.  Incorporate 1-3 meaningful charts (bar or line) to visualize the data. For each chart, you MUST create a unique <canvas> element and a corresponding <script> block to render it using Chart.js.
      6.  Reference the sources at the end of the report.
      7.  Do not include any placeholder data; use only the information you find.
      8.  Return only the raw HTML code, without any markdown formatting like \`\`\`html.

      **Chart Rendering Snippet:**
      Include this script in the head of the HTML: <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      For each chart, use a structure like below, ensuring the canvas 'id' is unique for each chart, and apply the corresponding config:

      ---
      <div style="width: 800px; height: 600px;">
        <canvas id="chart1"></canvas>
      </div>
      <script>
        new Chart(document.getElementById('chart1'), { /* chart.js config object */ });
      </script>
      ---
      (For the second chart, use 'chart2' and the corresponding config, and so on.)
      `,
    });

    return result.toAIStreamResponse();
  } catch (error) {
    console.error(error);
    // Check if the error is due to the missing API key
    if (error instanceof Error && error.message.includes('provide an API key')) {
        return new NextResponse('Google Generative AI API key is not set. Please set the GOOGLE_GENERATIVE_AI_API_KEY environment variable.', { status: 500 });
    }
    return new NextResponse('An error occurred', { status: 500 });
  }
}
