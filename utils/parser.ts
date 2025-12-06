import { ParsedResponse, ExampleSentence } from '../types';

export const parseGeminiResponse = (text: string): ParsedResponse => {
  // Clean up bolding markers that might appear (**1.**)
  const cleanText = text.replace(/\*\*/g, '');
  
  // Split by number followed by dot and space at start of line
  // Structure:
  // 1. Word
  // 2. Type
  // 3. Arabic Meaning
  // 4. Explanation
  // 5. Usage Notes
  // 6. Synonyms
  // 7. Examples
  
  // The split removes the delimiter "1. ", "2. ", etc.
  
  const sections = cleanText.split(/\n\d+\.\s+/).map(s => s.trim()).filter(Boolean);

  // Fallback if structure is broken
  if (sections.length < 5) {
     return {
         word: "Error parsing",
         wordType: "Unknown",
         arabicMeaning: "Could not parse response",
         explanation: cleanText,
         usageNotes: "",
         synonyms: [],
         examples: [],
         rawText: text
     };
  }

  // Helper to extract examples
  const extractExamples = (section: string): ExampleSentence[] => {
    const lines = section.split('\n');
    const examples: ExampleSentence[] = [];
    let currentEng = '';
    
    lines.forEach(line => {
      // Loose check for "Example" or "Example:" or "Example 1:"
      if (line.match(/^Example/i)) {
        // Remove "Example X:" or "Example:" prefix
        currentEng = line.replace(/^Example\s*\d*:?\s*/i, '').trim();
      } 
      // Loose check for "Arabic" or "العربية"
      else if (line.match(/^(Arabic|العربية)/i)) {
        if (currentEng) {
          examples.push({
            english: currentEng,
            arabic: line.replace(/^(Arabic|العربية).*:\s*/i, '').trim()
          });
          currentEng = '';
        }
      }
    });
    return examples;
  };

  // Safe extraction using regex to handle potential numbering issues or missing sections
  const parts: string[] = [];
  const regex = /(\d+\.\s+)([\s\S]*?)(?=\n\d+\.\s+|$)/g;
  let match;
  while ((match = regex.exec(cleanText)) !== null) {
      parts[parseInt(match[1]) - 1] = match[2].trim();
  }

  // Use parts array if successful, otherwise fallback to split
  // Note: parts[0] is Section 1, parts[1] is Section 2, etc.
  const finalParts = parts.length >= 6 ? parts : cleanText.split(/\n\d+\.\s+/).slice(1);

  return {
    word: finalParts[0] || "",             // 1. Word
    wordType: finalParts[1] || "",         // 2. Type
    arabicMeaning: finalParts[2] || "",    // 3. Arabic Meaning
    explanation: finalParts[3] || "",      // 4. Explanation
    usageNotes: finalParts[4] || "",       // 5. Usage Notes
    synonyms: finalParts[5] ? finalParts[5].split('\n').filter(s => s.trim().length > 0) : [], // 6. Synonyms
    examples: finalParts[6] ? extractExamples(finalParts[6]) : [], // 7. Examples
    rawText: text
  };
};