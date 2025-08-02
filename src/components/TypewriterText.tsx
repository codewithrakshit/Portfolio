import { useState, useEffect } from 'react';

interface TypewriterTextProps {
  words: string[];
  delay?: number;
  className?: string;
}

const TypewriterText = ({ words, delay = 2000, className = "" }: TypewriterTextProps) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[currentWordIndex];
    
    if (isDeleting) {
      if (currentText === '') {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        return;
      }
      
      const timeout = setTimeout(() => {
        setCurrentText(currentText.slice(0, -1));
      }, 50);
      
      return () => clearTimeout(timeout);
    } else {
      if (currentText === currentWord) {
        const timeout = setTimeout(() => {
          setIsDeleting(true);
        }, delay);
        
        return () => clearTimeout(timeout);
      }
      
      const timeout = setTimeout(() => {
        setCurrentText(currentWord.slice(0, currentText.length + 1));
      }, 100);
      
      return () => clearTimeout(timeout);
    }
  }, [currentText, currentWordIndex, isDeleting, words, delay]);

  // Function to render text with bold keywords
  const renderTextWithBoldKeywords = (text: string) => {
    const keywords = ['developer', 'designer', 'manager', 'creator', 'explorer'];
    
    if (!keywords.some(keyword => text.toLowerCase().includes(keyword))) {
      return text;
    }

    const parts = [];
    let lastIndex = 0;
    
    keywords.forEach(keyword => {
      const index = text.toLowerCase().indexOf(keyword, lastIndex);
      if (index !== -1) {
        // Add text before keyword
        if (index > lastIndex) {
          parts.push(text.slice(lastIndex, index));
        }
        // Add bold keyword
        parts.push(
          <strong key={`${keyword}-${index}`} className="font-semibold text-foreground">
            {text.slice(index, index + keyword.length)}
          </strong>
        );
        lastIndex = index + keyword.length;
      }
    });
    
    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }
    
    return parts.length > 0 ? parts : text;
  };

  return (
    <span className={`inline-block ${className}`}>
      {renderTextWithBoldKeywords(currentText)}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default TypewriterText; 