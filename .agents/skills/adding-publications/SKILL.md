---
name: adding-publications
description: Adds or edits a paper in src/content/publications/ from a BibTeX entry, DOI, arXiv id or plain citation. Use when the user asks to add a publication, paper, preprint or patent, mark a paper as selected, or attach a figure or links to a paper.
argument-hint: [BibTeX, DOI or citation]
---

# Adding a publication

Input, if given: $ARGUMENTS

One file per paper in `src/content/publications/`.
Field meanings are in `src/content/publications/_template.yaml`; this skill covers the decisions the template cannot make for you.

## Steps

1. Choose the id: venue abbreviation plus two-digit year, lowercase letters and digits only (`tro26`, `neurips25`, `arxiv25`).
   Check `ls src/content/publications/` for a clash; if it clashes, append a letter (`tro26b`).
   The id is permanent.
2. Copy `_template.yaml` to `<id>.yaml` and fill it in.
   Drop template comments that no longer help.
   - `authors` in published order, `*` on equal first authors, `†` on the corresponding author, with full names as printed on the paper (`SooJean Han†`), never initials.
     Ask when the marks are unknown; do not guess.
   - `type` is book, journal, conference, preprint or patent.
     A book's `venue` is the publisher.
     A preprint's `venue` is the arXiv id; a patent's is the patent number.
   - `venueShort`: the abbreviation people use for a conference or journal (`NeurIPS`, `CDC`, `L-CSS`); the page shows it in bold in front of the full name.
     Leave it out when there is none (a preprint, a publisher) or when it would repeat `venue`.
   - `areas`: only codes from `src/content/taxonomy/areas.yaml`.
     Choose from the abstract; when unsure, list the candidates for the user.
     Write `areas: []` when there is no abstract to choose from; do not guess from the title.
   - `summary`: optional; one or two plain sentences for a non-specialist.
     Do not paste the abstract, and leave the field out when there is no abstract to write it from.
   - `selected: false` unless the user asks for the carousel.
   - `links`: only the ones the user gave.
     DOI goes under `venue`, PDF under `paper`, GitHub under `code`, a book's online edition under `eBook`.
3. Figure: the row shows the gray "ACSS" placeholder until `figure.image` is set.
   When the user provides an image, put it at `src/assets/images/publications/<id>.png`, then set `image: /images/publications/<id>.png`, a one-sentence `alt` and the `ratio`.
   A short silent `.mp4` loop is allowed in place of the image; never a `.gif`.
4. If the paper should appear on the home page, add a news item with `kind: paper` and `publication: <id>` (see the posting-updates skill).
5. Run `nvm use && npm run build`.
   It fails naming the file if a code or reference is wrong.

## Editing an existing paper

Edit the file in place; never rename it.
Order on the page is automatic (year, then month), so nothing else changes.
