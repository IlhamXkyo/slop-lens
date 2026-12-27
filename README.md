# SlopLens

Client-side stylometric linter that checks prose for common LLM writing patterns: sentence-length uniformity, low burstiness, formulaic transitions, banned em/en dashes, and high-frequency buzzwords (English and Bahasa Indonesia).

Zero runtime dependencies. Pure HTML, CSS, JavaScript ES modules, and Canvas 2D.

Live demo: https://ilhamxkyo.github.io/slop-lens/

## What It Checks

- **17-23 Word Cadence Runs**: flags sequences of 3 or more consecutive sentences inside the 17-23 word range.
- **Burstiness (CV)**: calculates sentence length standard deviation divided by mean length (`CV`).
- **Paragraph Opener Monotony**: flags paragraphs where half or more sentences open with formulaic starters (`The`, `This`, `It`, `In`, `Namun`, `Dengan`, `Oleh karena itu`).
- **Em/En Dash and Colon Density**: detects all em dashes and en dashes and reports colons per 300 words.
- **Lexicon and Phrase Rules**: highlights overused English and Bahasa Indonesia puffers, analytical verbs, abstract nouns, and formulaic phrases.
- **Canvas Burstiness Waveform**: hover any bar to inspect the sentence index, word count, and trap status.

## Run Locally

Because `index.html` loads ES modules (`<script type="module" src="js/app.js">`), modern browsers block direct `file://` access due to CORS. Serve the folder over HTTP:

```bash
git clone https://github.com/IlhamXkyo/slop-lens.git
cd slop-lens
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Project Structure

```text
slop-lens/
  index.html         # Workbench markup
  css/styles.css     # Theme tokens, dark/light mode, responsive layout
  js/app.js          # UI controller, backdrop highlighter, canvas tooltip
  js/analyzer.js     # Stylometric scoring engine
  js/dictionary.js   # English and Indonesian lexicon/phrase rules
  js/samples.js      # Built-in comparison samples
  tests/             # Node test suite for js/analyzer.js
  DESIGN.md          # Visual design notes
  LICENSE            # MIT License
```

## Tests

```bash
npm test
```

## Limitations

- Heuristic scoring cannot prove whether text was written by a human or an LLM. Technical writing, legal text, and non-native prose can score low due to consistent sentence length or formal connectives.
- Vocabulary rules support one-click word replacement. Phrase and punctuation rules display editorial notes instead of auto-replacing prose.
- `Strip Dashes` applies a blanket comma replacement; review numeric ranges and clause breaks manually after stripping.
- Overlapping lexicon and phrase matches (for example `crucial` inside `plays a crucial role in`) are both deducted from the score even though only one highlight span is rendered.
- All analysis runs locally in the browser; no text is uploaded.

## License

MIT. See [LICENSE](LICENSE).
