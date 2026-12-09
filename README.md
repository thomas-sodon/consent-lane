# ConsentLane

A free, single-page generator for iOS apps that send user data to a third-party AI provider (OpenAI, Anthropic, Google Gemini, Mistral or others) and need to meet App Review guideline 5.1.2(i): clear disclosure, and explicit permission before personal data is shared.

**Use it:** https://thomassodon.com/consentlane

You describe your app, and it gives you:

- a live preview of the consent screen
- SwiftUI code for the consent sheet, with a stored, versioned consent flag
- React Native code (a modal plus AsyncStorage helpers; works in Expo)
- a privacy policy section that matches the screen
- App Review notes that walk the reviewer to the screen on a fresh install
- a checklist to go through before you resubmit

Everything runs in your browser. There is no backend, no account and no analytics, and no LLM is called. Nothing you type is sent anywhere.

## Important

Everything it writes is a draft. Review and edit it before you ship. It is not legal advice, and no tool can promise App Review approval. Read Apple's own wording in the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage). This project is not affiliated with Apple, OpenAI, Anthropic, Google or Mistral.

## Run it locally

It is one file, `index.html`. Open it in a browser.

## Test

```bash
npm install
npx playwright install chromium
npm test
```

`tests/smoke.mjs` loads the page, fills in awkward input (quotes, backslashes, apostrophes), and checks that the generated Swift and TSX strings stay valid, that the React Native code uses only AsyncStorage calls that exist in v2 and v3, and that the page has no console errors or sideways scroll.

## Contributing

If a reviewer told you what they wanted to see, or a template is wrong for your setup, open an issue or email contact@thomassodon.com.

## Support

ConsentLane is free. If it saved you a resubmission, you can [chip in](https://donate.stripe.com/28E8wIbnW5yc6wagzLebu03).

## License

[MIT](LICENSE)
