/*
# Seed Demo Data — Projects, Skills, Education, Experiences, Certificates, Blogs

## Overview
Populates the demo portfolio (f0e1d2c3-b4a5-6789-0abc-def123456789) with
realistic development data for Aarav Patel.

## Data created
- 5 projects (AI chatbot, ML dashboard, real-time collab, e-commerce, portfolio CMS)
- 10 skills (React, TypeScript, Node.js, Python, PostgreSQL, AWS, Docker, ML, TensorFlow, GraphQL)
- 2 education records (MS CS at Stanford, BS CE at UC Berkeley)
- 3 experience records (Vercel, Stripe, Palantir)
- 2 certificates (AWS SAA, TensorFlow Developer)
- 5 blog posts (RAG, streaming AI, Zustand, PostgreSQL, multiplayer editor)
*/

-- ============================================================
-- PROJECTS (5)
-- ============================================================
INSERT INTO projects (id, portfolio_id, title, description, image_url, project_url, tags, sort_order) VALUES
  ('a01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'NeuroChat AI',
   'An AI-powered chatbot using GPT-4 and retrieval-augmented generation. Handles 10k+ daily conversations with sub-200ms response latency. Built with Next.js, OpenAI API, and Pinecone vector database.',
   'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
   'https://github.com/aaravpatel/neurochat',
   ARRAY['AI','Next.js','OpenAI','RAG','Pinecone'], 0),

  ('a01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'DataFlow Dashboard',
   'Real-time ML monitoring dashboard tracking model drift, accuracy, and inference latency. Visualizes 50+ metrics with WebSocket updates and customizable alerting.',
   'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
   'https://github.com/aaravpatel/dataflow',
   ARRAY['Machine Learning','React','D3.js','WebSocket','Python'], 1),

  ('a01a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'CollabIDE',
   'A real-time collaborative code editor with multiplayer cursors, voice chat, and AI code completion. Powered by Yjs CRDTs and WebRTC for peer-to-peer sync.',
   'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg',
   'https://github.com/aaravpatel/collabide',
   ARRAY['WebRTC','CRDT','Monaco','Node.js','Real-time'], 2),

  ('a01a0000-0000-0000-0000-000000000004', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'ShopAI Commerce',
   'Headless e-commerce platform with AI-powered product recommendations and visual search. Processes 200+ orders/day with Stripe integration and inventory management.',
   'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg',
   'https://github.com/aaravpatel/shopai',
   ARRAY['E-commerce','Stripe','Next.js','PostgreSQL','AI'], 3),

  ('a01a0000-0000-0000-0000-000000000005', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'PortfolioForge CMS',
   'A headless CMS specifically designed for developer portfolios. Features block-based editing, AI content generation, and one-click deploy to Vercel or Netlify.',
   'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg',
   'https://github.com/aaravpatel/portfolioforge',
   ARRAY['CMS','TypeScript','Supabase','Tailwind','AI'], 4)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SKILLS (10)
