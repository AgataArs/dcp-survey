export type Question = {
  id: string;
  text: string;
  type: "single" | "multi" | "text";
  options?: string[];
  allowCustom?: boolean;
  maxSelect?: number;
};

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "Which AI tools do you currently use at work?",
    type: "multi",
    allowCustom: true,
    options: [
      "ChatGPT (OpenAI)",
      "Microsoft Copilot",
      "Claude (Anthropic)",
      "Gemini (Google)",
      "Perplexity",
      "Midjourney / DALL·E / image gen tools",
      "AI features in existing tools (Notion, Canva, Grammarly…)",
      "I don't use any AI tools yet",
    ],
  },
  {
    id: "q2",
    text: "How would you describe your current level of AI usage?",
    type: "single",
    options: [
      "I don't use AI tools yet",
      "Occasionally — mostly simple tasks like summarising or rewording",
      "Regularly — I experiment across different use cases",
      "AI is integrated into my daily workflow across multiple tasks",
      "Advanced — I use automations, custom setups, or integrations",
    ],
  },
  {
    id: "q3",
    text: "How confident are you in writing prompts that consistently give useful results?",
    type: "single",
    options: [
      "Not confident — I often get vague or unhelpful responses",
      "Somewhat confident — works for simple tasks, struggle with complex ones",
      "Confident — I know how to structure prompts effectively",
      "Very confident — I use chain-of-thought, role prompting, few-shot examples, etc.",
    ],
  },
  {
    id: "q4",
    text: "Which of the following have you done with AI?",
    type: "multi",
    allowCustom: false,
    options: [
      "Summarised or rewritten documents",
      "Drafted emails, reports, or presentations",
      "Conducted research or competitive analysis",
      "Analysed data or generated insights from spreadsheets",
      "Generated images or visual content",
      "Generated or edited video content",
      "Automated a repetitive task or workflow",
      "Built or used a custom GPT / AI assistant",
      "Integrated AI via API or no-code platform (Make, Zapier…)",
      "None of the above",
    ],
  },
  {
    id: "q5",
    text: "Where do you feel your biggest skill gap is right now?",
    type: "multi",
    maxSelect: 3,
    allowCustom: true,
    options: [
      "Writing prompts that produce reliable, high-quality output",
      "Knowing which tool to use for which task",
      "Using AI for research — finding, verifying, synthesising information",
      "Creating polished presentations and visual content with AI",
      "Generating or editing video with AI",
      "Using AI to analyse data and extract insights",
      "Automating repetitive tasks or building AI workflows",
      "Understanding what's safe and compliant to use AI for at work",
      "Moving beyond basics — I use AI but feel I'm scratching the surface",
    ],
  },
  {
    id: "q6",
    text: "What would make the biggest difference in how you use AI at work?",
    type: "multi",
    maxSelect: 3,
    allowCustom: true,
    options: [
      "A structured introduction to prompting techniques",
      "Ready-made prompt templates tailored to my role and tasks",
      "Hands-on practice with real work examples",
      "A clear framework for deep research using AI",
      "Guidance on AI tools for presentations and content creation",
      "Guidance on video and image generation tools",
      "How to automate tasks and build AI-assisted workflows",
      "A curated list of tools worth investing time in right now",
      "Internal guidelines on data security and responsible AI use",
    ],
  },
  {
    id: "q7",
    text: "Which workshop format would you get the most value from?",
    type: "multi",
    allowCustom: false,
    options: [
      "Live workshop with hands-on exercises",
      "Short focused sessions by topic (60–90 min each)",
      "Recorded sessions I can watch asynchronously",
      "Written guides or prompt libraries to reference on the job",
      "A dedicated Teams channel for sharing AI tips and use cases",
    ],
  },
  {
    id: "q8",
    text: "In your role, what task or workflow could AI improve the most — but you haven't been able to crack yet?",
    type: "text",
  },
];
