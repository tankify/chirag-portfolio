"use client";

import { useState } from "react";

const models = [
  { value: "gpt-4o", label: "GPT-4o", encoding: "o200k_base" },
  { value: "gpt-4o-mini", label: "GPT-4o mini", encoding: "o200k_base" },
  { value: "gpt-4-turbo", label: "GPT-4 Turbo", encoding: "cl100k_base" },
  { value: "gpt-3.5-turbo", label: "GPT-3.5 Turbo", encoding: "cl100k_base" },
];

type Token = {
  id: number;
  index: number;
  piece: string;
};

type TokenizeResult = {
  characterCount: number;
  decodedText: string;
  encoding: string;
  model: string;
  ok: boolean;
  tokenCount: number;
  tokens: Token[];
};

export default function TokenExplorer() {
  const [text, setText] = useState("Hello, I am exploring how tokenization works.");
  const [model, setModel] = useState(models[0].value);
  const [result, setResult] = useState<TokenizeResult | null>(null);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "");

  const tokenize = async () => {
    if (!apiBaseUrl) {
      setStatus("The Token Explorer API is not configured yet.");
      return;
    }

    setIsLoading(true);
    setStatus("");

    try {
      const response = await fetch(`${apiBaseUrl}/api/labs/tokenize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model, text }),
      });
      const payload = (await response.json()) as TokenizeResult & { error?: string };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Could not tokenize this text.");
      }

      setResult(payload);
    } catch (error) {
      setResult(null);
      setStatus(error instanceof Error ? error.message : "Could not tokenize this text.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectedModel = models.find((item) => item.value === model);

  return (
    <section className="token-explorer" aria-label="Token Explorer">
      <div className="token-explorer-controls">
        <label>
          <span>MODEL</span>
          <select value={model} onChange={(event) => setModel(event.target.value)}>
            {models.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label} · {item.encoding}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>INPUT TEXT</span>
          <textarea
            maxLength={10000}
            onChange={(event) => setText(event.target.value)}
            placeholder="Write or paste text to tokenize..."
            rows={8}
            value={text}
          />
        </label>

        <div className="token-explorer-actions">
          <button disabled={isLoading || !text.trim()} onClick={tokenize} type="button">
            {isLoading ? "Tokenizing…" : "Tokenize text"} <span aria-hidden="true">↗</span>
          </button>
          <span>{text.length.toLocaleString()} / 10,000 characters</span>
        </div>
      </div>

      {status && <p className="token-explorer-status" role="status">{status}</p>}

      {result ? (
        <div className="token-explorer-results">
          <div className="token-explorer-summary">
            <div><strong>{result.characterCount.toLocaleString()}</strong><span>characters</span></div>
            <div><strong>{result.tokenCount.toLocaleString()}</strong><span>tokens</span></div>
            <div><strong>{result.encoding}</strong><span>{selectedModel?.label ?? result.model}</span></div>
          </div>

          <div className="token-explorer-table-wrap">
            <table>
              <thead>
                <tr><th>POSITION</th><th>TOKEN ID</th><th>TOKEN PIECE</th></tr>
              </thead>
              <tbody>
                {result.tokens.map((token) => (
                  <tr key={`${token.index}-${token.id}`}>
                    <td>{String(token.index + 1).padStart(2, "0")}</td>
                    <td>{token.id}</td>
                    <td><code>{token.piece || "∅"}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="token-explorer-decoded">
            <span>ROUND-TRIP DECODE</span>{result.decodedText}
          </p>
        </div>
      ) : (
        <div className="token-explorer-empty">
          <span>READY</span>
          <p>Select a model and tokenize text to inspect the token IDs and pieces.</p>
        </div>
      )}
    </section>
  );
}
