---
title: AinPath
summary: In progress. A Bangla-first assistant that helps online shoppers in Bangladesh organise wrong-item disputes, with every legal claim tied to a source.
year: "2026"
role: Team project
context: AI Builders Congress 2026 (in progress)
category: AI & ML
tech: [FastAPI, Next.js, PostgreSQL, pgvector, Tesseract OCR]
cover: ""
github: https://github.com/devXsadik/AinPath
live: ""
featured: false
order: 9
status: published
---

Currently in the design phase for the International AI Builders Congress 2026, with the finale at Daffodil International University on 26 December 2026.

## The problem

Bangladesh's consumer protection directorate has received tens of thousands of e-commerce complaints, and more than half have historically gone unresolved. Buyers don't know which deadline applies to them, which evidence matters, or where to file.

## The plan

- Intake in Bangla, English or Banglish, with consent and privacy controls up front.
- Read the seller's terms PDF and chat screenshots with OCR, and let the user fix low-confidence text.
- Calculate deadlines with deterministic rules, never with an LLM.
- Produce findings that each link back to a page in the user's documents and a pinned legal source, checked by a second, independent verification pass.
- Runs fully offline on a laptop for the live demo, and on regional cloud infrastructure in production.
