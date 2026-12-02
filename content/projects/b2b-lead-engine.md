---
title: B2B Lead Engine
summary: An AI pipeline that finds small local businesses with no website, qualifies them, enriches their contact details and serves the results in a dashboard.
year: "2026"
role: Solo, AI and full-stack
context: ""
category: AI & ML
tech: [Python, LangGraph, LangChain, SQLAlchemy, SerpAPI, Next.js]
cover: ""
github: https://github.com/devXsadik/b2b-lead
live: ""
featured: false
order: 9
status: published
---

## The idea

Plenty of small service businesses, like food trucks, cleaners and handymen, live entirely on Facebook or Instagram. They're exactly the people who might pay for a website, and they're hard to find by hand.

## The pipeline

Built as a LangGraph graph, where each step is a node with typed state:

1. **Discover** businesses from search queries by trade and city (SerpAPI).
2. **Qualify** them: classify their URLs and check whether a real website exists.
3. **Enrich** contact details from Hunter, WHOIS and an LLM, behind one interface so sources can be swapped.
4. **Extract** structured details with prompts that return validated models.
5. **Store** everything in SQLite through SQLAlchemy and **export** to CSV or JSON.

Searches are configured in YAML, so targeting a new trade or city doesn't need code changes.

## The dashboard

A Next.js dashboard reads the same database to list leads, show stats and open a detail page for each business, with pricing and checkout pages for selling access.

## Engineering

- Pluggable providers for OpenAI, Google GenAI and Groq through LangChain.
- Tests with pytest, linting with ruff and type checks with mypy in CI.
