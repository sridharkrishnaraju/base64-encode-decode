# Base64 Encoder / Decoder

A tiny, dependency-free Base64 encoder/decoder that handles Unicode correctly. Zero dependencies — works in plain HTML, React, Vue, Svelte or Astro.

**▶ [Live demo](https://sgbp.tech/tools/base64-encode-decode)**

```html
<script src="base64-tool.js"></script>
<base64-tool></base64-tool>
```

## What it does

Base64 represents binary or text data using 64 safe ASCII characters. It turns up everywhere in web development: `data:` URIs that inline small images, HTTP Basic Auth headers, embedding fonts in CSS, and moving binary data through JSON or URLs that only accept text. Base64 is **encoding, not encryption** — anyone can decode it — and it inflates size by about 33%.

## Install

```bash
npm install @sgbp/base64-tool
```

or copy `base64-tool.js` into your project.

## Further reading

Maintained by [SGBP — Singapore Build Partners](https://sgbp.tech), a studio building fast,
accessible websites for Singapore SMEs, as one of a set of free developer tools.

## License

MIT © SGBP. Contributions welcome.
