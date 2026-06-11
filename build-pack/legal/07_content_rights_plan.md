# Content Rights and Image Plan

## Principle

Build the archive in a rights-safe way first. Publicly available does not automatically mean reusable or republishable.

## Content statuses

### 1. Rights-cleared full text
Content can be hosted in the app because it is:
- public domain,
- explicitly licensed,
- permission granted,
- or otherwise approved by counsel.

### 2. Source-link only
Content is public to read at the original source, but no republication right is known.

The app may store:
- title,
- author,
- date/year,
- source URL,
- short excerpts,
- editorial summaries,
- tags,
- user notes/highlights if created from the user’s own interaction and legally reviewed.

### 3. Internal processing only
The app may fetch/cache documents for parsing internally, but not display the full text.

### 4. Permission pending
Use metadata and link-out only until written permission is received.

## Recommended launch approach

Launch with metadata, official links, brief context, and highlights. Do not launch by hosting the full text of all 25 corpora.

## Text ingestion rules

For each source:
- store canonical source URL,
- store rights status,
- store date checked,
- store robots/terms notes,
- store copyright notice if present,
- avoid long verbatim copying unless rights-cleared,
- keep editorial summaries original,
- keep quotes short and properly attributed.

## Images

High-quality images should be handled as a rights workflow, not scraped casually.

Allowed sources:
- Wikimedia Commons files with compatible licenses and attribution,
- official media kits that clearly allow editorial/press use,
- direct written permission from rightsholders,
- original commissioned portraits/illustrations.

Avoid:
- Getty/AP/Reuters/news images,
- random blog images,
- social profile images without permission,
- AI-generated realistic portraits of real people.

## Image metadata to store

- leader ID,
- source page,
- file URL,
- creator,
- license,
- attribution text,
- dimensions,
- crop coordinates,
- permission document,
- date checked,
- allowed uses,
- expiration/restrictions.

## Permission outreach template

Subject: Permission request: use of [leader/company] writings in Operator Canon

Hello [Name],

I’m building Operator Canon, a primary-source reading library for business leaders, founders, investors, and students of company-building.

We would like to include [content collection] in a source-respecting format with attribution, canonical links, and clear context. We are seeking permission to [host full text / use selected excerpts / use official images] for educational and editorial purposes.

The product will always:
- link to the original source,
- preserve attribution,
- avoid misleading edits,
- clearly identify the rightsholder,
- remove or update materials on request.

Could you let me know the appropriate process for permission?

Thank you,
[Your name]

## Launch-safe default

Until permission is cleared, show:
- title,
- source link,
- short description,
- tags,
- “why this matters,”
- brief non-substituting excerpts,
- user-created private highlights if legally reviewed.

Do not show full copyrighted documents by default.
