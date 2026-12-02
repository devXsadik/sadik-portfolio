---
title: CoWork API
summary: A multi-tenant REST API for booking coworking rooms, built to hold its rules under concurrent requests.
year: "2026"
role: Team Binary DIU
context: ICT Fest hackathon preliminary
category: Backend
tech: [Python, FastAPI, SQLAlchemy, SQLite, JWT, Docker]
cover: ""
github: https://github.com/devXsadik/ICT_Fest_Hackathon_Preliminary
live: ""
featured: false
order: 8
status: published
---

A hackathon brief with strict business rules, where every rule had to hold **even when requests arrive at the same time**.

- No double-booking: overlapping confirmed bookings for a room are rejected, back-to-back ones are allowed.
- A quota of three bookings per member in any 24 hours, and a rate limit of 20 booking requests per minute.
- Cancellation refunds of 100%, 50% or 0% depending on notice, with exactly one refund record per booking.
- JWT access tokens that last 15 minutes, single-use refresh tokens, and logout that revokes the token immediately.
- Strict multi-tenancy: data from another organisation behaves as if it doesn't exist.

Runs in one Docker container with the schema created on first start.
