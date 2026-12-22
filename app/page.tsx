"use client";

import { useState } from "react";
import {
  atbash,
  caesar,
  checkKey,
  CipherId,
  monoalphabetic,
  vigenere,
} from "@/lib/ciphers";
import { HeroArt, Icon, IconName, Logo } from "./art";

const CIPHERS: {
  id: CipherId;
  icon: IconName;
  weakness: string;
  name: string;
  about: string;
  keyLabel: string;
  defaultKey: string;
}[] = [
  {
    id: "caesar",
    icon: "home",
    weakness: "Only 25 possible keys, so an attacker can try them all.",
    name: "Caesar",
    about: "Shift every letter by the same number of places.",
    keyLabel: "Shift (1 to 25)",
    defaultKey: "3",
  },
  {
    id: "atbash",
    icon: "grid",
    weakness: "There is no key, so anyone who knows the method can read it.",
    name: "Atbash",
    about: "Flips the alphabet: A becomes Z, B becomes Y. No key needed.",
    keyLabel: "",
    defaultKey: "",
  },
  {
    id: "mono",
    icon: "letter",
    weakness: "Common letters still stand out, so frequency analysis can break it.",
    name: "Monoalphabetic",
    about: "Replaces each letter using a shuffled alphabet.",
    keyLabel: "Shuffled alphabet (26 letters)",
    defaultKey: "QWERTYUIOPASDFGHJKLZXCVBNM",
  },
  {
    id: "vigenere",
    icon: "key",
    weakness: "The keyword repeats, so long messages can reveal its length.",
    name: "Vigenère",
    about: "Uses a keyword to give each letter a different Caesar shift.",
    keyLabel: "Keyword",
    defaultKey: "KEY",
  },
];