-- ============================================================
INSERT INTO skills (id, portfolio_id, name, level, sort_order) VALUES
  ('b01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'React', 95, 0),
  ('b01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'TypeScript', 92, 1),
  ('b01a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'Node.js', 90, 2),
  ('b01a0000-0000-0000-0000-000000000004', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'Python', 88, 3),
  ('b01a0000-0000-0000-0000-000000000005', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'PostgreSQL', 85, 4),
  ('b01a0000-0000-0000-0000-000000000006', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'AWS', 82, 5),
  ('b01a0000-0000-0000-0000-000000000007', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'Docker', 80, 6),
  ('b01a0000-0000-0000-0000-000000000008', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'Machine Learning', 78, 7),
  ('b01a0000-0000-0000-0000-000000000009', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'TensorFlow', 75, 8),
  ('b01a0000-0000-0000-0000-000000000010', 'f0e1d2c3-b4a5-6789-0abc-def123456789', 'GraphQL', 72, 9)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- EDUCATION (2)
-- ============================================================
INSERT INTO education (id, portfolio_id, institution, degree, field_of_study, start_date, end_date, grade, description, sort_order) VALUES
  ('c01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Stanford University',
   'Master of Science',
   'Computer Science (AI Specialization)',
   '2016-09-01', '2018-06-15',
   '3.87 GPA',
   'Thesis: "Neural Architectures for Real-Time Code Completion". Published 2 papers at ACL and EMNLP conferences.',
   0),
  ('c01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'UC Berkeley',
   'Bachelor of Science',
   'Computer Engineering',
   '2012-09-01', '2016-05-20',
   '3.81 GPA',
   'Graduated with honors. President of the AI/ML student club. Built a campus-wide ride-sharing app used by 3,000+ students.',
   1)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- EXPERIENCES (3)
-- ============================================================
INSERT INTO experiences (id, portfolio_id, company, position, description, start_date, end_date, location, is_current, sort_order) VALUES
  ('d01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Vercel',
   'Senior Software Engineer',
   'Leading the AI tooling team building Next.js AI SDK and v0.dev. Architected the streaming AI response system used by 500k+ developers. Mentored 4 engineers.',
   '2022-03-01', NULL,
   'San Francisco, CA (Remote)',
   true, 0),
  ('d01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Stripe',
   'Full-Stack Developer',
   'Built and maintained the Stripe Dashboard analytics pipeline. Shipped real-time payment visualization features used by 100k+ businesses. Reduced page load by 40%.',
   '2019-07-01', '2022-02-28',
   'San Francisco, CA',
   false, 1),
  ('d01a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Palantir Technologies',
   'Software Engineer',
   'Developed data integration pipelines for enterprise clients. Built React-based visualization tools for large-scale datasets (10M+ rows). Automated ETL reducing manual work by 60%.',
   '2018-07-01', '2019-06-30',
   'Palo Alto, CA',
   false, 2)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- CERTIFICATES (2)
-- ============================================================
INSERT INTO certificates (id, portfolio_id, name, issuer, issue_date, expiry_date, credential_url, image_url, sort_order) VALUES
  ('e01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'AWS Certified Solutions Architect – Associate',
   'Amazon Web Services',
   '2023-08-15', '2026-08-15',
   'https://www.credly.com/badges/example-aws-saa',
   '', 0),
  ('e01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'TensorFlow Developer Certificate',
   'Google / TensorFlow',
   '2023-03-10', NULL,
   'https://www.credly.com/badges/example-tf-dev',
   '', 1)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- BLOGS (5)
-- ============================================================
INSERT INTO blogs (id, portfolio_id, title, slug, content, excerpt, cover_image_url, tags, is_published, published_at, sort_order) VALUES
  ('f01a0000-0000-0000-0000-000000000001', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Building RAG Systems with GPT-4 and Pinecone',
   'building-rag-systems-gpt4-pinecone',
   'Retrieval-Augmented Generation (RAG) is the most practical way to build LLM-powered applications that can answer questions about your own data. In this post, I walk through the architecture I used for NeuroChat AI, including chunking strategies, embedding choices, and latency optimization techniques that got us to sub-200ms responses.',
   'A deep dive into building production RAG systems with chunking strategies, embedding optimization, and latency tuning.',
   'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
   ARRAY['AI','RAG','GPT-4','Pinecone','Tutorial'], true, '2024-01-15 10:00:00+00', 0),

  ('f01a0000-0000-0000-0000-000000000002', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Streaming AI Responses with Next.js and Server-Sent Events',
   'streaming-ai-responses-nextjs-sse',
   'When building AI applications, streaming responses are critical for UX. Users should see text appearing in real-time, not wait 5 seconds for a complete response. Here is how I implemented streaming with the Next.js App Router, Server-Sent Events, and edge runtime.',
   'How to implement real-time streaming AI responses in Next.js using SSE and the edge runtime.',
   'https://images.pexels.com/photos/1181271/pexels-photo-1181271.jpeg',
   ARRAY['Next.js','AI','Streaming','SSE','Tutorial'], true, '2024-02-20 14:30:00+00', 1),

  ('f01a0000-0000-0000-0000-000000000003', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'Why I Switched from Redux to Zustand',
   'why-i-switched-redux-to-zustand',
   'After 5 years of Redux and Redux Toolkit, I migrated a 50k-line codebase to Zustand. The result: 30% less boilerplate, faster renders, and a happier team. Here is the migration strategy and what I learned along the way.',
   'A practical migration guide from Redux to Zustand with real-world lessons from a 50k-line codebase.',
   'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg',
   ARRAY['React','State Management','Zustand','Redux'], true, '2024-03-05 09:15:00+00', 2),

  ('f01a0000-0000-0000-0000-000000000004', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'PostgreSQL Performance Tuning: Indexes That Actually Matter',
   'postgresql-performance-tuning-indexes',
   'Most PostgreSQL performance advice is generic. This post covers the specific index strategies I used to take a dashboard query from 4.2 seconds to 12 milliseconds — covering composite indexes, partial indexes, expression indexes, and when NOT to index.',
   'Real-world PostgreSQL index optimization strategies with before/after benchmarks.',
   'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg',
   ARRAY['PostgreSQL','Performance','Database','Indexing'], true, '2024-04-10 11:00:00+00', 3),

  ('f01a0000-0000-0000-0000-000000000005', 'f0e1d2c3-b4a5-6789-0abc-def123456789',
   'The Architecture of a Multiplayer Code Editor',
   'architecture-multiplayer-code-editor',
   'Building CollabIDE taught me more about distributed systems than any course. This post breaks down the architecture: Yjs CRDTs for conflict-free editing, WebRTC for peer-to-peer sync, and the signaling server that ties it all together.',
   'A technical breakdown of how CollabIDE works: CRDTs, WebRTC, and real-time sync architecture.',
   'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg',
   ARRAY['WebRTC','CRDT','Architecture','Real-time'], false, NULL, 4)
ON CONFLICT (id) DO NOTHING;
