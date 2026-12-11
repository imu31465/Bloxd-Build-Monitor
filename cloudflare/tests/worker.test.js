import test from "node:test";
import assert from "node:assert/strict";
import {
  mainJsName,
  parseUpdateLogs,
  resolveUpdateLogChunkId,
  buildVarDateTable,
  safeEndpoint,
  getText,
  readRepoJson,
  describeFailure,
  entriesDiffNotification,
  productionNoUpdateLogNotification,
  buildDiscordPayload,
  updateEntryEmbeds,
  workflowFailureStateChanged,
  dispatchIfNeeded,
} from "../src/index.js";

test("mainJsName extracts the exact hashed main bundle", () => {
  assert.equal(
    mainJsName('<script src="/static/js/tykq5g.main.937fd517.js"></script>'),
    "tykq5g.main.937fd517.js",
  );
  assert.equal(mainJsName("<html>no bundle</html>"), null);
});

test("production build changes without new Update Log entries use a neutral notice", () => {
  const notice = productionNoUpdateLogNotification("old-main.js", "new-main.js", []);
  assert.deepEqual(notice, {
    key: "production-hotfix",
    signature: "old-main.js=>new-main.js",
    title: "No Update Log",
    description:
      "old-main.js → new-main.js\n" +
      "No new Update Log entries were found among the latest 10 entries.",
  });
  assert.doesNotMatch(notice.title, /hotfix/i);
  assert.equal(
    productionNoUpdateLogNotification("old-main.js", "new-main.js", [{ title: "New entry" }]),
    null,
  );
  assert.equal(
    productionNoUpdateLogNotification("same-main.js", "same-main.js", []),
    null,
  );
  assert.equal(
    productionNoUpdateLogNotification(null, "new-main.js", []),
    null,
  );
  assert.equal(
    productionNoUpdateLogNotification("old-main.js", "new-main.js", null),
    null,
  );
});

test("resolveUpdateLogChunkId follows the updateLogsData lazy import", () => {
  const main = 'SL.e(105).then(()=>SL(28924)).then(({updateLogsData:oL})=>oL)';
  assert.equal(resolveUpdateLogChunkId(main), "105");
});

test("buildVarDateTable resolves unambiguous exported date constants", () => {
  const main = 'x.d(y,{e:()=>Tb});const Tb=new Date("2026-11-18T12:00:00Z")}';
  assert.deepEqual(
    buildVarDateTable(main, Date.parse("2026-11-16T00:00:00Z")),
    { e: "2026-11-18T12:00:00Z" },
  );
});

test("parseUpdateLogs supports inline dates, variable dates, and descriptions", () => {
  const now = Date.parse("2026-11-16T00:00:00Z");
  const main = 'x.d(y,{e:()=>Tb});const Tb=new Date("2026-11-20T12:00:00Z")}';
  const chunk =
    '({date:new Date("2026-11-15T12:00:00Z"),title:"Published update",description:"Line one\\nLine two"},{author:"A"}),' +
    '({date:Tb.e,title:"Upcoming update",description:"Soon"},{author:"B"})';
  const entries = parseUpdateLogs(chunk, main, now);
  assert.equal(entries.length, 2);
  assert.equal(entries[0].title, "Published update");
  assert.equal(entries[0].description, "Line one\nLine two");
  assert.equal(entries[1].date, "2026-11-20T12:00:00Z");
  assert.equal(entries[1].title, "Upcoming update");
});

test("parseUpdateLogs keeps descriptions longer than the old search window", () => {
  const longDescription = "Snowball Forts ".repeat(400).trim();
  const chunk =
    '({date:new Date("2026-12-12T00:00:00+09:00"),title:"Long update",description:"' +
    longDescription + '"},{author:"A"})';
  const entries = parseUpdateLogs(chunk, "", Date.parse("2026-12-12T00:00:00Z"));
  assert.equal(entries.length, 1);
  assert.equal(entries[0].description, longDescription);
});

