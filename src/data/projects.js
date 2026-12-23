// Configure your project repository and live demo URLs below when ready.
export const PROJECT_LINKS_CONFIG = {
  devindex: {
    github: '', // e.g. 'https://github.com/Vasanth6116/devindex'
    liveDemo: '',
  },
  bankwise: {
    github: '', // e.g. 'https://github.com/Vasanth6116/bankwise'
    liveDemo: '',
  },
  digigold: {
    github: '', // e.g. 'https://github.com/Vasanth6116/digigold-ai-assistant'
    liveDemo: '',
  },
  jewellery: {
    github: '', // e.g. 'https://github.com/Vasanth6116/jewellery-enquiry-automation'
    liveDemo: '',
  },
}

export const PROJECTS = [
  {
    id: 'devindex',
    title: 'DevIndex',
    category: 'Information Retrieval | Search Engine',
    status: 'Completed',
    shortDescription:
      'Built a developer search engine with a custom information retrieval pipeline, eliminating dependency on conventional search libraries. Implemented web crawling, text preprocessing, positional inverted indexing, and BM25-based ranking to deliver relevant developer search results.',
    highlights: [
      'Custom inverted and positional indexing',
      'BM25 relevance ranking',
      'Web crawler with caching and retry mechanisms',
      'Phrase and keyword-based retrieval',
      'URL normalization and document processing',
    ],
    tags: ['JavaScript', 'Node.js', 'React', 'MongoDB', 'BM25', 'Information Retrieval'],
    links: PROJECT_LINKS_CONFIG.devindex,
    details: {
      overview:
        'DevIndex is a custom-built vertical search engine tailored for developer documentation, engineered from scratch without relying on Elasticsearch or external search engines.',
      problemStatement:
        'General-purpose search engines often surface noisy results for technical queries, while off-the-shelf search libraries abstract away the core mechanics of indexing and relevance scoring.',
      architecture:
        'Modular Node.js backend comprising a URL-normalized web crawler, text preprocessing pipeline, MongoDB-persisted positional inverted index, and a BM25 ranking engine served to a React search interface.',
      howItWorks: [
        'Crawls curated developer documentation pages with caching and retry handling.',
        'Normalizes URLs, strips markup, tokenizes, and builds positional postings lists.',
        'Scores matching documents using BM25 term-frequency saturation and document-length normalization.',
        'Supports both keyword queries and exact phrase matching via positional offsets.',
      ],
      technicalImplementation:
        'Implemented positional inverted indexing and BM25 scoring directly in Node.js with MongoDB storage for index structures and document metadata.',
      keyConcepts: [
        'Positional Inverted Index',
        'BM25 Relevance Ranking',
        'URL Normalization',
        'Web Crawling & Caching',
      ],
    },
  },
  {
    id: 'bankwise',
    title: 'BankWise',
    category: 'Generative AI | RAG',
    status: 'Completed',
    shortDescription:
      'Developed a RAG-based banking knowledge assistant using LangChain and Gemini. Implemented hybrid retrieval combining 3,072-dimensional Gemini embeddings with IDF-based sparse BM25 retrieval, followed by Reciprocal Rank Fusion (RRF) to combine retrieval results and improve contextual relevance.',
    highlights: [
      'Hybrid semantic and lexical retrieval',
      'Gemini embeddings',
      'BM25-based sparse retrieval',
      'Reciprocal Rank Fusion',
      'Context-grounded response generation',
      'LangChain integration',
    ],
    tags: ['JavaScript', 'Node.js', 'LangChain', 'Gemini', 'RAG', 'BM25'],
    links: PROJECT_LINKS_CONFIG.bankwise,
    details: {
      overview:
        'BankWise is a Retrieval-Augmented Generation assistant designed to answer banking domain queries with high factual grounding using hybrid search.',
      problemStatement:
        'Dense semantic search alone can miss exact banking terms, product codes, or policy keywords, while pure keyword search misses semantic intent.',
      architecture:
        'Dual-retriever RAG pipeline orchestrated with LangChain.js: a dense retriever powered by 3,072-dimensional Gemini embeddings paired with a sparse IDF-based BM25 retriever, merged via Reciprocal Rank Fusion.',
      howItWorks: [
        'Ingests and chunks banking knowledge documents for dual indexing.',
        'Runs parallel dense (Gemini embeddings) and sparse (BM25) retrieval for each query.',
        'Fuses ranked candidate lists using Reciprocal Rank Fusion (RRF).',
        'Passes top-ranked context chunks to Gemini for grounded answer generation.',
      ],
      technicalImplementation:
        'Built in Node.js using LangChain.js and Google Gemini APIs, combining vector similarity with custom BM25 lexical scoring and RRF fusion.',
      keyConcepts: [
        'Hybrid Retrieval',
        '3,072-dim Gemini Embeddings',
        'BM25 Sparse Retrieval',
        'Reciprocal Rank Fusion (RRF)',
      ],
    },
  },
  {
    id: 'digigold',
    title: 'DigiGold AI Assistant',
    category: 'AI Engineering | RAG',
    status: 'In Progress',
    shortDescription:
      "Developing a website-based AI knowledge assistant that enables users to retrieve information from publicly available DigiGold website content through natural language queries. Designed a content ingestion and retrieval pipeline integrated with Gemini to generate context-aware responses grounded in the website's knowledge base.",
    highlights: [
      'Website content extraction',
      'Document processing and indexing',
      'Retrieval-Augmented Generation',
      'Gemini integration',
      'Context-grounded responses',
      'Website knowledge-base construction',
    ],
    tags: ['JavaScript', 'Node.js', 'LangChain', 'Gemini', 'RAG', 'Web Crawling'],
    links: PROJECT_LINKS_CONFIG.digigold,
    details: {
      overview:
        'An ongoing AI engineering project building a natural-language knowledge assistant grounded strictly in publicly available DigiGold website content.',
      problemStatement:
        'Visitors looking for specific product, pricing, or policy details across multiple web pages need fast, accurate answers without manually navigating every page.',
      architecture:
        'Automated website content extraction and document processing pipeline feeding a structured knowledge base queried by a Gemini-backed RAG service.',
      howItWorks: [
        'Extracts and cleans publicly available content from target DigiGold web pages.',
        'Splits and indexes processed text into a searchable knowledge base.',
        'Retrieves relevant page context for incoming natural-language questions.',
        'Generates context-grounded responses via Google Gemini.',
      ],
      technicalImplementation:
        'Currently under active development using Node.js, LangChain, web crawling utilities, and Gemini.',
      keyConcepts: [
        'Web Content Extraction',
        'Knowledge-Base Construction',
        'Context-Grounded RAG',
        'Gemini Integration',
      ],
    },
  },
  {
    id: 'jewellery',
    title: 'Jewellery Enquiry Automation',
    category: 'Agentic AI | Workflow Automation',
    status: 'Completed',
    shortDescription:
      'Designed an agentic AI workflow for jewellery business enquiry management using specialised AI agents orchestrated through LangGraph. The system uses a Telegram conversational interface and structured workflows to coordinate enquiry-related operations.',
    highlights: [
      'Multi-agent architecture',
      'LangGraph workflow orchestration',
      'Shared workflow state management',
      'Telegram-based conversational interface',
      'MongoDB-backed enquiry management',
    ],
    tags: ['JavaScript', 'Node.js', 'LangGraph.js', 'Gemini', 'Telegram Bot API', 'MongoDB'],
    links: PROJECT_LINKS_CONFIG.jewellery,
    details: {
      overview:
        'A multi-agent conversational automation system that handles jewellery customer enquiries end-to-end through Telegram using LangGraph.js.',
      problemStatement:
        'Manual handling of repetitive customer enquiries across messaging channels slows response times and makes structured lead tracking inconsistent.',
      architecture:
        'Stateful LangGraph.js multi-agent graph connecting specialized enquiry-handling agents, a Telegram Bot API interface, Gemini reasoning, and MongoDB persistence.',
      howItWorks: [
        'Receives customer messages through the Telegram Bot API.',
        'Routes requests through specialized AI agents in a LangGraph.js state graph.',
        'Maintains shared workflow state across multi-turn conversations.',
        'Persists structured enquiry records in MongoDB.',
      ],
      technicalImplementation:
        'Implemented in Node.js with LangGraph.js for agent orchestration, Gemini for natural language understanding, Telegram Bot API, and MongoDB.',
      keyConcepts: [
        'Multi-Agent Orchestration',
        'LangGraph State Management',
        'Conversational Workflow Automation',
        'MongoDB Persistence',
      ],
    },
  },
]
