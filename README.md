# PrepPeak

[Open PrepPeak](https://amanrazz07.github.io/PrepPeak/) · [Question bank](https://amanrazz07.github.io/PrepPeak/#bank) · [Roadmap](https://amanrazz07.github.io/PrepPeak/#roadmap)

PrepPeak is an independent study planner for a first SBI PO attempt in 2027. Follow a 24-week roadmap, complete daily tasks, practise questions by topic and revisit mistakes.

## Question sources

The bank separates memory-based adaptations, shift mocks and original drills. Adaptations use [Adda247’s archive](https://www.bankersadda.com/sbi-po-previous-years-papers-download-pdfs/) and [Testbook](https://testbook.com/question-answer/ques--5926915e88f34c08ebf5211e). Wording and options can differ from the original exam. The study guide uses the 2026 pattern. Check [SBI Careers](https://sbi.bank.in/web/careers/current-Openings) when the 2027 notice appears.

## Progress and offline use

Notes, scores, bookmarks and progress stay in the current browser's local storage. The online site and a downloaded copy have separate storage. To work offline, download [the standalone HTML file](https://github.com/amanrazz07/PrepPeak/raw/main/docs/index.html) and open it in a browser.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to validate the cards and generate both the standalone copy in `dist/` and the published copy in `docs/`. Run `npm test` after building for card validation and a browser smoke test using Microsoft Edge.

GitHub Pages serves `/docs` from the `main` branch. Include the rebuilt `docs/index.html` when committing site changes.
