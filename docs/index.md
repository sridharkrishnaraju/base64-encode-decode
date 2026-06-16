# Base64 Encoder / Decoder

A tiny, dependency-free Base64 encoder/decoder that handles Unicode correctly. A free, zero-dependency Web Component you can drop into any site.

```html
<script src="base64-tool.js"></script>
<base64-tool></base64-tool>
```

## What it does

Base64 represents binary or text data using 64 safe ASCII characters. It turns up everywhere in web development: `data:` URIs that inline small images, HTTP Basic Auth headers, embedding fonts in CSS, and moving binary data through JSON or URLs that only accept text. Base64 is **encoding, not encryption** — anyone can decode it — and it inflates size by about 33%.

## When you'd use it

Inlining a small logo as a data URI, debugging an `Authorization: Basic` header, or decoding a Base64 blob from an API response.

See the [Usage & API guide](usage.md) for framework examples, or the [guide](guide.md) for tips.

## About

This tool is maintained by [SGBP — Singapore Build Partners](https://sgbp.tech), a Singapore
studio building fast, accessible websites for SMEs. It is part of a set of free developer tools.
