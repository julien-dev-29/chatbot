import { convertToModelMessages, type UIMessage, streamText, tool } from 'ai';
import { ollama } from 'ai-sdk-ollama';
import { z } from 'zod'

export async function POST(req: Request) {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
        model: ollama("mistral:latest"),
        system: 'You are a helpful assistant.',
        messages: await convertToModelMessages(messages),
        tools: {
            weather: tool({
                description: 'Get the weather in a location (fahrenheit)',
                inputSchema: z.object({
                    location: z.string().describe('The location to get the weather for'),
                }),
                execute: async ({ location }) => {
                    const temperature = Math.round(Math.random() * (90 - 32) + 32);
                    return {
                        location,
                        temperature,
                    };
                },
            }),
            convertFahrenheitToCelsius: tool({
                description: 'Convert a temperature in fahrenheit to celsius',
                inputSchema: z.object({
                    temperature: z
                        .number()
                        .describe('The temperature in fahrenheit to convert'),
                }),
                execute: async ({ temperature }) => {
                    const celsius = Math.round((temperature - 32) * (5 / 9));
                    return {
                        celsius,
                    };
                },
            }),
        },
        onStepFinish: ({ toolResults }) => {
            console.log(toolResults);
        }
    });

    return result.toUIMessageStreamResponse();
}