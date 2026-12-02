---
title: DataForge
summary: Convert datasets between 13 formats, from CSV and Excel to Parquet, Avro and HDF5, with a preview of the schema before you download.
year: "2026"
role: Solo, full-stack
context: ""
category: Full-stack
tech: [Python, Flask, Pandas, Next.js, React]
cover: /images/work/dataforge.webp
github: https://github.com/devXsadik/dataset-file-convertor
live: https://dataforge-binary.vercel.app
featured: false
order: 8
status: published
---

## Why

In machine learning coursework I kept writing the same few lines of Pandas to turn one file format into another. DataForge turns that into a drag and drop.

## What it does

- **Any-to-any conversion** between CSV, TSV, Excel, JSON, JSON Lines, Parquet, Feather, ORC, XML, YAML, SQLite, HDF5 and Avro.
- **Preview** the column types and first rows before converting.
- Detects the input format from the file.
- Handles files up to 500 MB, converting in a background thread pool so the server stays responsive.

## How it's built

A Flask and Pandas backend does the conversion work. A separate Next.js frontend handles upload, preview and download, so each side can be deployed and scaled on its own.
