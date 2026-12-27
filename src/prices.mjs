// API list prices in US dollars per million tokens, standard tier, as published by Anthropic, OpenAI and
// Google on 27 Dec 2026. OpenAI and Google charge more for a very long prompt on some models.
// Cache writes cost 1.25x input for the 5-minute cache and 2x for the 1-hour cache; cache reads
// have their own per-model rate. Claude Code on a subscription is not billed this way, so Tare
// calls these numbers "API-equivalent" cost: what the same work would cost on the API.
export const PRICES_AS_OF = "2026-12-27";
export const OTHER_PRICES_AS_OF = "2026-12-27";

const P = (input, output, read, over) => ({ input, output, read: read ?? input, ...(over && { over }) });
const LONG = (above, input, output, read) => ({ above, input, output, read });
// OpenAI, from GPT-5.4 on: above 272,000 input tokens the whole request costs 2x for input and 1.5x for output.
// From GPT-5.6 on, writing to the cache costs 1.25x input (the 30-minute cache; the logs don't say which one).
const O = (input, output, read = input, writes) => {
  const w = (x) => (writes ? { write: x * 1.25 } : {});
  return { input, output, read, ...w(input), over: { above: 272_000, input: input * 2, output: output * 1.5, read: read * 2, ...w(input * 2) } };
};
// Google's price for Gemini 3.6 and 3.8 Flash doubles on 1 January 2027 (Pacific time).
const NEW_YEAR = Date.parse("2027-01-01T08:00:00Z");
const TABLE = [
  [/^claude-(fable|mythos)-5-2(?!\d)/, P(8, 40, 0.2)],
  [/^claude-(fable|mythos)-5-1(?!\d)/, P(10, 50, 0.25)],
  [/^claude-(fable|mythos)-5(?!-\d{1,2}(?!\d))/, P(10, 50, 1)],
  [/^claude-opus-5-[56](?!\d)/, P(4, 20, 0.2)],
  [/^claude-opus-5(?!-\d{1,2}(?!\d))/, P(5, 25, 0.5)],
  [/^claude-opus-4-[5-9]/, P(5, 25, 0.5)],
  [/^claude-opus-4/, P(15, 75, 1.5)],
  [/^claude-3-opus/, P(15, 75, 1.5)],
  [/^claude-sonnet-5-[56](?!\d)/, P(2, 10, 0.1)],
  [/^claude-sonnet-5(?!-\d{1,2}(?!\d))/, P(2, 10, 0.2)],
  [/^claude-(sonnet-4|3-[57]-sonnet)/, P(3, 15, 0.3)],
  [/^claude-haiku-5-5(?!\d)/, P(0.1, 0.5, 0.01)],
  [/^claude-haiku-4-5/, P(1, 5, 0.1)],
  [/^claude-3-5-haiku/, P(0.8, 4, 0.08)],
  // OpenAI (Codex CLI and others). Models with no cached rate are priced at full input.
  [/^gpt-6\.[23]-astra/, O(8, 40, 0.4, true)],
  [/^gpt-6-astra/, O(10, 50, 1, true)],
  [/^gpt-6\.[12]-sol/, O(2, 10, 0.1, true)],
  [/^gpt-6-sol/, O(2, 10, 0.2, true)],
  [/^gpt-6\.1-terra/, O(1, 5, 0.05, true)],
  [/^gpt-6-luna/, O(0.1, 0.5, 0.01, true)],
  [/^gpt-5\.6-sol/, O(5, 30, 0.5, true)],
  [/^gpt-5\.6-terra/, O(2, 12, 0.2, true)],
  [/^gpt-5\.6-luna/, O(0.2, 1.2, 0.02, true)],
  [/^gpt-5\.5-pro/, O(30, 180)],
  [/^gpt-5\.5/, O(5, 30, 0.5)],
  [/^gpt-5\.4-pro/, O(30, 180)],
  [/^gpt-5\.4-mini/, P(0.75, 4.5, 0.075)],
  [/^gpt-5\.4-nano/, P(0.2, 1.25, 0.02)],
  [/^gpt-5\.4/, O(2.5, 15, 0.25)],
  [/^gpt-5\.3-codex/, P(1.75, 14, 0.175)],
  [/^gpt-5\.2-pro/, P(21, 168)],
  [/^gpt-5\.2/, P(1.75, 14, 0.175)],
  [/^gpt-5(\.1)?(-codex)?-mini/, P(0.25, 2, 0.025)],
  [/^gpt-5-nano/, P(0.05, 0.4, 0.005)],
  [/^gpt-5-pro/, P(15, 120)],
  [/^gpt-5(\.1)?(-codex(-max)?)?$/, P(1.25, 10, 0.125)],
  // Google (Gemini CLI and others); the Pro models cost more for prompts over 200k tokens.
  [/^gemini-3\.[68]-flash(?!-lite)/, { ...P(0.75, 3.75, 0.075), from: { at: NEW_YEAR, ...P(1.5, 7.5, 0.15) } }],
  [/^gemini-3\.5-flash-lite/, P(0.3, 2.5, 0.03)],
  [/^gemini-3\.1-flash-lite/, P(0.25, 1.5, 0.025)],
  [/^gemini-3\.1-pro/, P(2, 12, 0.2, LONG(200_000, 4, 18, 0.4))],
  [/^gemini-3-flash/, P(0.5, 3, 0.05)],
  [/^gemini-2\.5-pro/, P(1.25, 10, 0.125, LONG(200_000, 2.5, 15, 0.25))],
  [/^gemini-2\.5-flash-lite/, P(0.1, 0.4, 0.01)],
  [/^gemini-2\.5-flash/, P(0.3, 2.5, 0.03)],
];

