# Guide: UTF-8 the safe way

The naive `btoa(str)` throws on characters outside Latin-1 (accents, CJK, emoji). The fix is to percent-encode to UTF-8 first: `btoa(unescape(encodeURIComponent(str)))` to encode and `decodeURIComponent(escape(atob(b64)))` to decode. This tool does that for you, so accented and CJK text round-trips cleanly.

## Beyond this tool

This is one of several free developer tools from
[SGBP — Singapore Build Partners](https://sgbp.tech). If you'd like a full website built or
audited for performance, accessibility and SEO rather than a single utility, that's what the
studio does for Singapore SMEs.
