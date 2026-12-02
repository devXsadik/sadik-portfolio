---
title: CricketHub-BD
summary: A cricket management platform with ball-by-ball live scoring, real-time player auctions and tournament hosting.
year: "2025"
role: Solo, full-stack
context: ""
category: Full-stack
tech: [React, Vite, Express, MongoDB, Socket.io, Firebase]
cover: /images/work/crickethub-bd.jpg
github: ""
live: https://crickethub-bd.vercel.app
featured: true
order: 6
status: published
---

## Why

Match-day conversation for Bangladeshi cricket fans is scattered across Facebook comments. I wanted one place to follow the score and talk about it as it happens.

## How it works

- **Live scoring** with ball-by-ball updates over Socket.io.
- **Player auctions** with live bidding and automatic squad management.
- **Tournaments** with automated points tables and team management.
- **Player profiles** with batting, bowling and fielding statistics, plus role-based sign-up and login.
- **Live chat rooms** for each match over Socket.io, saved in MongoDB.
- **Scorecards** with current and required run rate, updated by moderators.
- **A moderator dashboard** for live score updates, match moderation and announcements.
- **Auth** with short-lived JWT access tokens, refresh tokens, bcrypt-hashed passwords and rate limiting on the login routes.