test("updateEntryEmbeds sends the full body instead of truncating at 350 characters", () => {
  const body = "Your progress shows in the lobby, and the outfit is yours to keep. ".repeat(10).trim();
  const embeds = updateEntryEmbeds(
    { date: "2026-12-12T00:00:00+09:00", title: "Snowball Forts", description: body },
    false,
  );
  assert.equal(embeds.length, 1);
  assert.equal(embeds[0].title, "New Update");
  assert.match(embeds[0].description, /Snowball Forts/);
  assert.ok(embeds[0].description.includes(body));
  assert.doesNotMatch(embeds[0].description, /…/);
  assert.match(embeds[0].description, /公開: 2026\/12\/12 00:00/);
});

test("updateEntryEmbeds splits very long bodies across embeds without losing text", () => {
  const lines = Array.from({ length: 300 }, (_, index) => "Line " + index + " of the update notes.");
  const body = lines.join("\n");
  const embeds = updateEntryEmbeds(
    { date: "2026-12-12T00:00:00+09:00", title: "Huge update", description: body },
    false,
  );
  assert.ok(embeds.length > 1);
  for (const [index, embed] of embeds.entries()) {
    assert.equal(embed.title, "New Update (" + (index + 1) + "/" + embeds.length + ")");
    assert.ok(embed.description.length <= 3800);
  }
  const joined = embeds.map(embed => embed.description).join("\n");
  for (const line of lines) assert.ok(joined.includes(line), line);
  assert.match(joined, /公開: 2026\/12\/12 00:00/);
});

test("ambiguous date exports are not guessed", () => {
  const now = Date.parse("2026-11-16T00:00:00Z");
  const main =
    'x.d(y,{e:()=>Tb});const Tb=new Date("2026-11-20T12:00:00Z")}' +
    'z.d(w,{e:()=>Ub});const Ub=new Date("2026-11-21T12:00:00Z")}';
  assert.equal(buildVarDateTable(main, now), null);
  const entries = parseUpdateLogs(
    '({date:Tb.e,title:"Ambiguous",description:"No guessed date"},{author:"A"})',
    main,
    now,
  );
  assert.equal(entries[0].date, "");
});


test("safeEndpoint removes query strings and redacts Discord webhook paths", () => {
  assert.equal(
    safeEndpoint("https://api.github.com/repos/owner/repo?token=secret"),
    "https://api.github.com/repos/owner/repo",
  );
  assert.equal(
    safeEndpoint("https://discord.com/api/webhooks/12345/secret-token?wait=true"),
    "https://discord.com/api/webhooks/[redacted]",
  );
});

