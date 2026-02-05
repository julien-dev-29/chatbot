'use client';

import { Input } from '@/components/ui/input';
import { UIMessage, useChat } from '@ai-sdk/react';
import { useState } from 'react';

export default function Chat() {
  const [input, setInput] = useState('');
  const { messages, sendMessage } = useChat();
  return (
    <div className="flex flex-col w-full max-w-md min-h-dvh justify-between py-10 mx-auto stretch">
      <div className='border rounded-2xl p-4'>
        {messages.map((message: UIMessage) => (
          <div key={message.id} className="whitespace-pre-wrap">
            {message.role === 'user' ? 'User: ' : 'AI: '}
            {message.parts.map((part, i) => {
              switch (part.type) {
                case 'text':
                  return <div key={`${message.id}-${i}`}>{part.text}</div>;
                case 'tool-weather':
                  return (
                    <pre key={`${message.id}-${i}`}>
                      {JSON.stringify(part, null, 2)}
                    </pre>
                  )
                case 'tool-convertFahrenheitToCelsius':
                  return (
                    <pre key={`${message.id}-${i}`}>
                      {JSON.stringify(part, null, 2)}
                    </pre>
                  );
              }
            })}
          </div>
        ))}
      </div>

      <Input
        className='shadow-lg'
        value={input}
        placeholder="Say something..."
        onChange={e => setInput(e.currentTarget.value)}
        onKeyDown={async event => {
          if (event.key === 'Enter') {
            sendMessage({
              parts: [{ type: 'text', text: input }]
            })
          }
        }}
      />
    </div>
  );
}