// A Claude model newer than this table takes the newest price known for its family, and the report says
// so. Before 0.2.8 it silently took an older row: Opus 5.6 was charged at Opus 5's higher price.
const NEWEST = { fable: "claude-fable-5-2", mythos: "claude-mythos-5-2", opus: "claude-opus-5-6", sonnet: "claude-sonnet-5-6", haiku: "claude-haiku-5-5" };
const listed = (model) => TABLE.find(([re]) => re.test(model))?.[1] ?? null;
const newestOf = (model) => {
  const m = /^claude-(fable|mythos|opus|sonnet|haiku)-(\d+)/.exec(model);
  return m && Number(m[2]) >= 5 ? NEWEST[m[1]] : null;
};

// The price at a given moment, so a call is charged what it cost on its own day.
export function priceFor(model, when = Date.now()) {
  if (!model) return null;
  const known = newestOf(model);
  const p = listed(model) ?? (known ? listed(known) : null);
  return p?.from && when >= p.from.at ? p.from : p;
}

// The model whose price stands in for one that is not in the table yet, or null when the price is its own.
export const pricedAs = (model) => (model && !listed(model) ? newestOf(model) : null);

// Short display name: claude-opus-5-5 -> Opus 5.5, gpt-5.3-codex -> GPT-5.3 Codex, gemini-3.1-pro-preview -> Gemini 3.1 Pro
export function modelName(model) {
  if (/^gpt-/.test(model || "")) return model.replace(/^gpt/, "GPT").replace(/-(\w)/g, (_, c, i) => (i > 3 ? " " + c.toUpperCase() : "-" + c));
  if (/^gemini-/.test(model || ""))
    return model
      .replace(/-preview.*$|-\d{2}-\d{2}$/, "")
      .split("-")
      .map((w) => w[0].toUpperCase() + w.slice(1))
      .join(" ")
      .replace(/ Lite$/, "-Lite");
  const m = /^claude-(\w+)-(\d+)(?:-(\d+))?/.exec(model || "");
  if (!m) return model || "unknown";
  return `${m[1][0].toUpperCase()}${m[1].slice(1)} ${m[2]}${m[3] && m[3].length < 3 ? "." + m[3] : ""}`;
}

// Usage for one API call, summed over `iterations` when the log has them (the top-level
// numbers can be zero while the iterations hold the real counts).
export function readUsage(u) {
  if (!u) return null;
  const parts = Array.isArray(u.iterations) && u.iterations.length ? u.iterations : [u];
  const out = { input: 0, write5m: 0, write1h: 0, read: 0, output: 0, thinking: 0, fast: u.speed === "fast" };
  for (const it of parts) {
    out.input += it.input_tokens || 0;
    out.read += it.cache_read_input_tokens || 0;
    out.output += it.output_tokens || 0;
    const cc = it.cache_creation;
    const created = it.cache_creation_input_tokens || 0;
    if (cc && (cc.ephemeral_5m_input_tokens || cc.ephemeral_1h_input_tokens)) {
      out.write5m += cc.ephemeral_5m_input_tokens || 0;
      out.write1h += cc.ephemeral_1h_input_tokens || 0;
    } else out.write5m += created;
  }
  out.thinking = u.output_tokens_details?.thinking_tokens || 0;
  return out;
}

export function costOf(model, u) {
  const p = priceFor(model);
  if (!p || !u) return null;
  // Fast mode costs twice the standard rate on every model that offers it
  const k = u.fast && /opus-(5|4-8)|(fable|mythos)-5-2/.test(model) ? 2 : 1;
  // Claude Haiku 5.5 bills prompts over 100K tokens at a higher rate
  const big = /haiku-5-5/.test(model) && u.input + u.read + u.write5m + u.write1h > 100_000 ? 5 : 1;
  const r = (x) => (x * k * big) / 1e6;
  return {
    input: u.input * r(p.input),
    write: u.write5m * r(p.input * 1.25) + u.write1h * r(p.input * 2),
    read: u.read * r(p.read),
    output: u.output * r(p.output),
    thinking: u.thinking * r(p.output),
  };
}

export const total = (c) => (c ? c.input + c.write + c.read + c.output : 0);