test("getText uses bounded exponential retries for transient upstream errors", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const delays = [];
  let attempts = 0;
  globalThis.setTimeout = (callback, delay, ...args) => {
    delays.push(delay);
    queueMicrotask(() => callback(...args));
    return 0;
  };
  globalThis.fetch = async () => {
    attempts++;
    return attempts < 4
      ? new Response("temporary upstream failure", { status: 503 })
      : new Response("ok", { status: 200 });
  };
  try {
    assert.equal(await getText("https://raw.githubusercontent.com/owner/repo/main/state.json", {}, 1000), "ok");
    assert.equal(attempts, 4);
    assert.deepEqual(delays, [500, 1000, 2000]);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("getText honors numeric Retry-After values", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const delays = [];
  let attempts = 0;
  globalThis.setTimeout = (callback, delay, ...args) => {
    delays.push(delay);
    queueMicrotask(() => callback(...args));
    return 0;
  };
  globalThis.fetch = async () => {
    attempts++;
    return attempts === 1
      ? new Response("rate limited", { status: 503, headers: { "Retry-After": "2" } })
      : new Response("ok", { status: 200 });
  };
  try {
    assert.equal(await getText("https://raw.githubusercontent.com/owner/repo/main/state.json", {}, 1000), "ok");
    assert.deepEqual(delays, [2000]);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("readRepoJson falls back to the authenticated GitHub raw contents API", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  let rawAttempts = 0;
  let apiAttempts = 0;
  globalThis.setTimeout = (callback, _delay, ...args) => {
    queueMicrotask(() => callback(...args));
    return 0;
  };
  globalThis.fetch = async (input, options = {}) => {
    const url = String(input);
    if (url.startsWith("https://raw.githubusercontent.com/imu31465/Bloxd-Data/")) {
      rawAttempts++;
      return new Response("temporary upstream failure", { status: 503 });
    }
    if (url.startsWith("https://api.github.com/repos/imu31465/Bloxd-Data/contents/update-state.json?ref=main")) {
      apiAttempts++;
      assert.equal(options.headers.Authorization, "Bearer test-token");
      assert.equal(options.headers.Accept, "application/vnd.github.raw+json");
      return new Response(JSON.stringify({ lastRunAt: "2026-11-30T11:00:00Z" }), { status: 200 });
    }
    throw new Error("Unexpected URL: " + url);
  };
  try {
    const state = await readRepoJson("Bloxd-Data", "update-state.json", "test-token");
    assert.equal(state.lastRunAt, "2026-11-30T11:00:00Z");
    assert.equal(rawAttempts, 4);
    assert.equal(apiAttempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("getText retries network timeouts once", async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts++;
    if (attempts === 1) throw new Error("The operation was aborted due to timeout");
    return new Response("ok", { status: 200 });
  };
  try {
    assert.equal(await getText("https://raw.githubusercontent.com/owner/repo/main/state.json", {}, 1000), "ok");
    assert.equal(attempts, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("getText does not retry permanent HTTP 4xx responses", async () => {
  const originalFetch = globalThis.fetch;
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts++;
    return new Response("not found", { status: 404 });
  };
  try {
    await assert.rejects(
      () => getText("https://raw.githubusercontent.com/owner/repo/main/missing.json", {}, 1000),
      /HTTP 404/,
    );
    assert.equal(attempts, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("describeFailure captures task, HTTP status, and sanitized endpoint", () => {
  assert.deepEqual(
    describeFailure(
      new Error("HTTP 503 GET https://raw.githubusercontent.com/owner/repo/main/state.json?x=secret"),
      "Entries bundle monitor",
    ),
    {
      task: "Entries bundle monitor",
      message: "HTTP 503 GET https://raw.githubusercontent.com/owner/repo/main/state.json?x=secret",
      status: 503,
      endpoint: "https://raw.githubusercontent.com/owner/repo/main/state.json",
    },
  );
});


test("entriesDiffNotification reports only actual data changes", () => {
  assert.equal(entriesDiffNotification({
    lastRunAt: "2026-11-18T01:00:00.000Z",
    lastDiff: { firstRun: true, added: 10, removed: 0, idChanged: 0, entryFilesChanged: 0 },
  }), null);
  const unchanged = entriesDiffNotification({
    lastRunAt: "2026-11-18T01:00:00.000Z",
    lastDiff: {
      firstRun: false, prevCount: 10081, nextCount: 10081,
      added: 0, removed: 0, idChanged: 0, entryFilesChanged: 0,
    },
  });
  // No-change extractions send nothing; only changed items are reported.
  assert.equal(unchanged, null);
  const result = entriesDiffNotification({
    lastRunAt: "2026-11-18T01:00:00.000Z",
    lastDiff: {
      firstRun: false, prevCount: 10080, nextCount: 10081,
      added: 1, removed: 0, idChanged: 3, entryFilesChanged: 2,
    },
  });
  assert.equal(result.title, "エントリ・プロパティ更新");
  assert.match(result.description, /追加 1 · ID変更 3/);
  assert.doesNotMatch(result.description, /削除 0/);
  assert.match(result.description, /プロパティ変更 2ファイル/);
  assert.equal(result.signature, "2026-11-18T01:00:00.000Z");
  assert.equal(entriesDiffNotification({
    lastRunAt: "2026-11-18T01:00:00.000Z",
    lastDiff: { firstRun: false, added: 0, removed: 0 },
  }), null);
});

test("Discord payload disables all mention parsing", () => {
  const payload = buildDiscordPayload({ title: "New Update", description: "<@&123> @everyone" });
  assert.deepEqual(payload.allowed_mentions, { parse: [] });
  assert.equal(Object.hasOwn(payload, "content"), false);
});


test("GitHub Actions failure cursor is persisted only when its state changes", () => {
  const current = {
    initialized: true,
    baselineRunId: 100,
    pending: [101, 102],
  };
  assert.equal(workflowFailureStateChanged(current, {
    initialized: true,
    baselineRunId: 100,
    pending: [101, 102],
  }), false);
  assert.equal(workflowFailureStateChanged(current, {
    initialized: true,
    baselineRunId: 100,
    pending: [102, 101],
  }), false);
  assert.equal(workflowFailureStateChanged(current, {
    initialized: true,
    baselineRunId: 103,
    pending: [101, 102, 103],
  }), true);
  assert.equal(workflowFailureStateChanged(current, {
    initialized: true,
    baselineRunId: 102,
    pending: [101],
  }), true);
  assert.equal(workflowFailureStateChanged({
    initialized: false,
    baselineRunId: 0,
    pending: [],
  }, {
    initialized: true,
    baselineRunId: 100,
    pending: [],
  }), true);
});

test("dispatchIfNeeded POSTs repository_dispatch to imu31465/Bloxd-Data (rename regression)", async () => {
  const originalFetch = globalThis.fetch;
  const originalSetTimeout = globalThis.setTimeout;
  const posts = [];
  const gets = [];
  globalThis.setTimeout = (callback, _delay, ...args) => {
    queueMicrotask(() => callback(...args));
    return 0;
  };
  globalThis.fetch = async (input, options = {}) => {
    const url = String(input);
    const method = options.method || "GET";
    if (url === "https://api.github.com/repos/imu31465/Bloxd-Data/actions/runs?event=repository_dispatch&per_page=50") {
      gets.push(url);
      return new Response(JSON.stringify({ workflow_runs: [] }), { status: 200 });
    }
    if (url === "https://api.github.com/repos/imu31465/Bloxd-Data/dispatches" && method === "POST") {
      posts.push({ url, options });
      assert.equal(options.headers.Authorization, "Bearer test-token");
      assert.equal(options.headers.Accept, "application/vnd.github+json");
      assert.equal(options.headers["X-GitHub-Api-Version"], "2022-11-28");
      assert.equal(options.headers["User-Agent"], "bloxd-build-dispatcher/3.0");
      const body = JSON.parse(options.body);
      assert.equal(body.event_type, "bloxd-build-changed");
      assert.equal(body.client_payload.source, "cloudflare-cron");
      assert.equal(body.client_payload.reason, "bloxd.io old.js -> new.js");
      assert.ok(body.client_payload.detected_at);
      return new Response(null, { status: 204 });
    }
    if (url.startsWith("https://api.github.com/repos/imu31465/Bloxd-Entries-Data/")) {
      throw new Error("Old repository name must not be used anymore: " + url);
    }
    throw new Error("Unexpected URL: " + method + " " + url);
  };
  try {
    const dispatched = await dispatchIfNeeded("Bloxd-Data", "bloxd.io old.js -> new.js", "test-token");
    assert.equal(dispatched, true);
    assert.equal(posts.length, 1);
    assert.equal(gets.length, 1);
    assert.equal(posts[0].url, "https://api.github.com/repos/imu31465/Bloxd-Data/dispatches");
  } finally {
    globalThis.fetch = originalFetch;
    globalThis.setTimeout = originalSetTimeout;
  }
});

test("dispatchIfNeeded skips while any active run exists, even when a newer run was cancelled", async () => {
  const originalFetch = globalThis.fetch;
  let posts = 0;
  globalThis.fetch = async (input, options = {}) => {
    const url = String(input);
    if (url === "https://api.github.com/repos/imu31465/Bloxd-Data/actions/runs?event=repository_dispatch&per_page=50") {
      const now = Date.now();
      return new Response(JSON.stringify({ workflow_runs: [
        { status: "completed", conclusion: "cancelled", created_at: new Date(now - 2 * 60_000).toISOString() },
        { status: "in_progress", created_at: new Date(now - 42 * 60_000).toISOString() },
      ] }), { status: 200 });
    }
    if (url === "https://api.github.com/repos/imu31465/Bloxd-Data/dispatches") {
      posts++;
      return new Response(null, { status: 204 });
    }
    throw new Error("Unexpected URL: " + url);
  };
  try {
    const dispatched = await dispatchIfNeeded("Bloxd-Data", "bloxd.io old.js -> new.js", "test-token");
    assert.equal(dispatched, false);
    assert.equal(posts, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
