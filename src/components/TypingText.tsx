import { useEffect, useState } from 'react';

interface TypingTextProps {
  words: string[];
  className?: string;
}

export function TypingText({ words, className = '' }: TypingTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!isDeleting && displayText === currentWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 320);
    } else {
      const speed = isDeleting ? 38 : 72;
      timeoutId = window.setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentWord.slice(0, displayText.length - 1)
            : currentWord.slice(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayText, isDeleting, wordIndex, words]);

  return (
    <span className={className} aria-live="polite">
      {displayText || '\u00A0'}
      <span className="typing-cursor" aria-hidden="true" />
    </span>
  );
}
