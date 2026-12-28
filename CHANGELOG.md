# Changelog

## 0.2.9

- **The README names Rolelock 0.1.5.** It named 0.1.4. Rolelock 0.1.4 and older could say CLEAR on a project where Lovable's older migration files had not been read.
- Tare itself is unchanged.

## 0.2.8

- **Opus 5.6 and Sonnet 5.6 have their own prices.** Tare had no row for them, so it charged Opus 5.6 at Opus 5's rate ($5 in, $25 out, $0.50 for cache reads, instead of $4, $20 and $0.20) and Sonnet 5.6's cache reads at twice their price. Reports that include either model showed too high a cost. Run `npx tarelab` again for the right one. Prices checked against Anthropic's, OpenAI's and Google's pages on 27 December 2026.
- **OpenAI's GPT-6 models are priced** (Astra, Sol, Terra and Luna). Codex calls that used them were left out of the total. GPT-5.6 Sol has its current price, and from GPT-5.4 on a prompt over 272,000 tokens costs what OpenAI charges for it.
- **Gemini 3.6 and 3.8 Flash double in price on 1 January 2027.** Tare charges each call at the price of its own day.
- **A Claude model newer than the price list is no longer charged at an older model's price without a word.** It takes the newest price Tare knows for that family, and the report names it.
- **The output trim works on Windows with Claude Code's PowerShell tool.** It only looked at Bash before. If you ran `npx tarelab fix` on Windows, run it once more to update the hook. The report and the receipt count PowerShell commands and commits too.

## 0.2.7

- **The README names Rolelock 0.1.2.** 0.2.6's named `rolelock@0.1.0`, which can say CLEAR when a hole exists. It also names Meterlock, so all seven Priberry tools are listed.
- Tare itself is unchanged.

## 0.2.6

- **Six Priberry tools.** The README, llms.txt, the site footers and the plugin marketplace description now name Rolelock too (`npx rolelock@0.1.0 ./my-app`), and the README and llms.txt give each tool its one command.

## 0.2.5

- Tested on Mac, Windows and Linux, with Node 20 and 24, on every change. Runs on all three (Node 20+).
- Each release now also goes to the official MCP registry, so it lists the same version as npm.
- The README, the Smithery listing and the site's install links pin the current version. A test fails the release if any pin is out of date.
- The README and site name all of Priberry's tools: Launch Blockers, Greenlit, Crumple and MarkOS.

## 0.2.4

Fixes to the counting. **Your totals will change after upgrading.**

- A resumed or forked session copies earlier API calls into a new log file. Earlier versions counted those calls again, with their tool output, prompts and commits. Each is now counted once; the new session is still charged for reading that history again.
- Sub-agent logs more than a few folders down, such as those written by workflows, are now read.
- Claude Fable 5.2, Mythos 5.2 and Sonnet 5.5 have their own prices. Before, they took an older model's rates (Fable 5.2 was priced well above list). Fast mode is now doubled on every model that offers it. Anthropic prices as of 27 Nov 2026.
- A reply logged over several lines is priced from its fullest line. Before, a first line with partial output could price it low.
- `--days N` no longer skips a log last written early on the window's first day.
- The first run after upgrading reads your logs afresh.

## 0.2.3

- Every hint now prints the command that works after `npx` (`npx tarelab fix`, not `tare fix`), so it runs without a global install. Help says how to get the short `tare` command.

## 0.2.2

- "What filled the context" no longer lists the same MCP server twice: every tool of a server is now added up into one row, so the top five shows five different sources.

## 0.2.1

- A welcome screen: in a wide terminal, Tare's report now opens with a pixel-art balance, a stack of tokens on the heavy pan, and the three commands that matter. Pipes, CI, `NO_COLOR`, `--json` and narrow windows get plain text as before.

## 0.2.0

- Reads more agents than Claude Code: Codex CLI (with how close you came to your ChatGPT plan's usage limits),
  Gemini CLI, and Cline, Roo Code and Kilo Code in VS Code, Cursor, Windsurf and other VS Code-based editors.
  Wrapped shows spend by agent when you use more than one.
- OpenAI and Google API list prices (as of 8 Nov 2026) next to Anthropic's.
- `tare setup`: adds Tare's MCP server to every AI coding app found (Claude Code, Claude Desktop, Cursor, VS Code,
  Windsurf, Codex, Gemini CLI, Kiro, opencode, Amazon Q, LM Studio, Cline, Roo Code, Kilo Code), pinned to the
  exact version, with backups and `--undo`.
- A Gemini CLI extension, and an MCP registry manifest.
- The Claude Code plugin runs its own bundled code for the MCP server instead of an unpinned `npx tarelab`.
- Help no longer mentions a "repeat guard" that doesn't exist.

## 0.1.0

- First release: Wrapped from Claude Code logs, the share card, the output trim and cache countdown
  (`tare fix`), the receipt, and the MCP server.