export default function Home() {
  const [selected, setSelected] = useState(CIPHERS[0]);
  const [message, setMessage] = useState("");
  const [key, setKey] = useState(CIPHERS[0].defaultKey);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  function clearResults() {
    setOutput("");
    setError("");
    setAttempts([]);
    setCopied(false);
  }

  function choose(cipher: (typeof CIPHERS)[number]) {
    setSelected(cipher);
    setKey(cipher.defaultKey);
    clearResults();
  }

  function run(decrypt: boolean) {
    clearResults();
    if (!message) return setError("Please type a message first.");
    const problem = checkKey(selected.id, key);
    if (problem) return setError(problem);

    if (selected.id === "caesar") setOutput(caesar(message, Number(key), decrypt));
    if (selected.id === "atbash") setOutput(atbash(message));
    if (selected.id === "mono") setOutput(monoalphabetic(message, key, decrypt));
    if (selected.id === "vigenere") setOutput(vigenere(message, key, decrypt));
  }

  // Shows what each plain letter turns into with the current key
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let mapped = "";
  if (selected.id !== "vigenere" && !checkKey(selected.id, key)) {
    if (selected.id === "caesar") mapped = caesar(alphabet, Number(key), false);
    if (selected.id === "atbash") mapped = atbash(alphabet);
    if (selected.id === "mono") mapped = monoalphabetic(alphabet, key, false);
  }

  function bruteForce() {
    clearResults();
    if (!message) return setError("Please type an encrypted message first.");
    setAttempts(
      Array.from({ length: 25 }, (_, i) => caesar(message, i + 1, true))
    );
  }

  async function copyResult() {
    await navigator.clipboard.writeText(output);
    setCopied(true);
  }

  // Styles used more than once
  const card =
    "rounded-3xl border border-indigo-400/30 bg-gradient-to-br from-indigo-950/70 to-slate-950/80 p-4 shadow-[0_0_35px_-12px_#6366f1] sm:p-6";
  const field =
    "w-full rounded-2xl border border-indigo-300/20 bg-[#070c24] px-5 py-3 font-mono text-lg text-white outline-none placeholder:text-slate-500 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/20";
  const button =
    "flex cursor-pointer items-center justify-center gap-3 rounded-full px-7 py-3 font-medium transition hover:-translate-y-0.5 hover:brightness-125";
  const outline = `${button} border border-indigo-300/30 bg-white/5`;
  const badge =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white";

  return (
    <div className="flex min-h-screen flex-col bg-[#030718] font-sans text-slate-100 [color-scheme:dark] md:flex-row">
      {/* Sidebar: a top bar on phones, a fixed column on laptops */}
      <aside className="cipher-scroll sticky top-0 z-20 flex flex-col border-indigo-400/20 bg-gradient-to-b from-[#050a22] to-[#0b0f33] p-3 max-md:border-b md:h-screen md:w-72 md:shrink-0 md:overflow-y-auto md:border-r md:p-6">
        <div className="flex items-center gap-3 md:flex-col md:gap-1 md:text-center">
          <Logo className="h-10 w-9 md:h-20 md:w-[4.5rem]" />
          <div>
            <h1 className="text-xl font-bold md:text-3xl">
              Cipher<span className="text-violet-500">Lab</span>
            </h1>
            <p className="hidden text-sm text-slate-400 md:block">Classical Cryptography</p>
          </div>
        </div>

        <nav className="cipher-nav mt-3 flex gap-2 overflow-x-auto pb-1 md:mt-5 md:flex-col md:overflow-visible md:pb-0 md:border-t md:border-white/10 md:pt-5">
          {CIPHERS.map((c) => {
            const active = selected.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => choose(c)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl p-2 pr-4 text-left text-sm transition md:gap-4 md:text-base ${
                  active
                    ? "bg-gradient-to-r from-violet-700 to-blue-600 shadow-[0_0_20px_-4px_#6366f1]"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-indigo-200 md:h-10 md:w-10">
                  <Icon name={c.icon} />
                </span>
                {c.name}
                {active && <Icon name="chevron" className="ml-auto hidden h-4 w-4 md:block" />}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto hidden pt-5 text-center md:block">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <Icon name="code" className="mx-auto mb-2 h-5 w-5 text-indigo-300" />
            <p className="text-sm font-medium">Encrypt • Decrypt • Learn</p>
            <p className="mt-1 text-xs italic text-slate-400">
              Explore the timeless world of cryptography.
            </p>
          </div>
          <p className="mt-4 border-t border-white/10 pt-4 text-sm text-slate-400">
            © 2026 CipherLab <span className="text-violet-500">♥</span>
          </p>
        </div>
      </aside>

      <main className="relative min-w-0 flex-1 overflow-x-clip p-4 md:px-10 md:py-7">
        <HeroArt className="pointer-events-none absolute right-0 top-0 hidden h-64 w-auto lg:block" />

        <div className="relative mx-auto max-w-6xl space-y-5">
          <header className="space-y-3">
            <p className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-indigo-300">
              Classical Cryptography
              <span className="hidden h-px w-32 bg-indigo-400/50 sm:block" />
            </p>
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
              {selected.name}{" "}
              <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                Cipher
              </span>
            </h2>
            <p className="max-w-xl text-lg text-slate-300">{selected.about}</p>
            <p className="flex w-fit max-w-xl items-start gap-3 rounded-xl border border-amber-500/70 bg-amber-950/40 px-4 py-2.5 text-sm">
              <Icon name="info" className="h-5 w-5 shrink-0 text-amber-400" />
              <span>
                <b className="text-amber-400">Weakness:</b> {selected.weakness}
              </span>
            </p>
          </header>

          <section className={`${card} space-y-3`}>
            <div className="flex items-center gap-3">
              <span className={badge}>
                <Icon name="pencil" className="h-4 w-4" />
              </span>
              <label htmlFor="message" className="text-lg font-semibold">
                Message
              </label>
              <span className="ml-auto rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-slate-300">
                {message.length} characters
              </span>
            </div>
            <textarea
              id="message"
              rows={3}
              value={message}
              placeholder="Type your message here..."
              onChange={(e) => {
                setMessage(e.target.value);
                clearResults();
              }}
              className={field}
            />

            {selected.keyLabel && (
              <>
                <div className="flex items-center gap-3">
                  <span className={badge}>
                    <Icon name="shuffle" className="h-4 w-4" />
                  </span>
                  <label htmlFor="key" className="text-lg font-semibold">
                    {selected.keyLabel}
                  </label>
                </div>
                <input
                  id="key"
                  value={key}
                  onChange={(e) => {
                    setKey(e.target.value);
                    clearResults();
                  }}
                  className={`${field} !py-2`}
                />
              </>
            )}

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-5">
              <button
                onClick={() => run(false)}
                className={`${button} bg-gradient-to-r from-violet-700 to-blue-500 shadow-[0_0_22px_-4px_#6366f1]`}
              >
                <Icon name="lock" /> Encrypt <Icon name="chevron" className="h-4 w-4" />
              </button>
              <button onClick={() => run(true)} className={outline}>
                <Icon name="unlock" className="h-5 w-5 text-amber-400" /> Decrypt
                <Icon name="chevron" className="h-4 w-4" />
              </button>
              {selected.id === "caesar" && (
                <button onClick={bruteForce} className={outline}>
                  <Icon name="refresh" /> Try all 25 shifts
                </button>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-red-500/50 bg-red-950/50 p-3 text-red-300">
                {error}
              </p>
            )}
          </section>

          {output && (
            <section className="rounded-3xl border border-emerald-400/40 bg-emerald-950/30 p-4 shadow-[0_0_35px_-12px_#34d399] sm:p-6">
              <p className="mb-2 font-semibold text-emerald-300">Result</p>
              <p data-testid="result" className="whitespace-pre-wrap break-words font-mono text-xl">
                {output}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button onClick={copyResult} className={outline}>
                  <Icon name="copy" /> {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={() => {
                    setMessage(output);
                    clearResults();
                  }}
                  className={outline}
                >
                  <Icon name="refresh" /> Use as message
                </button>
              </div>
            </section>
          )}

          {attempts.length > 0 && (
            <section className={card}>
              <p className="mb-3 text-lg font-semibold">All 25 shifts</p>
              <ul className="grid gap-2 font-mono text-sm sm:grid-cols-2">
                {attempts.map((text, i) => (
                  <li key={i} className="break-words rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <span className="text-violet-300">Shift {i + 1}:</span> {text}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {mapped && (
            <section className={card}>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className={badge}>
                  <Icon name="book" className="h-4 w-4" />
                </span>
                <p className="text-lg font-semibold">Alphabet Mapping</p>
                <span className="text-sm text-slate-400">(plain → encrypted)</span>
              </div>
              <div className="grid grid-cols-7 gap-2 sm:grid-cols-13 xl:grid-cols-[repeat(20,minmax(0,1fr))]">
                {alphabet.split("").map((letter, i) => (
                  <div
                    key={letter}
                    className="overflow-hidden rounded-lg border border-indigo-300/25 text-center font-mono font-bold"
                  >
                    <div className="bg-[#0a0f2b] py-0.5 text-sm">{letter}</div>
                    <div className="bg-indigo-900/60 py-0.5 text-violet-300">{mapped[i]}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}