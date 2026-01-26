import React from 'react';

interface MessageProps {
  content: string;
  isSent: boolean;
  timestamp?: string;
}

export const Message: React.FC<MessageProps> = ({ content, isSent, timestamp }) => {
  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`
          max-w-[70%] rounded-lg px-4 py-3
          ${isSent ? 'bg-[#0A84FF] text-white' : 'bg-[#262626] text-gray-200'}
        `}
      >
        <p className="text-sm break-words">{content}</p>
        {timestamp && (
          <p className={`text-xs mt-2 ${isSent ? 'text-blue-100' : 'text-gray-500'}`}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
};

interface MessageContainerProps {
  messages: Array<{ content: string; isSent: boolean; timestamp?: string }>;
}

export const MessageContainer: React.FC<MessageContainerProps> = ({ messages }) => {
  return (
    <div className="w-[865px] h-[400px] bg-[#181818] rounded-[12px] p-8 flex flex-col gap-4 overflow-y-auto border border-[#383737]">
      {messages.map((msg, idx) => (
        <Message key={`msg-${idx}-${msg.content.slice(0,10)}`} {...msg} />
      ))}
    </div>
  );
};
