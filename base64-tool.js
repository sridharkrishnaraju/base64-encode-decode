/**
 * <base64-tool> — Base64 encode / decode, UTF-8 safe. Zero dependencies.
 * Built & maintained by SGBP — Singapore Build Partners (https://sgbp.tech). MIT.
 */
class Base64Tool extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this.mode = "encode"; }
  connectedCallback() { this.render(); }
  _enc(s) { try { return btoa(unescape(encodeURIComponent(s))); } catch (e) { return "Error: " + e.message; } }
  _dec(s) { try { return decodeURIComponent(escape(atob(s.replace(/\s/g, "")))); } catch (e) { return "Error: not valid Base64"; } }
  _run() {
    const $ = (s) => this.shadowRoot.querySelector(s);
    const v = $("#in").value;
    $("#out").value = !v ? "" : (this.mode === "encode" ? this._enc(v) : this._dec(v));
  }
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        *,*::before,*::after{box-sizing:border-box}
        :host{display:block;width:100%;max-width:560px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
        .card{border:1px solid #e2e2e2;border-radius:12px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.06);padding:16px}
        .tabs{display:inline-flex;border:1px solid #ddd;border-radius:999px;overflow:hidden;margin-bottom:14px}
        .tabs button{font:inherit;font-size:13px;font-weight:600;border:0;background:#fff;color:#555;padding:7px 18px;cursor:pointer}
        .tabs button.on{background:#EB0028;color:#fff}
        label{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;color:#555;margin:10px 0 6px}
        textarea{width:100%;min-height:96px;padding:10px;border:1px solid #ccc;border-radius:8px;font-family:ui-monospace,Menlo,monospace;font-size:14px;resize:vertical}
        .copy{font:inherit;font-size:11px;font-weight:700;color:#EB0028;background:none;border:0;cursor:pointer}
      </style>
      <div class="card">
        <div class="tabs"><button data-m="encode" class="on">Encode</button><button data-m="decode">Decode</button></div>
        <label>Input <button id="clear" class="copy">Clear</button></label>
        <textarea id="in" placeholder="Type or paste text…" spellcheck="false"></textarea>
        <label>Output <button id="copy" class="copy">Copy</button></label>
        <textarea id="out" readonly placeholder="Result appears here…"></textarea>
      </div>`;
    const $ = (s) => this.shadowRoot.querySelector(s);
    this.shadowRoot.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
      this.mode = b.dataset.m;
      this.shadowRoot.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
      this._run();
    }));
    $("#in").addEventListener("input", () => this._run());
    $("#copy").addEventListener("click", () => navigator.clipboard && navigator.clipboard.writeText($("#out").value));
    $("#clear").addEventListener("click", () => { $("#in").value = ""; $("#out").value = ""; $("#in").focus(); });
  }
}
if (!customElements.get("base64-tool")) customElements.define("base64-tool", Base64Tool);
