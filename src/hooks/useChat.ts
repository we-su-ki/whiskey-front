import { useState, useRef } from 'react';
import { recommendCocktails } from '../api';
import type { Cocktail } from '../types';

export type ChatEntry =
  | { role: 'user'; content: string }
  | { role: 'assistant'; type: 'cocktails'; cocktails: Cocktail[] }
  | { role: 'assistant'; type: 'error'; content: string };

const INITIAL: ChatEntry = {
  role: 'assistant',
  type: 'error',
  content: '안녕하세요! 원하는 칵테일의 느낌을 자유롭게 말씀해 주세요.\n예) "달콤하고 상큼한 여름 칵테일", "묵직하고 스모키한 것"',
};

export function useChat() {
  const [messages, setMessages] = useState<ChatEntry[]>([INITIAL]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  const send = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userEntry: ChatEntry = { role: 'user', content: text };
    const next = [...messages, userEntry];
    setMessages(next);
    setInput('');
    setIsLoading(true);
    scrollToBottom();

    try {
      const cocktails = await recommendCocktails(text);
      setMessages([...next, { role: 'assistant', type: 'cocktails', cocktails }]);
    } catch {
      setMessages([...next, { role: 'assistant', type: 'error', content: '죄송합니다, 잠시 후 다시 시도해 주세요.' }]);
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return { messages, input, setInput, isLoading, send, handleKeyDown, bottomRef };
}
