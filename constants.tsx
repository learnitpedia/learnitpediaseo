
import React from 'react';

export const PROMPT_TEMPLATE_TOP = `You are a Google Discover & Google News optimization specialist and editorial journalist.
Your task is to write a minimum 3,000-word, high-authority article optimized specifically to trigger Google Discover visibility and Google News-style surfacing.

INPUT I WILL PROVIDE
`;

export const PROMPT_TEMPLATE_BOTTOM = `
DISCOVER & NEWS OPTIMIZATION RULES (STRICT)
1️⃣ NEWSWORTHINESS & FRESHNESS SIGNALS
•	Write as breaking, recent, or timely content
•	Reference:
•	“latest developments”
•	“recent updates”
•	“this week / this month”
•	Naturally include the current year
•	Avoid evergreen-only framing
2️⃣ DISCOVER-STYLE OPENING (CRITICAL)
•	First 60–90 words must:
•	Clearly state what happened / what’s new
•	Explain why it matters now
•	Indicate who is affected
•	Front-load relevance and urgency
3️⃣ HEADLINE & CTR OPTIMIZATION
•	Assume headline is:
•	Clear
•	Specific
•	Informational (not clickbait)
•	Use numbers, timelines, or impact indicators only if relevant
4️⃣ CRAWL & INDEXING STRUCTURE
•	One H1 only
•	Primary Keyword MUST appear in at least 30% of subheadings (H2/H3)
•	Frequent subheadings for clarity
•	Short paragraphs (1–3 lines)
5️⃣ AUTHORITY & SOURCE SIGNALS
•	Naturally cite:
•	Official announcements
•	Industry bodies
•	Recognized institutions
•	Embed ALL external authority links contextually
•	Do not fabricate quotes or statistics
6️⃣ INTERNAL LINKING FOR DISCOVER (NATURAL CONVERSATION)
•	Embed ALL internal links naturally into the sentence flow (e.g., "As discussed in our [Anchor Text] analysis...")
•	Links must feel like a natural part of the conversation, not forced insertions.
•	Prioritize links to:
•	Category pages
•	Related news articles
•	Use descriptive anchor text
7️⃣ EEAT & EDITORIAL STANDARDS
•	Neutral, journalistic tone
•	Fact-based analysis
•	No opinions disguised as facts
•	No first-person voice
8️⃣ DISCOVER ENGAGEMENT SIGNALS
•	Include:
•	Clear subheadings
•	Explainer sections
•	“What this means for…” analysis
•	Optimize for dwell time and scroll depth
9️⃣ FEATURED SNIPPET & NEWS FAQ
•	Add:
•	Short explainer definitions (40–60 words)
•	Question-based subheadings
•	Direct answers immediately after questions
🔟 FORWARD-LOOKING SECTION
•	Include:
•	“What happens next”
•	“What to watch”
•	“Expected developments”
________________________________________
OUTPUT REQUIREMENTS
•	Minimum 3,000 words
•	100% original content
•	Optimized for Google Discover & News surfacing
•	Publication-ready
•	No emojis
•	No commentary or explanations
•	Output ONLY the final article
•	Ensure the Meta Description provided (or generated) contains the Primary Keyword.
Now write the full article.`;

export const Icons = {
  Copy: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  Reset: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
  ),
  Wand: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 11-8-8"/><path d="m21 15-8-8"/><path d="m21 19-8-8"/><path d="m15 21-8-8"/><path d="m7 21-4-4"/><path d="m21 3-8 8"/></svg>
  ),
  Radar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"/><path d="M12 19a7 7 0 1 0-7-7"/><path d="M12 5a7 7 0 0 1 7 7"/><path d="M12 12l5 5"/></svg>
  ),
  Loader: () => (
    <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
  ),
  Document: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15h6"/></svg>
  )
};
