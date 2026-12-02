---
title: CricketHub-BD
summary: A cricket community for Bangladeshi fans with live match chat, scorecards and a moderator dashboard.
year: "2025"
role: Solo, full-stack
context: ""
category: Full-stack
tech: [React, Express, MongoDB, Socket.io, JWT]
cover: ""
github: ""
live: https://crickethub-bd.vercel.app
featured: false
order: 7
status: published
---

## Why

Match-day conversation for Bangladeshi cricket fans is scattered across Facebook comments. I wanted one place to follow the score and talk about it as it happens.

## How it works

- **Live chat rooms** for each match over Socket.io, saved in MongoDB.
- **Scorecards** with current and required run rate, updated by moderators.
- **A moderator dashboard** for live score updates, match moderation and announcements.
- **Auth** with short-lived JWT access tokens, refresh tokens, bcrypt-hashed passwords and rate limiting on the login routes.
