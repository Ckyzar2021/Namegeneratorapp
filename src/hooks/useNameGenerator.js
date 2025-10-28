import { useState } from 'react';
import { generateBusinessNames } from '../utils/nameGenerator';
import { extractKeywords } from '../utils/extractKeywords';

export const useNameGenerator = () => {
  const [generatedNames, setGeneratedNames] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('tech');
  const [style, setStyle] = useState('modern');
  const [extractedKeywords, setExtractedKeywords] = useState([]);

  const generateNames = () => {
    setIsGenerating(true);
    
    // Simulate slight delay for better UX
    setTimeout(() => {
      // Derive keywords from description; keep typed keyword as a strong hint
      const derived = extractKeywords(description, 6);
      setExtractedKeywords(derived);
      const keywords = [keyword, ...derived].filter(Boolean);
      const names = generateBusinessNames(keyword, industry, style, 12, keywords);
      setGeneratedNames(names);
      setIsGenerating(false);
    }, 300);
  };

  const regenerateNames = () => {
    generateNames();
  };

  return {
    generatedNames,
    isGenerating,
    keyword,
    setKeyword,
    description,
    setDescription,
    extractedKeywords,
    industry,
    setIndustry,
    style,
    setStyle,
    generateNames,
    regenerateNames,
  };
};
