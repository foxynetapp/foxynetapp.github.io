# Foxy for Android, Windows and Linux

[![Foxy VPN client with its server list](docs/assets/foxy.png)](https://foxynetapp.github.io/)

[دانلود و راهنمای فارسی](https://foxynetapp.github.io/) · [Download and setup in English](https://foxynetapp.github.io/en/) · [USUB for panels](https://foxynetapp.github.io/en/#developers)

Foxy is a free, open-source VPN client for the servers you already have. The site helps you pick a download, install the client, import a config and check protocol support.

| Project | What it provides |
| --- | --- |
| [Android](https://github.com/foxynetapp/android) | The Android app, APK releases and install notes |
| [Desktop](https://github.com/foxynetapp/desktop) | Windows and Linux clients and packages |
| [Core](https://github.com/foxynetapp/core) | Shared Rust library for config parsing, validation and routing |
| [USUB](https://github.com/foxynetapp/usub) | An open subscription format, schema and integration examples |

## Text guides and project data

Read the [Persian guide](docs/index.md) or [English guide](docs/en/index.md) for installation steps, troubleshooting and a protocol comparison. The [JSON catalog](https://foxynetapp.github.io/foxy.json) lists downloads and connection support by operating system. A USUB field can exist even when a client cannot connect with it.

The build produces HTML, JSON-LD, Markdown and the JSON catalog from the same sources. Both pages link to their Markdown versions and an optional [llms.txt directory](https://foxynetapp.github.io/llms.txt). The [sitemap](https://foxynetapp.github.io/sitemap.xml) lists the two canonical HTML pages. Keep installation steps and links accessible without JavaScript.

The site allows public crawling and explicitly permits [Bing grounding](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/). Training preferences are separate. See [Google’s controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) for the distinction.

## Work on the site

GitHub Pages publishes `docs/` from `main`. The Persian and English documents are generated from `src/`. Edit the shared styles, images and browser interactions in `docs/assets/`. Use Node.js 20 or newer and Python 3. There are no npm dependencies.

```sh
npm run build
npm test
npm run preview
```

Preview locally at [127.0.0.1:4173](http://127.0.0.1:4173/). Check both languages and commit the generated documents together with any source changes.

After publishing substantive changes to both pages, run `npm run notify` once. It checks the deployed files against the local build before submitting the two canonical URLs to [IndexNow](https://www.indexnow.org/documentation). The 32-character text filename in `docs/` is a public verification file. A successful submission confirms receipt. Each search engine decides when to crawl and index the pages.

For a client release, run `npm run refresh` to update `src/releases.json` from the two official repositories. Review any changes to installation instructions and protocol support. Run the build and tests again before committing. Update the [organization profile](https://github.com/foxynetapp/.github/blob/main/profile/README.md) download links for the new release, too.

## Assets

- The app captures come from the [Android](https://github.com/foxynetapp/android/tree/e8f40fa2e6c5dfabcf92d5df294eb4092291cf6a/docs/images) and [desktop](https://github.com/foxynetapp/desktop/tree/0ee4a209fcc02e19d5e7f6822b330b9f27de54e7/docs/images) documentation. The screen panels in `src/visuals.mjs` use CSS to show the relevant part of each capture. The logo is from the desktop app.
- The [Android globe](https://github.com/foxynetapp/android/tree/main/tools/globe-gen) supplies the land points in `docs/assets/land.json`. Coordinates are rounded latitude and longitude pairs. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), distributed under the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/).
- Fonts are Geist and Vazirmatn. Interface icons come from Lucide, Simple Icons and Devicon. License notices are in `docs/assets/` and `docs/assets/fonts/`.
- The protocol links use a [pinned USUB v1 draft](https://github.com/foxynetapp/usub/blob/5429a51a1e67cc900238752381f65bb5580fbf29/proto/usub/v1/usub.proto). The example host and user identifier are fictional.
