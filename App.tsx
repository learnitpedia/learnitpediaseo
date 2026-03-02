
import React, { useState, useCallback, useMemo } from 'react';
import { PromptData, FieldType } from './types';
import { PROMPT_TEMPLATE_TOP, PROMPT_TEMPLATE_BOTTOM, Icons } from './constants';
import InputGroup from './components/InputGroup';
import { GoogleGenAI, Type } from "@google/genai";

const App: React.FC = () => {
  const [data, setData] = useState<PromptData>({
    blogTitle: '',
    websiteDomain: '',
    primaryKeyword: '',
    secondaryKeywords: '',
    seoMetaTags: '',
    metaDescription: '',
    internalLinks: '',
    externalLinks: '',
  });

  const [copied, setCopied] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isSuggestingTags, setIsSuggestingTags] = useState(false);
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isDetectingLinks, setIsDetectingLinks] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  }, []);

  const handleReset = useCallback(() => {
    setData({
      blogTitle: '',
      websiteDomain: '',
      primaryKeyword: '',
      secondaryKeywords: '',
      seoMetaTags: '',
      metaDescription: '',
      internalLinks: '',
      externalLinks: '',
    });
  }, []);

  const suggestKeywords = useCallback(async () => {
    if (!data.blogTitle || isSuggesting) return;

    setIsSuggesting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on the following blog title, suggest 1 primary SEO keyword and 3-5 secondary SEO keywords. 
        Title: "${data.blogTitle}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              primary: {
                type: Type.STRING,
                description: "The main SEO keyword for the article."
              },
              secondary: {
                type: Type.STRING,
                description: "A comma-separated list of 3-5 related secondary keywords."
              }
            },
            required: ["primary", "secondary"]
          }
        },
      });

      const result = JSON.parse(response.text);
      setData(prev => ({
        ...prev,
        primaryKeyword: prev.primaryKeyword || result.primary,
        secondaryKeywords: prev.secondaryKeywords || result.secondary
      }));
    } catch (error) {
      console.error("AI Keyword Suggestion Error:", error);
    } finally {
      setIsSuggesting(false);
    }
  }, [data.blogTitle, isSuggesting]);

  const generateMetaTags = useCallback(async () => {
    if (!data.blogTitle || isSuggestingTags) return;

    setIsSuggestingTags(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate 10 relevant SEO meta tags/keywords for a blog post. 
        Title: "${data.blogTitle}"
        Primary Keyword: "${data.primaryKeyword}"
        Secondary Keywords: "${data.secondaryKeywords}"
        Return them as a single string of comma-separated tags.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              tags: {
                type: Type.STRING,
                description: "Comma-separated list of 10 SEO meta tags."
              }
            },
            required: ["tags"]
          }
        },
      });

      const result = JSON.parse(response.text);
      setData(prev => ({
        ...prev,
        seoMetaTags: result.tags
      }));
    } catch (error) {
      console.error("AI Meta Tags Generation Error:", error);
    } finally {
      setIsSuggestingTags(false);
    }
  }, [data.blogTitle, data.primaryKeyword, data.secondaryKeywords, isSuggestingTags]);

  const generateMetaDescription = useCallback(async () => {
    if (!data.blogTitle || isGeneratingDesc) return;
    
    setIsGeneratingDesc(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Write a compelling, SEO-optimized meta description (max 155 chars) for a blog post titled "${data.blogTitle}". 
        It MUST include the primary keyword: "${data.primaryKeyword}".
        The description should be engaging and encourage clicks (CTR).`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              description: {
                type: Type.STRING,
                description: "The meta description string."
              }
            },
            required: ["description"]
          }
        },
      });

      const result = JSON.parse(response.text);
      setData(prev => ({
        ...prev,
        metaDescription: result.description
      }));
    } catch (error) {
      console.error("AI Meta Description Generation Error:", error);
    } finally {
      setIsGeneratingDesc(false);
    }
  }, [data.blogTitle, data.primaryKeyword, isGeneratingDesc]);

  const detectInternalLinks = useCallback(async () => {
    if (!data.blogTitle || !data.websiteDomain || isDetectingLinks) return;

    setIsDetectingLinks(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: `Find relevant existing pages on the website "${data.websiteDomain}" that could serve as internal links for a new article titled "${data.blogTitle}". 
        Return a list of 3-5 relevant URLs from this domain only.`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      let detectedLinks = "";
      
      if (chunks && chunks.length > 0) {
        const urls = chunks
          .map(chunk => chunk.web?.uri)
          .filter(uri => uri && uri.includes(data.websiteDomain))
          .slice(0, 5);
        detectedLinks = urls.join('\n');
      } else {
        detectedLinks = response.text || "";
      }

      setData(prev => ({
        ...prev,
        internalLinks: prev.internalLinks ? `${prev.internalLinks}\n${detectedLinks}` : detectedLinks
      }));
    } catch (error) {
      console.error("AI Link Detection Error:", error);
    } finally {
      setIsDetectingLinks(false);
    }
  }, [data.blogTitle, data.websiteDomain, isDetectingLinks]);

  const generatedPrompt = useMemo(() => {
    return `${PROMPT_TEMPLATE_TOP}
Blog Title (H1): ${data.blogTitle || '[INSERT BLOG TITLE]'}
Primary Keyword: ${data.primaryKeyword || '[INSERT PRIMARY KEYWORD]'}
1. Secondary Keywords: ${data.secondaryKeywords || '[INSERT SECONDARY KEYWORDS]'}
2. Internal Links: ${data.internalLinks || '[INSERT INTERNAL LINKS]'}

SEO Meta Tags: ${data.seoMetaTags || '[INSERT SEO META TAGS]'}
Meta Description: ${data.metaDescription || '[INSERT META DESCRIPTION]'}

External Authority Links: ${data.externalLinks || '[INSERT EXTERNAL LINKS]'}
${PROMPT_TEMPLATE_BOTTOM}`;
  }, [data]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }, [generatedPrompt]);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-7xl mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
            <Icons.Sparkles />
          </div>
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Discover Architect
            </h1>
            <p className="text-slate-400 text-sm">SEO Editorial Prompt Engineer</p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-slate-800"
          >
            <Icons.Reset />
            Clear Form
          </button>
        </div>
      </header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input Form */}
        <section className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm sticky top-8 max-h-[85vh] overflow-y-auto custom-scrollbar">
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-1 text-white">Campaign Parameters</h2>
            <p className="text-slate-500 text-sm">Define the metadata for your high-authority article.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-1">
            <InputGroup
              label="Website Domain"
              name="websiteDomain"
              value={data.websiteDomain}
              placeholder="e.g. techcrunch.com"
              onChange={handleInputChange}
            />
            <InputGroup
              label="Blog Title (H1)"
              name="blogTitle"
              value={data.blogTitle}
              placeholder="e.g. The Future of Renewable Energy in 2024"
              onChange={handleInputChange}
              onAction={suggestKeywords}
              isActionLoading={isSuggesting}
              actionLabel="SUGGEST KEYWORDS"
            />
            <InputGroup
              label="Primary Keyword"
              name="primaryKeyword"
              value={data.primaryKeyword}
              placeholder="e.g. Renewable Energy Trends"
              onChange={handleInputChange}
            />
            <InputGroup
              label="Secondary Keywords"
              name="secondaryKeywords"
              value={data.secondaryKeywords}
              type={FieldType.TEXTAREA}
              placeholder="List keywords separated by commas..."
              onChange={handleInputChange}
            />
            <InputGroup
              label="SEO Meta Tags"
              name="seoMetaTags"
              value={data.seoMetaTags}
              type={FieldType.TEXTAREA}
              placeholder="Comma separated meta tags..."
              onChange={handleInputChange}
              onAction={generateMetaTags}
              isActionLoading={isSuggestingTags}
              actionLabel="GENERATE TAGS"
              disabledCondition={!data.blogTitle}
              onCopy={() => navigator.clipboard.writeText(data.seoMetaTags)}
            />
            <InputGroup
              label="Meta Description"
              name="metaDescription"
              value={data.metaDescription}
              type={FieldType.TEXTAREA}
              placeholder="Brief summary (max 155 chars) including primary keyword..."
              onChange={handleInputChange}
              onAction={generateMetaDescription}
              isActionLoading={isGeneratingDesc}
              actionLabel="GENERATE DESC"
              actionIcon={<Icons.Document />}
              disabledCondition={!data.blogTitle || !data.primaryKeyword}
              onCopy={() => navigator.clipboard.writeText(data.metaDescription)}
            />
            <InputGroup
              label="Internal Links"
              name="internalLinks"
              value={data.internalLinks}
              type={FieldType.TEXTAREA}
              placeholder="Enter URLs or use AI to detect..."
              onChange={handleInputChange}
              onAction={detectInternalLinks}
              isActionLoading={isDetectingLinks}
              actionIcon={<Icons.Radar />}
              actionLabel="DETECT RELEVANT LINKS"
              disabledCondition={!data.blogTitle || !data.websiteDomain}
            />
            <InputGroup
              label="External Authority Links"
              name="externalLinks"
              value={data.externalLinks}
              type={FieldType.TEXTAREA}
              placeholder="Citations from government, academic, or high-trust domains..."
              onChange={handleInputChange}
            />
          </form>
        </section>

        {/* Right Column: Output Preview */}
        <section className="flex flex-col gap-6">
          <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl overflow-hidden flex flex-col h-full shadow-2xl shadow-indigo-500/10">
            {/* Toolbar */}
            <div className="bg-slate-800/50 border-b border-slate-700 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></span>
                <span className="ml-2 text-xs font-medium text-slate-500 uppercase tracking-widest">Prompt Preview</span>
              </div>
              
              <button
                onClick={handleCopy}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all transform active:scale-95 shadow-lg ${
                  copied 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                }`}
              >
                {copied ? <Icons.Check /> : <Icons.Copy />}
                {copied ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-10 bg-[#0c1221] overflow-y-auto max-h-[800px] custom-scrollbar">
              <pre className="whitespace-pre-wrap text-slate-300 mono text-sm leading-relaxed">
                {generatedPrompt}
              </pre>
            </div>
          </div>

          {/* Tips Section */}
          <div className="bg-indigo-950/20 border border-indigo-800/30 rounded-xl p-6">
            <h3 className="text-indigo-300 font-semibold mb-2 flex items-center gap-2">
              <span className="text-xl">💡</span> Pro Tip
            </h3>
            <p className="text-sm text-indigo-200/70 leading-relaxed">
              <strong>Meta Tags</strong> help search engines categorize your content more effectively for niche queries. Our AI analyzes your Title and Keywords to generate tags that bridge relevant topics for Discover.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mt-20 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs pb-12">
        &copy; {new Date().getFullYear()} SEO Discover Architect. Built for professional content teams.
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #0c1221;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
};

export default App;
