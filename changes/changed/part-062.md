# Changed — Bundle Modifications Report (Part 062 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `62 / 82` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (169 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1572` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1572)

```diff
-         for (; this.queue.length > 0 && Cs.length < 100 && this.queue[0].uploadToken === ss.uploadToken && ts + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && Lb.length < UL.h && this.queue[0].uploadToken === bb.uploadToken && Qb + this.queue[0].bytes <= 32768;) {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1578` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1608-L1609) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1578)

```diff
-           events: Cs
+           events: Lb,
+           journalled: !0
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1581-L1587` → after: `L1612-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1612-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1612-L1622) · [Before (L1581-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1581-L1587)

```diff
-       async send(ss) {
-         const Cs = await this.sendOnce(ss);
-         if ("refused" === Cs && this.refusedTokens.add(ss.uploadToken), "retryLater" !== Cs) return;
-         const ts = ss.events.filter((ss => ++ss.attempts < 3));
-         ts.length < ss.events.length && console.error(`Session replay timeline: dropped ${ss.events.length-ts.length} events after 3 attempts.`), this.retries.push(...ts), this.trimToCap()
-       }
-       async sendOnce(ss) {
+       async send(bb, Lb) {
+         const Qb = await this.sendOnce(bb, Lb ? Lb => {
+           Lb ? (this.settle(bb, bb.events), bb.journalled = !1) : this.rejournal(bb, bb.events)
+         } : void 0);
+         if ("refused" === Qb && this.refusedTokens.add(bb.uploadToken), "retryLater" !== Qb) return void this.settle(bb, bb.events);
+         const Yb = [],
+           Vb = [];
+         for (const Hb of bb.events)(++Hb.attempts < 3 ? Yb : Vb).push(Hb);
+         Vb.length > 0 && (this.settle(bb, Vb), console.error(`Session replay timeline: dropped ${Vb.length} events after 3 attempts.`)), this.rejournal(bb, Yb), this.retries.push(...Yb), this.trimToCap()
+       }
+       async sendOnce(bb, Lb) {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1594` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1594)

```diff
-         let ks, os = null;
+         let Vb, Hb;
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1631) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-           ks = await this.post(this.url, ts, (0, mC.h)(ts)), ks.ok && (os = await ks.json())
+           Vb = await this.post(this.url, Yb, (0, vL.k)(Yb), Lb), Hb = await (0, RL.f)(Vb)
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1600` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1635) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1600)

```diff
-         return null === os ? 408 === ks.status || 429 === ks.status || ks.status >= 500 ? "retryLater" : (console.error(`Session replay timeline upload failed with ${ks.status}; dropped ${ss.events.length} events.`), "dropped") : "rejected" in os ? os.retryable ? "retryLater" : ( … [truncated]
+         return "dropped" === Hb.outcome ? console.error(`Session replay timeline upload failed with ${Vb.status}; dropped ${bb.events.length} events.`) : "refused" === Hb.outcome && console.warn(`Session replay timeline refused: ${Hb.reason}; dropping this recording's events.`),  … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1603-L1605` → after: `L1638-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1638-L1640) · [Before (L1603-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1603-L1605)

```diff
-     var kt = ts(43043),
-       ot = ts(6178),
-       Et = ts(1544);
+     var VQ = Qb(43589),
+       HQ = Qb(6322),
+       SQ = Qb(1594);
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1617` → after: `L1652-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1652-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1652-L1654) · [Before (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1617)

```diff
-           } : {}), this.timeline.start(),
+           } : {
+             journal: bb.timelineJournal
+           }), this.timeline.start(),
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-                 supportedCompression: [os.d.GZipJS],
+                 supportedCompression: [Vb.c.GZipJS],
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1674) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           }(ss.posthog.projectApiKey), os.h.init(ss.posthog.projectApiKey, Us({
+           }(bb.posthog.projectApiKey), Vb.f.init(bb.posthog.projectApiKey, hb({
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1643-L1644` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680-L1681) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1643-L1644)

```diff
-             showsChat: (0, ks.D)(ts),
-             allowAutomatedBrowsers: (0, ot.c)((0, ot.i)(), !1),
+             showsChat: (0, Yb.u)(Qb),
+             allowAutomatedBrowsers: (0, HQ.b)((0, HQ.h)(), !1),
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1653` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1653)

```diff
-           })), Os && os.h.startSessionRecording({
+           })), rb && Vb.f.startSessionRecording({
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1655-L1656` → after: `L1692-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1692-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1692-L1693) · [Before (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1655-L1656)

```diff
-           }), this.expectedSessionId = ts.recordingId, os.h.onSessionId((ss => {
-             ss !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ss} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = Qb.recordingId, Vb.f.onSessionId((bb => {
+             bb !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${bb} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1671` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1708) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1671)

```diff
-             os.h.register(ks), null !== ss.videoStatus && os.h.register({
+             Vb.f.register(Yb), null !== bb.videoStatus && Vb.f.register({
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1673` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1673)

```diff
-             }), os.h.setPersonProperties(ks, {
+             }), Vb.f.setPersonProperties(Yb, {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1681-L1682` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1718-L1719) · [Before (L1681-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1681-L1682)

```diff
-                 os.h.register({
-                   replay_visit_key: (0, ds.f)(ss)
+                 Vb.f.register({
+                   replay_visit_key: (0, Ub.d)(bb)
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1687` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1724) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1687)

```diff
-           }(ts.anonymised), this.fpsMonitor = new Es.d({
+           }(Qb.anonymised), this.fpsMonitor = new Hb.b({
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1691` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1728) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1691)

```diff
-               }), pC.j.vx("sessionReplayLowFps", {
+               }), fL.i.YF("sessionReplayLowFps", {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1737) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-               }), pC.j.vx("sessionReplayLowFps", {
+               }), fL.i.YF("sessionReplayLowFps", {
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1742) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705)

```diff
-             dashboardHost: null !== (Cs = ss.posthog.dashboardHost) && void 0 !== Cs ? Cs : ss.posthog.apiHost,
+             dashboardHost: null !== (Lb = bb.posthog.dashboardHost) && void 0 !== Lb ? Lb : bb.posthog.apiHost,
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1707` → after: `L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1744) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1707)

```diff
-             getSessionId: () => os.h.get_session_id(),
+             getSessionId: () => Vb.f.get_session_id(),
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1716` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1716)

```diff
-         os.h.capture(ss, Cs)
+         Vb.f.capture(bb, Lb)
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1719` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1756) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1719)

```diff
-         os.h.capture(ss, Cs, {
+         Vb.f.capture(bb, Lb, {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1725` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1762) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1725)

```diff
-         os.h.capture(ss, Cs, {
+         Vb.f.capture(bb, Lb, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1746` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1783) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1746)

```diff
-         os.h.register({
+         Vb.f.register({
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1758` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1795) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1758)

```diff
-         this.heldMarkers.add(ks.q.videoPaused, {
+         this.heldMarkers.add(Yb.l.videoPaused, {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1764` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1801) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1764)

```diff
-         os.h.stopSessionRecording(), os.h.register({
+         Vb.f.stopSessionRecording(), Vb.f.register({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1769` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1806) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1769)

```diff
-         this.stopDomRecording(), os.h.set_config({
+         this.stopDomRecording(), Vb.f.set_config({
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1815) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         return !(null === (ss = os.h.sessionRecording) || void 0 === ss || !ss.started) && (ys().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (bb = Vb.f.sessionRecording) || void 0 === bb || !bb.started) && (tb().rrweb.record.takeFullSnapshot(), !0)
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1797-L1798` → after: `L1834-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1834-L1835) · [Before (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1797-L1798)

```diff
-         this.clockMarked = this.addReplayMarker(ks.q.clock, {
-           epochMs: (0, kt.d)(),
+         this.clockMarked = this.addReplayMarker(Yb.l.clock, {
+           epochMs: (0, VQ.b)(),
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1808` → after: `L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1845) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1808)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || os.h.sessionRecordingStarted()) && null !== (Cs = null === (ts = os.h.sessionRecording) || void 0 === ts ? void 0 : ts.tryAddCustomEvent(ss, ks)) && void 0 !== Cs && Cs
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Vb.f.sessionRecordingStarted()) && null !== (Lb = null === (Qb = Vb.f.sessionRecording) || void 0 === Qb ? void 0 : Qb.tryAddCustomEvent(bb, Yb)) && void 0 !== Lb && Lb
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1848) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Cs), os.h.register(Cs), this.firstGameJoined || (this.firstGameJoined = !0, os.h.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Lb), Vb.f.register(Lb), this.firstGameJoined || (this.firstGameJoined = !0, Vb.f.setPersonProperties(void 0, {
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1828` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1865) · [Before (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1828)

```diff
-         os.h.register(ss), Cs && os.h.setPersonProperties(ss)
+         Vb.f.register(bb), Lb && Vb.f.setPersonProperties(bb)
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1847-L1848` → after: `L1884-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1884-L1885) · [Before (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1847-L1848)

```diff
-         Cs !== this.lastTagsJson && (this.lastTagsJson = Cs, os.h.register(ss), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, os.h.setPersonProperties(this.tags.toProperties())
+         Lb !== this.lastTagsJson && (this.lastTagsJson = Lb, Vb.f.register(bb), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, Vb.f.setPersonProperties(this.tags.toProperties())
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1852` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1889) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1852)

```diff
-         for (const ss of this.gameContextKeys) os.h.unregister(ss);
+         for (const bb of this.gameContextKeys) Vb.f.unregister(bb);
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1857` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1894) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1857)

```diff
-   43043: (ss, Cs, ts) => {
+   43589: (bb, Lb, Qb) => {
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1859` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1896) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1859)

```diff
-       d: () => Es
+       b: () => Hb
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1870` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1907) · [Before (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1870)

```diff
-   43068: (ss, Cs, ts) => {
+   43608: (bb, Lb, Qb) => {
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1874` → after: `L1910-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1910-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1910-L1911) · [Before (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1874)

```diff
-       h: () => Es
+       i: () => Sb,
+       k: () => Hb
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1876` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1913) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1876)

```diff
-     var ks = ts(2004);
+     var Yb = Qb(2067);
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1886` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1923) · [Before (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1886)

```diff
-       async fetch(ss, Cs, ts, os) {
+       async fetch(bb, Lb, Qb, Vb, Hb) {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1888` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1925) · [Before (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1888)

```diff
-         this.inFlightBytes += ts, this.countLabel(os, 1);
+         this.inFlightBytes += Qb, this.countLabel(Vb, 1), null === Hb || void 0 === Hb || Hb(!0);
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1900-L1901` → after: `L1937-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1938) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1900-L1901)

```diff
-           if (Es(), null !== (Os = Cs.signal) && void 0 !== Os && Os.aborted || (0, ks.e)()) throw zs;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", zs), await fetch(ss, Cs)
+           if (Sb(), null !== (fb = Lb.signal) && void 0 !== fb && fb.aborted || (0, Yb.d)()) throw mb;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", mb), null === Hb || void 0 === Hb || Hb(!1), await fetch(bb, Lb)
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1907` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1944) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1907)

```diff
-         return (null !== (Cs = this.inFlightLabels.get(ss)) && void 0 !== Cs ? Cs : 0) > 0
+         return (null !== (Lb = this.inFlightLabels.get(bb)) && void 0 !== Lb ? Lb : 0) > 0
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1920` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1957) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1920)

```diff
-         void 0 !== ss && this.inFlightLabels.set(ss, (null !== (ts = this.inFlightLabels.get(ss)) && void 0 !== ts ? ts : 0) + Cs)
+         void 0 !== bb && this.inFlightLabels.set(bb, (null !== (Qb = this.inFlightLabels.get(bb)) && void 0 !== Qb ? Qb : 0) + Lb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (168 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   43134: () => {
+   43679: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == ss(ts) ? ts : ts + ""
+           return "symbol" == bb(Qb) ? Qb : Qb + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${Hs.source}`, "i"), new RegExp(Hs.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Tb.source}`, "i"), new RegExp(Tb.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const ks = `${ss}.${String(ts)}`;
+         const Yb = `${bb}.${String(Qb)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof ss ? null !== (Cs = ss.__rrweb_layer__) && void 0 !== Cs ? Cs : ss.__posthog_layer__ : void 0
+               return "function" == typeof bb ? null !== (Lb = bb.__rrweb_layer__) && void 0 !== Lb ? Lb : bb.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             us = (null == ss ? void 0 : ss.toString().includes("[native code]")) ? ss : null
+             xb = (null == bb ? void 0 : bb.toString().includes("[native code]")) ? bb : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L250)

```diff
-       function as() {
+       function Kb() {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, is = [], rs = 0, Ws = (Cs = ss) && Cs > 0 ? Cs : null, Ls = as(), gs = Fs)
+         }, qb = [], ub = 0, Cb = (Lb = bb) && Lb > 0 ? Lb : null, Ob = Kb(), Bb = pb)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (Rs -= 1) > 0 ? Us : (Us.durationMs = as() - Ls, Us.deferredStylesheetCount = rs, Is.deferredCount += rs, Ws = null, Ks(Us.durationMs, gs) ? Us : ys = Us)
+         } : (Eb -= 1) > 0 ? hb : (hb.durationMs = Kb() - Ob, hb.deferredStylesheetCount = ub, Wb.deferredCount += ub, Cb = null, Ib(hb.durationMs, Bb) ? hb : tb = hb)
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == EC(Cs) ? Cs : Cs + ""
+           return "symbol" == YL(Lb) ? Lb : Lb + ""
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const ts = ["@import", `url(${JSON.stringify(ss.href)})`];
-         return "" === ss.layerName ? ts.push("layer") : ss.layerName && ts.push(`layer(${ss.layerName})`), ss.supportsText && ts.push(`supports(${ss.supportsText})`), ss.media.length && ts.push(ss.media.mediaText), ts.join(" ") + ";"
+         const Qb = ["@import", `url(${JSON.stringify(bb.href)})`];
+         return "" === bb.layerName ? Qb.push("layer") : bb.layerName && Qb.push(`layer(${bb.layerName})`), bb.supportsText && Qb.push(`supports(${bb.supportsText})`), bb.media.length && Qb.push(bb.media.mediaText), Qb.join(" ") + ";"
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L446)

```diff
-           ts = Cs ? as() : 0;
+           Qb = Lb ? Kb() : 0;
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L457)

```diff
-           DC -= 1, Cs && sC(as() - ts)
+           AL -= 1, Lb && Rb(Kb() - Qb)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return ss && null !== (Cs = null === (ts = this.getMeta(ss)) || void 0 === ts ? void 0 : ts.id) && void 0 !== Cs ? Cs : -1
+           return bb && null !== (Lb = null === (Qb = this.getMeta(bb)) || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : -1
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L501)

```diff
-         RPs(ss) {
+         RSb(bb) {
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const ts = this.RPs(ss);
+           const Qb = this.RSb(bb);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return ks ? os ? Ps && nC.has(uC(ts)) ? ks : "*".repeat(ks.length) : Es ? Es(ts, ks, Cs) : ks : ks
+         return Yb ? Vb ? Sb && sL.has(NL(Qb)) ? Yb : "*".repeat(Yb.length) : Hb ? Hb(Qb, Yb, Lb) : Yb : Yb
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (aC.test(Os) || FC.test(Os)) return `url(${zs}${Os}${zs})`;
-           if (BC.test(Os)) return `url(${zs}${Os}${zs})`;
-           if ("/" === Os[0]) return `url(${zs}${function(ss){let Cs="";return Cs=ss.indexOf("//")>-1?ss.split("/").slice(0,3).join("/"):ss.split("/")[0],Cs=Cs.split("?")[0],Cs}(Cs)+Os}${zs})`;
+           if (JL.test(rb) || eL.test(rb)) return `url(${fb}${rb}${fb})`;
+           if (KL.test(rb)) return `url(${fb}${rb}${fb})`;
+           if ("/" === rb[0]) return `url(${fb}${function(bb){let Lb="";return Lb=bb.indexOf("//")>-1?bb.split("/").slice(0,3).join("/"):bb.split("/")[0],Lb=Lb.split("?")[0],Lb}(Lb)+rb}${fb})`;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${zs}${hs.join("/")}${zs})`
+           return `url(${fb}${mb.join("/")}${fb})`
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const Ps = os.toDataURL(ts || "image/webp", null != ks ? ks : .4),
-                     Os = Cs.length > Ps.length ? Ps : Cs;
+                   const Sb = Vb.toDataURL(Qb || "image/webp", null != Yb ? Yb : .4),
+                     rb = Lb.length > Sb.length ? Sb : Lb;
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(ss, ks) : "style" === ts ? bC(ks, QC(ss)) : "object" === Cs && "data" === ts ? ZC(ss, ks) : ks : ZC(ss, ks)
+         }(bb, Yb) : "style" === Qb ? pL(Yb, uL(bb)) : "object" === Lb && "data" === Qb ? qL(bb, Yb) : Yb : qL(bb, Yb)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (os.closest(`.${Cs}`)) return !0
+               if (Vb.closest(`.${Lb}`)) return !0
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L795)

```diff
-           keepIframeSrcFn: as = () => !1,
+           keepIframeSrcFn: Kb = () => !1,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Bs >= bs) return kt = !0, tt || (tt = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${bs}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (Mb >= ob) return LQ = !0, bQ || (bQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ob}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${ks}! Error: ${ss}`)
+                         console.warn(`Cannot inline img src=${Yb}! Error: ${bb}`)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L978)

```diff
-                   var Vs, as, Fs;
+                   var Jb, Kb, pb;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${Cs}px`,
-                     rr_height: `${ks}px`,
-                     rr_left: `${Math.floor(os+((null===(as=ts.defaultView)||void 0===as?void 0:as.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(Es+((null===(Fs=ts.defaultView)||void 0===Fs?void 0:Fs.scrollY)||0))}px`
+                     rr_width: `${Lb}px`,
+                     rr_height: `${Yb}px`,
+                     rr_left: `${Math.floor(Vb+((null===(Kb=Qb.defaultView)||void 0===Kb?void 0:Kb.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(Hb+((null===(pb=Qb.defaultView)||void 0===pb?void 0:pb.scrollY)||0))}px`
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Cs}`, ss)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Lb}`, bb)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1097)

```diff
-           keepIframeSrcFn: as,
+           keepIframeSrcFn: Kb,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (Cs = null == ks ? void 0 : ks[1]) && void 0 !== Cs ? Cs : null
+                 return null !== (Lb = null == Yb ? void 0 : Yb[1]) && void 0 !== Lb ? Lb : null
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1168` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1168) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1168)

```diff
-             keepIframeSrcFn: as,
+             keepIframeSrcFn: Kb,
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1255` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1255) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1255)

```diff
-                 keepIframeSrcFn: as,
+                 keepIframeSrcFn: Kb,
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1307)

```diff
-                         keepIframeSrcFn: as,
+                         keepIframeSrcFn: Kb,
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           RPs: () => (console.warn(xt), null),
+           RSb: () => (console.warn(mQ), null),
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return ss ? ss.nodeType === ss.ELEMENT_NODE ? ss : Gs.parentElement(ss) : null
+         return bb ? bb.nodeType === bb.ELEMENT_NODE ? bb : eb.parentElement(bb) : null
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (Cs = this.styleIDMap.get(ss)) && void 0 !== Cs ? Cs : -1
+           return null !== (Lb = this.styleIDMap.get(bb)) && void 0 !== Lb ? Lb : -1
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof ts ? ts : function(ss) {
+         return "boolean" == typeof Qb ? Qb : function(bb) {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         Rt = (ss, Cs) => `${ss}@${Cs}`,
+         oQ = (bb, Lb) => `${bb}@${Lb}`,
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1638` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1638) · [Before (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1638)

```diff
-               const ss = as(),
+               const bb = Kb(),
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 ts = as() - ss, ks = Cs, Rs > 0 || Ks(ts, null != ks ? ks : Fs) || ts > Qs.slowestBatchMs && (Qs.slowestBatchMs = ts)
+                 Qb = Kb() - bb, Yb = Lb, Eb > 0 || Ib(Qb, null != Yb ? Yb : pb) || Qb > yb.slowestBatchMs && (yb.slowestBatchMs = Qb)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     Ps = null !== (Cs = ss.attributeNamespace) && void 0 !== Cs ? Cs : null;
+                     Sb = null !== (Lb = bb.attributeNamespace) && void 0 !== Lb ? Lb : null;
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === ts) return `xlink:${Cs}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === ts) return `xml:${Cs}`;
-                       if ("http://www.w3.org/2000/xmlns/" === ts) return "xmlns" === Cs ? Cs : `xmlns:${Cs}`;
+                       if ("http://www.w3.org/1999/xlink" === Qb) return `xlink:${Lb}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === Qb) return `xml:${Lb}`;
+                       if ("http://www.w3.org/2000/xmlns/" === Qb) return "xmlns" === Lb ? Lb : `xmlns:${Lb}`;
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return os ? `${os}:${Cs}` : Cs
+                       return Vb ? `${Vb}:${Lb}` : Lb
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         ks !== Cs.style.getPropertyValue(ss) || os !== Cs.style.getPropertyPriority(ss) ? hs.styleDiff[ss] = "" === os ? ks : [ks, os] : hs._unchangedStyles[ss] = [ks, os]
+                         Yb !== Lb.style.getPropertyValue(bb) || Vb !== Lb.style.getPropertyPriority(bb) ? mb.styleDiff[bb] = "" === Vb ? Yb : [Yb, Vb] : mb._unchangedStyles[bb] = [Yb, Vb]
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const xs = `${hs},${ps}`;
+             const Fb = `${mb},${Ab}`;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         Ps = ts.getId("#document" === Cs.nodeName ? Cs : Gs.host(Cs));
+         Sb = Qb.getId("#document" === Lb.nodeName ? Lb : eb.host(Lb));
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Ts && Ms && Hs && ts.querySelectorAll(`input[type="radio"][name="${Ms}"]`).forEach((ss => {
+                 "radio" === kb && ib && Tb && Qb.querySelectorAll(`input[type="radio"][name="${ib}"]`).forEach((bb => {
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return Es.CSSStyleSheet.prototype.insertRule.apply(this, [`${ss} { ${Cs} }`, ts])
+                 return Hb.CSSStyleSheet.prototype.insertRule.apply(this, [`${bb} { ${Lb} }`, Qb])
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof Cs ? Cs : JSON.stringify(Array.from(new Uint8Array(Cs)))
+                   fontSource: "string" == typeof Lb ? Lb : JSON.stringify(Array.from(new Uint8Array(Lb)))
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 LT: Os
+                 mk: rb
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${Cs}`)
+                   console.warn(`Custom element callback failed for ${Lb}`)
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const Cs of ss.plugins) xs(`plugin:${Cs.name}`, (() => Cs.observer(Cs.callback, ts, Cs.options)))
+           for (const Lb of bb.plugins) Fb(`plugin:${Lb.name}`, (() => Lb.observer(Lb.callback, Qb, Lb.options)))
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof Cs || 0 > Cs ? Cs : null !== (ks = (ts || this.getLocalIdToRemoteIdMap(ss)).get(Cs)) && void 0 !== ks ? ks : -1
+             return "number" != typeof Lb || 0 > Lb ? Lb : null !== (Yb = (Qb || this.getLocalIdToRemoteIdMap(bb)).get(Lb)) && void 0 !== Yb ? Yb : -1
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (Cs = null !== (ts = null === (ks = this.attachedIframes.get(ss)) || void 0 === ks ? void 0 : ks.element) && void 0 !== ts ? ts : this.iframeElementsById.get(ss)) && void 0 !== Cs ? Cs : null
+             return null !== (Lb = null !== (Qb = null === (Yb = this.attachedIframes.get(bb)) || void 0 === Yb ? void 0 : Yb.element) && void 0 !== Qb ? Qb : this.iframeElementsById.get(bb)) && void 0 !== Lb ? Lb : null
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return Cs.data.LT.forEach((Cs => {
+                     return Lb.data.mk.forEach((Lb => {
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               ts = (null == Cs ? void 0 : Cs.element) || this.iframeElementsById.get(ss) || this.mirror.RPs(ss);
+               Qb = (null == Lb ? void 0 : Lb.element) || this.iframeElementsById.get(bb) || this.mirror.RSb(bb);
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const Es = null !== (ts = null === (os = Gs.host(ss)) || void 0 === os ? void 0 : os.ownerDocument) && void 0 !== ts ? ts : Cs,
+             const Hb = null !== (Qb = null === (Vb = eb.host(bb)) || void 0 === Vb ? void 0 : Vb.ownerDocument) && void 0 !== Qb ? Qb : Lb,
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return Cs && "object" == typeof Cs ? Cs : null
+                     return Lb && "object" == typeof Lb ? Lb : null
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof Es.usage ? Es.usage | Os : Os
+                     usage: "number" == typeof Hb.usage ? Hb.usage | rb : rb
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${ss}`, ...ts)
+         console.warn(`[replay] canvas capture: ${bb}`, ...Qb)
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return Vk(`disabled because the encode worker did not start. ${lk}`, ss), void zs()
+               return xY(`disabled because the encode worker did not start. ${sY}`, bb), void fb()
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               Ds = !0, Vk(`stopped because the encode worker failed. ${lk}`, ss), cancelAnimationFrame(Ts), null === (Cs = ps.terminate) || void 0 === Cs || Cs.call(ps), this.resetFrameDedup = null
+               wb = !0, xY(`stopped because the encode worker failed. ${sY}`, bb), cancelAnimationFrame(kb), null === (Lb = Ab.terminate) || void 0 === Lb || Lb.call(Ab), this.resetFrameDedup = null
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (Cs.media && "string" == typeof Cs.media.mediaText) return `@media ${Cs.media.mediaText} {`;
+                           if (Lb.media && "string" == typeof Lb.media.mediaText) return `@media ${Lb.media.mediaText} {`;
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${ss.selectorText} {${ts?" "+ts:""}`
+                             return `${bb.selectorText} {${Qb?" "+Qb:""}`
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in Cs) return "string" != typeof Cs.containerQuery || Cs.containerName && !wC.test(Cs.containerName) ? null : `@container ${Cs.containerName?`${Cs.containerName} `:""}${Cs.containerQuery} {`;
+                           if ("containerName" in Lb) return "string" != typeof Lb.containerQuery || Lb.containerName && !kL.test(Lb.containerName) ? null : `@container ${Lb.containerName?`${Lb.containerName} `:""}${Lb.containerQuery} {`;
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === ks || "Object" === ks || "CSSSupportsRule" === ks ? `@supports ${Cs.conditionText} {` : null
+                             return "" === Yb || "Object" === Yb || "CSSSupportsRule" === Yb ? `@supports ${Lb.conditionText} {` : null
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof Cs.name ? "keyText" in Cs.cssRules[0] ? wC.test(Cs.name) ? `@keyframes ${Cs.name} {` : null : "" === Cs.name ? "@layer {" : XC.test(Cs.name) ? `@layer ${Cs.name} {` : null : null
+                           return "string" == typeof Lb.name ? "keyText" in Lb.cssRules[0] ? kL.test(Lb.name) ? `@keyframes ${Lb.name} {` : null : "" === Lb.name ? "@layer {" : iL.test(Lb.name) ? `@layer ${Lb.name} {` : null : null
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3912-L3913` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3912-L3913) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3912-L3913)

```diff
-                     const os = as();
-                     let Ps = ss > 0 ? ss : 1;
+                     const Vb = Kb();
+                     let Sb = bb > 0 ? bb : 1;
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3938)

```diff
-                       sC(as() - os)
+                       Rb(Kb() - Vb)
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => ts ? ks : null,
+                   text: () => Qb ? Yb : null,
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3966` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3966) · [Before (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3966)

```diff
-                 const zs = as(),
+                 const fb = Kb(),
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   ps && this.pendingDeferredSheets.delete(Ps), Ks(xs = as() - zs, null != (Ds = hs) ? Ds : Fs) || (Is.totalMs += xs, xs > Is.slowestSliceMs && (Is.slowestSliceMs = xs))
+                   Ab && this.pendingDeferredSheets.delete(Sb), Ib(Fb = Kb() - fb, null != (wb = mb) ? wb : pb) || (Wb.totalMs += Fb, Fb > Wb.slowestSliceMs && (Wb.slowestSliceMs = Fb))
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4034` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4034) · [Before (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4034)

```diff
-                 const ts = as();
+                 const Qb = Kb();
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4050` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4050) · [Before (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4050)

```diff
-                   sC(as() - ts)
+                   Rb(Kb() - Qb)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4134` → after: `L4134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4134) · [Before (L4134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4134)

```diff
-           sampling: as = {},
+           sampling: Kb = {},
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4169` → after: `L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4169) · [Before (L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4169)

```diff
-         void 0 !== Ks && void 0 === as.mousemove && (as.mousemove = Ks), Lk.reset();
+         void 0 !== Ib && void 0 === Kb.mousemove && (Kb.mousemove = Ib), oY.reset();
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== Xs ? Xs : {
+           } : void 0 !== lb ? lb : {
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const ss = Lk.RPs(ks.node.id);
+                   const bb = oY.RSb(Yb.node.id);
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4291` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4291) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4291)

```diff
-           sampling: as.canvas,
+           sampling: Kb.canvas,
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4314` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4314) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4314)

```diff
-             sampling: as,
+             sampling: Kb,
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4370` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4370) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4370)

```diff
-                   } = Cs || {}, as = !0 === xs ? {
+                   } = Lb || {}, Kb = !0 === Fb ? {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4401` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4401) · [Before (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4401)

```diff
-                       maskInputOptions: as,
+                       maskInputOptions: Kb,
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const ts = Lk.RPs(Cs);
+               const Qb = oY.RSb(Lb);
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4648` → after: `L4648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4648) · [Before (L4648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4648)

```diff
-               sampling: as,
+               sampling: Kb,
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 Es = null !== (ss = null !== (Cs = null !== (ts = null !== (ks = os.fullscreenElement) && void 0 !== ks ? ks : os.webkitFullscreenElement) && void 0 !== ts ? ts : os.mozFullScreenElement) && void 0 !== Cs ? Cs : os.msFullscreenElement) && void 0 !== ss ? ss : null … [truncated]
+                 Hb = null !== (bb = null !== (Lb = null !== (Qb = null !== (Yb = Vb.fullscreenElement) && void 0 !== Yb ? Yb : Vb.webkitFullscreenElement) && void 0 !== Qb ? Qb : Vb.mozFullScreenElement) && void 0 !== Lb ? Lb : Vb.msFullscreenElement) && void 0 !== bb ? bb : null … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${Wk.source}`, "i"), new RegExp(Wk.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${OY.source}`, "i"), new RegExp(OY.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == rk(Cs) ? Cs : Cs + ""
+           return "symbol" == hY(Lb) ? Lb : Lb + ""
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${ss}:${Cs})` : `${this.fileName}:${ss}:${Cs}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${bb}:${Lb})` : `${this.fileName}:${bb}:${Lb}`
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!Cs) throw new Error(`Cannot parse given url: ${ss}`);
+             if (!Lb) throw new Error(`Cannot parse given url: ${bb}`);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           os.length > 1 && (ts += `:eq(${os.indexOf(ss)})`), Cs = ts + (Cs ? ">" + Cs : ""), ss = ks
+           Vb.length > 1 && (Qb += `:eq(${Vb.indexOf(bb)})`), Lb = Qb + (Lb ? ">" + Lb : ""), bb = Yb
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return ts.stringLengthLimit && Cs.length > ts.stringLengthLimit && (Cs = `${Cs.slice(0,ts.stringLengthLimit)}...`), Cs
+             return Qb.stringLengthLimit && Lb.length > Qb.stringLengthLimit && (Lb = `${Lb.slice(0,Qb.stringLengthLimit)}...`), Lb
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             Cs.reason instanceof Error ? (ts = Cs.reason, os = [so(`Uncaught (in promise) ${ts.name}: ${ts.message}`, ks.stringifyOptions)]) : (ts = new Error, os = [so("Uncaught (in promise)", ks.stringifyOptions), so(Cs.reason, ks.stringifyOptions)]), ss({
+             Lb.reason instanceof Error ? (Qb = Lb.reason, Vb = [nY(`Uncaught (in promise) ${Qb.name}: ${Qb.message}`, Yb.stringifyOptions)]) : (Qb = new Error, Vb = [nY("Uncaught (in promise)", Yb.stringifyOptions), nY(Lb.reason, Yb.stringifyOptions)]), bb({
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof ss ? null !== (Cs = ss.__rrweb_layer__) && void 0 !== Cs ? Cs : ss.__posthog_layer__ : void 0
+                   return "function" == typeof bb ? null !== (Lb = bb.__rrweb_layer__) && void 0 !== Lb ? Lb : bb.__posthog_layer__ : void 0
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const zo = null != ko ? ko : {},
+       const VV = null != dY ? dY : {},
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return Cs > ts && (ks.warn("min cannot be greater than max."), Cs = ts), Xo(ss) ? ss > ts ? (ks.warn(" cannot be  greater than max: " + ts + ". Using max value instead."), ts) : Cs > ss ? (ks.warn(" cannot be less than min: " + Cs + ". Using min value instead."), Cs) : ss … [truncated]
+         return Lb > Qb && (Yb.warn("min cannot be greater than max."), Lb = Qb), TV(bb) ? bb > Qb ? (Yb.warn(" cannot be  greater than max: " + Qb + ". Using max value instead."), Qb) : Lb > bb ? (Yb.warn(" cannot be less than min: " + Lb + ". Using min value instead."), Lb) : bb … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(Vo, `Native gzip produced invalid output: ${ss}`)
+           }(sV, `Native gzip produced invalid output: ${bb}`)
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               ts.error(`You must initialize PostHog before calling ${ss}`)
+               Qb.error(`You must initialize PostHog before calling ${bb}`)
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (Cs, ts) => Ro(`${ss} ${Cs}`, ts)
+             createLogger: (Lb, Qb) => pV(`${bb} ${Lb}`, Qb)
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != ks ? ks : {};
+         } = null != Yb ? Yb : {};
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (qo(ss)) return null !== (Cs = ss.__posthog_layer__) && void 0 !== Cs ? Cs : ss.__rrweb_layer__
+           if (mV(bb)) return null !== (Lb = bb.__posthog_layer__) && void 0 !== Lb ? Lb : bb.__rrweb_layer__
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return To(ss) && ss ? ss : Cs
+             return wV(bb) && bb ? bb : Lb
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(kE, null !== (Cs = ss.payloadSizeLimitBytes) && void 0 !== Cs ? Cs : kE)
+         return Math.min(vV, null !== (Lb = bb.payloadSizeLimitBytes) && void 0 !== Lb ? Lb : vV)
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return To(os) && (os = parseInt(os)), os > ts ? `[SessionRecording] ${ks} body too large to record (${os} bytes)` : ss
+         return wV(Vb) && (Vb = parseInt(Vb)), Vb > Qb ? `[SessionRecording] ${Yb} body too large to record (${Vb} bytes)` : bb
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return Ao(Ps) ? Ps : Es(Ps)
+         return kV(Sb) ? Sb : Hb(Sb)
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${bE}: ${ss}`
+         return `${gH}: ${bb}`
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${ss} bytes)`
+         return `[SessionReplay] Body too large to record (> ${bb} bytes)`
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (Es && Ps) return `Content-Type ${Es} is not supported`;
+             if (Hb && Sb) return `Content-Type ${Hb} is not supported`;
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === Cs ? MP : (null == ss ? void 0 : ss.get_property(ts ? ks + ts : os)) === Es ? HP : TP
+         return 0 === Lb ? FS : (null == bb ? void 0 : bb.get_property(Qb ? Yb + Qb : Vb)) === Hb ? mS : AS
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === Cs.matching && (null !== (ks = null == ts ? void 0 : ts.get(Cs.url)) && void 0 !== ks ? ks : new RegExp(Cs.url)).test(ss)
+           return "regex" === Lb.matching && (null !== (Yb = null == Qb ? void 0 : Qb.get(Lb.url)) && void 0 !== Yb ? Yb : new RegExp(Lb.url)).test(bb)
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return ss.includes("trigger_activated") ? HP : ss.includes("trigger_pending") ? TP : MP
+         return bb.includes("trigger_activated") ? mS : bb.includes("trigger_pending") ? AS : FS
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   Es = Ao(Cs) ? !0 === Cs : ts ? Cs === ts : !!Cs
+                   Hb = kV(Lb) ? !0 === Lb : Qb ? Lb === Qb : !!Lb
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return Cs ? pP : "trigger_activated" === ts ? xP : "trigger_pending" === ts ? DP : !1 === ss.isSampled ? hP : xP
+         return Lb ? VS : "trigger_activated" === Qb ? HS : "trigger_pending" === Qb ? SS : !1 === bb.isSampled ? YS : HS
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return ts && "trigger_pending" === Cs ? DP : ts && "trigger_disabled" === Cs || ks && !ss.isSampled ? hP : !0 === ss.isSampled ? pP : xP
+         return Qb && "trigger_pending" === Lb ? SS : Qb && "trigger_disabled" === Lb || Yb && !bb.isSampled ? YS : !0 === bb.isSampled ? VS : HS
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var ks = new(ss instanceof UP ? UP : ss instanceof yP ? yP : gP)(ts - Cs);
+           var Yb = new(bb instanceof oS ? oS : bb instanceof jS ? jS : MS)(Qb - Lb);
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6629` → after: `L6629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6629) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6629)

```diff
-           for (var ls = PO(ns, 7), Vs = ls[0], Gs = ls[1], as = 19; as > 4 && !Vs[rP[as - 1]]; --as);
+           for (var gb = br(zb, 7), Jb = gb[0], eb = gb[1], Kb = 19; Kb > 4 && !Jb[OS[Kb - 1]]; --Kb);
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6632` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6632) · [Before (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6632)

```diff
-             Ls = hO(os, Ds) + hO(Es, Hs) + Ps + 14 + 3 * as + hO(ns, Vs) + (2 * ns[16] + 3 * ns[17] + 7 * ns[18]);
+             Ob = Yr(Vb, wb) + Yr(Hb, Tb) + Sb + 14 + 3 * Kb + Yr(zb, Jb) + (2 * zb[16] + 3 * zb[17] + 7 * zb[18]);
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6637-L6638` → after: `L6637-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6637-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6637-L6638) · [Before (L6637-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6637-L6638)

```diff
-             for (oO(Cs, ps, Xs - 257), oO(Cs, ps + 5, us - 1), oO(Cs, ps + 10, as - 4), ps += 14, vs = 0; as > vs; ++vs) oO(Cs, ps + 3 * vs, Vs[rP[vs]]);
-             ps += 3 * as;
+             for (RS(Lb, Ab, lb - 257), RS(Lb, Ab + 5, xb - 1), RS(Lb, Ab + 10, Kb - 4), Ab += 14, Pb = 0; Kb > Pb; ++Pb) RS(Lb, Ab + 3 * Pb, Jb[OS[Pb]]);
+             Ab += 3 * Kb;
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696)

```diff
-           }, this.vt = ss => this._rrweb.mirror.RPs(ss), this.bt = ss => {
+           }, this.vt = bb => this._rrweb.mirror.RSb(bb), this.bt = bb => {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (Cs = null === (ts = ss.removes) || void 0 === ts ? void 0 : ts.length) && void 0 !== Cs ? Cs : 0) + (null !== (ks = null === (os = ss.attributes) || void 0 === os ? void 0 : os.length) && void 0 !== ks ? ks : 0) + (null !== (Es = null === (Ps = ss.te … [truncated]
+             return (null !== (Lb = null === (Qb = bb.removes) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0) + (null !== (Yb = null === (Vb = bb.attributes) || void 0 === Vb ? void 0 : Vb.length) && void 0 !== Yb ? Yb : 0) + (null !== (Hb = null === (Sb = bb.te … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (ts = this.it.bucketSize) && void 0 !== ts ? ts : 100,
-             refillRate: null !== (ks = this.it.refillRate) && void 0 !== ks ? ks : 10,
+             bucketSize: null !== (Qb = this.it.bucketSize) && void 0 !== Qb ? Qb : 100,
+             refillRate: null !== (Yb = this.it.refillRate) && void 0 !== Yb ? Yb : 10,
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (os = this.it.bytesBucketSize) && void 0 !== os ? os : 0, this.ht = null !== (Es = this.it.bytesRefillRate) && void 0 !== Es ? Es : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (Vb = this.it.bytesBucketSize) && void 0 !== Vb ? Vb : 0, this.ht = null !== (Hb = this.it.bytesRefillRate) && void 0 !== Hb ? Hb : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = Xo(Ps) && Number.isFinite(Ps) && Ps > 0 ? Ps : 3e5
+           this.xt = TV(Sb) && Number.isFinite(Sb) && Sb > 0 ? Sb : 3e5
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const ks = "person" === ss.type ? ts : Cs,
+           const Yb = "person" === bb.type ? Qb : Lb,
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return Cs ? ss : "!" + ss
+         return Lb ? bb : "!" + bb
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return Xo(ts) ? ts : null
+             return TV(Qb) ? Qb : null
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             ps && (xs ? this.qt("sampled") : GO.warn(`Sample rate (${ts}) has determined that this sessionId (${ss}) will not be sent to the server.`)), null === (Cs = this._instance.persistence) || void 0 === Cs || Cs.register({
+             Ab && (Fb ? this.qt("sampled") : sr.warn(`Sample rate (${Qb}) has determined that this sessionId (${bb}) will not be sent to the server.`)), null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.register({
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return os ? pP : ks ? DP : hP
+               return Vb ? VS : Yb ? SS : YS
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 hs = "string" == typeof Cs && Cs !== ss, ps = Xo(ts) && ts !== Es, zs = Cs === ss && Xo(ts) && ts === Es && Ao(ks) ? ks : null
+                 mb = "string" == typeof Lb && Lb !== bb, Ab = TV(Qb) && Qb !== Hb, fb = Lb === bb && TV(Qb) && Qb === Hb && kV(Yb) ? Yb : null
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((Cs => "trigger_pending" !== Cs.triggerStatusNoSideEffects(ss) ? [] : Cs.getPendingTriggerConditions(ss).map((ss => `trigger group "${Cs.group.name}": ${ss}`))))
+             return this.Gt.flatMap((Lb => "trigger_pending" !== Lb.triggerStatusNoSideEffects(bb) ? [] : Lb.getPendingTriggerConditions(bb).map((bb => `trigger group "${Lb.group.name}": ${bb}`))))
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           os = 0 > ks ? ts : ts.slice(ks + 1);
+           Vb = 0 > Yb ? Qb : Qb.slice(Yb + 1);
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return Cs(os) ? os : void 0
+           return Lb(Vb) ? Vb : void 0
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return os.length ? os : void 0
+           return Vb.length ? Vb : void 0
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               ts = "string" == typeof ss ? [ss] : Do(ss) ? ss : [],
+               Qb = "string" == typeof bb ? [bb] : fV(bb) ? bb : [],
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const ks = "@type" === hs ? Es.length ? "string" == typeof os ? Es[0] : Es : void 0 : "@id" === hs ? dO(QO(ss, hs), Cs) : YO(QO(ss, hs), ts.maskUrl);
+           const Yb = "@type" === mb ? Hb.length ? "string" == typeof Vb ? Hb[0] : Hb : void 0 : "@id" === mb ? ur(hr(bb, mb), Lb) : qr(hr(bb, mb), Qb.maskUrl);
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return Ho(zs) || NO(Os, "@graph", zs), Object.keys(Os).length ? Os : null
+         return FV(fb) || yr(rb, "@graph", fb), Object.keys(rb).length ? rb : null
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7445` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7445) · [Before (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7445)

```diff
-                     }, Ss = new yP(25e3), us = new UP(288), ns = new UP(32), vs = 0, ls = 0, Vs = (ps = 0, 0), Gs = 0, as = 0; Ps > ps; ++ps) {
+                     }, sb = new jS(25e3), xb = new oS(288), zb = new oS(32), Pb = 0, gb = 0, Jb = (Ab = 0, 0), eb = 0, Kb = 0; Sb > Ab; ++Ab) {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7452` → after: `L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7452) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7452)

```diff
-                         hs = xO(ss, zs, 0, Ss, us, ns, ls, Vs, as, ps - as, hs), Vs = vs = ls = 0, as = ps;
+                         mb = Hr(bb, fb, 0, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb), Jb = Pb = gb = 0, Kb = Ab;
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7485` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7485) · [Before (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7485)

```diff
-                   hs = xO(ss, zs, Es, Ss, us, ns, ls, Vs, as, ps - as, hs)
+                   mb = Hr(bb, fb, Hb, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb)
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return Do(ss) && 0 === ss.length ? (Hz = null !== (Cs = Hz) && void 0 !== Cs ? Cs : Dz([]), Hz) : Dz(ss)
+         return fV(bb) && 0 === bb.length ? (mf = null !== (Lb = mf) && void 0 !== Lb ? Lb : Sf([]), mf) : Sf(bb)
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return Do(ss) && 0 === ss.length ? Hz || (Tz = null !== (Cs = Tz) && void 0 !== Cs ? Cs : qz([]).then((ss => (Hz = ss, ss))).catch((ss => {
+           return fV(bb) && 0 === bb.length ? mf || (Af = null !== (Lb = Af) && void 0 !== Lb ? Lb : rf([]).then((bb => (mf = bb, bb))).catch((bb => {
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return Xo(Cs) ? Cs : null
+           return TV(Lb) ? Lb : null
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (ss = null === (Cs = this.re) || void 0 === Cs ? void 0 : Cs.getMinimumDuration(this.sessionId)) && void 0 !== ss ? ss : null
+           return null !== (bb = null === (Lb = this.re) || void 0 === Lb ? void 0 : Lb.getMinimumDuration(this.sessionId)) && void 0 !== bb ? bb : null
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return Xo(ts) && Xo(ks) ? ks - ts : null
+             return TV(Qb) && TV(Yb) ? Yb - Qb : null
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             xs = null !== (Es = null == ps ? void 0 : ps.maskAllInputs) && void 0 !== Es ? Es : null == hs ? void 0 : hs.maskAllInputs,
-             Ds = null !== (Ps = null == ps ? void 0 : ps.maskTextSelector) && void 0 !== Ps ? Ps : null == hs ? void 0 : hs.maskTextSelector,
-             qs = null !== (Os = null == ps ? void 0 : ps.blockSelector) && void 0 !== Os ? Os : null == hs ? void 0 : hs.blockSelector,
-             fs = null !== (zs = null == ps ? void 0 : ps.maskAllElementAttributes) && void 0 !== zs ? zs : null == hs ? void 0 : hs.maskAllElementAttributes;
+             Fb = null !== (Hb = null == Ab ? void 0 : Ab.maskAllInputs) && void 0 !== Hb ? Hb : null == mb ? void 0 : mb.maskAllInputs,
+             wb = null !== (Sb = null == Ab ? void 0 : Ab.maskTextSelector) && void 0 !== Sb ? Sb : null == mb ? void 0 : mb.maskTextSelector,
+             Xb = null !== (rb = null == Ab ? void 0 : Ab.blockSelector) && void 0 !== rb ? rb : null == mb ? void 0 : mb.blockSelector,
+             Gb = null !== (fb = null == Ab ? void 0 : Ab.maskAllElementAttributes) && void 0 !== fb ? fb : null == mb ? void 0 : mb.maskAllElementAttributes;
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             hs = null !== (Cs = null !== (ts = null == Os ? void 0 : Os.recordCanvas) && void 0 !== ts ? ts : null == zs ? void 0 : zs.enabled) && void 0 !== Cs && Cs,
-             ps = null !== (ks = null !== (os = null == Os ? void 0 : Os.canvasFps) && void 0 !== os ? os : null == zs ? void 0 : zs.fps) && void 0 !== ks ? ks : 4;
-           let xs = null !== (Es = null !== (Ps = null == Os ? void 0 : Os.canvasQuality) && void 0 !== Ps ? Ps : null == zs ? void 0 : zs.quality) && void 0 !== Es ? Es : .4;
+             mb = null !== (Lb = null !== (Qb = null == rb ? void 0 : rb.recordCanvas) && void 0 !== Qb ? Qb : null == fb ? void 0 : fb.enabled) && void 0 !== Lb && Lb,
+             Ab = null !== (Yb = null !== (Vb = null == rb ? void 0 : rb.canvasFps) && void 0 !== Vb ? Vb : null == fb ? void 0 : fb.fps) && void 0 !== Yb ? Yb : 4;
+           let Fb = null !== (Hb = null !== (Sb = null == rb ? void 0 : rb.canvasQuality) && void 0 !== Sb ? Sb : null == fb ? void 0 : fb.quality) && void 0 !== Hb ? Hb : .4;
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != ts ? ts : Cs
+           return null != Qb ? Qb : Lb
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             hs = !!(Ao(Os) ? Os : zs);
+             mb = !!(kV(rb) ? rb : fb);
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.Kx && qo(Es))
+           if (this.AF && mV(Hb))
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !ts && Cs.isInitial ? ts : ks(ks({}, Cs), {}, {
+                   return !Qb && Lb.isInitial ? Qb : Yb(Yb({}, Lb), {}, {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return wo(Ps) && Es ? (qE.add(Es), Es) : null != Ps ? Ps : void 0
+                   return GV(Sb) && Hb ? (rH.add(Hb), Hb) : null != Sb ? Sb : void 0
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.Kx, ss)), {}, {
+               })(this._instance.config, this.AF, bb)), {}, {
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (ts = null == ks ? void 0 : ks.name) && void 0 !== ts ? ts : null == ks ? void 0 : ks.url
+             return null !== (Qb = null == Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null == Yb ? void 0 : Yb.url
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return Xo(ss) && Number.isFinite(ss) && ss >= 1e3 && 36e5 >= ss ? ss : 6e4
+             return TV(bb) && Number.isFinite(bb) && bb >= 1e3 && 36e5 >= bb ? bb : 6e4
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (Cs = null === (ts = this._instance.config.session_recording) || void 0 === ts ? void 0 : ts.full_snapshot_interval_millis) && void 0 !== Cs ? Cs : 3e5
+           return null !== (Lb = null === (Qb = this._instance.config.session_recording) || void 0 === Qb ? void 0 : Qb.full_snapshot_interval_millis) && void 0 !== Lb ? Lb : 3e5
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const ts = "url" === ss ? YE : dE;
+               const Qb = "url" === bb ? qH : uH;
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             Cs = fo(ss) ? ss : JSON.parse(ss)
+             Lb = AV(bb) ? bb : JSON.parse(bb)
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const ks = null !== (ts = Cs.cache_timestamp) && void 0 !== ts ? ts : Date.now();
+             const Yb = null !== (Qb = Lb.cache_timestamp) && void 0 !== Qb ? Qb : Date.now();
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const ts = `${this.sessionId}:${ss}`;
-           ts !== this.Vn && (this.Vn = ts, Pz.info(`holding buffer: ${ss}. nothing is uploaded until the user interacts with the page`))
+           const Qb = `${this.sessionId}:${bb}`;
+           Qb !== this.Vn && (this.Vn = Qb, bf.info(`holding buffer: ${bb}. nothing is uploaded until the user interacts with the page`))
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const Xs = null !== (ks = null !== (os = null !== (Es = null == Ts ? void 0 : Ts.currentSessionId) && void 0 !== Es ? Es : null == Ms ? void 0 : Ms.nextSessionId) && void 0 !== os ? os : null == ws ? void 0 : ws.sessionId) && void 0 !== ks ? ks : this.Xt,
-             As = null !== (Ps = null !== (Os = null !== (zs = null == Ts ? void 0 : Ts.currentWindowId) && void 0 !== zs ? zs : null == Ms ? void 0 : Ms.nextWindowId) && void 0 !== Os ? Os : null == ws ? void 0 : ws.windowId) && void 0 !== Ps ? Ps : this.je;
+           const lb = null !== (Yb = null !== (Vb = null !== (Hb = null == kb ? void 0 : kb.currentSessionId) && void 0 !== Hb ? Hb : null == ib ? void 0 : ib.nextSessionId) && void 0 !== Vb ? Vb : null == ab ? void 0 : ab.sessionId) && void 0 !== Yb ? Yb : this.Xt,
+             Nb = null !== (Sb = null !== (rb = null !== (fb = null == kb ? void 0 : kb.currentWindowId) && void 0 !== fb ? fb : null == ib ? void 0 : ib.nextWindowId) && void 0 !== rb ? rb : null == ab ? void 0 : ab.windowId) && void 0 !== Sb ? Sb : this.je;
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (ss = null === (Cs = this.re) || void 0 === Cs ? void 0 : Cs.getPendingTriggerConditions(this.sessionId)) && void 0 !== ss ? ss : []
+           return null !== (bb = null === (Lb = this.re) || void 0 === Lb ? void 0 : Lb.getPendingTriggerConditions(this.sessionId)) && void 0 !== bb ? bb : []
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             ks = `${this.sessionId}:${ts}`;
+             Yb = `${this.sessionId}:${Qb}`;
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), Pz.info(`buffering: ${ts}`))
+           }), bf.info(`buffering: ${Qb}`))
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const ss = null != xs ? xs : {},
+             const bb = null != Fb ? Fb : {},
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (ks = ts(ss)) && void 0 !== ks ? ks : null
+                 return null !== (Yb = Qb(bb)) && void 0 !== Yb ? Yb : null
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (Cs.maskAllInputs = null === (os = this.ln.maskAllInputs) || void 0 === os || os, Cs.maskTextSelector = null !== (Es = this.ln.maskTextSelector) && void 0 !== Es ? Es : void 0, Cs.blockSelector = null !== (Ps = this.ln.blockSelector) && void 0 !== Ps ? Ps … [truncated]
+           }), this.ln && (Lb.maskAllInputs = null === (Vb = this.ln.maskAllInputs) || void 0 === Vb || Vb, Lb.maskTextSelector = null !== (Hb = this.ln.maskTextSelector) && void 0 !== Hb ? Hb : void 0, Lb.blockSelector = null !== (Sb = this.ln.blockSelector) && void 0 !== Sb ? Sb … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (ss = this.Bn) && void 0 !== ss ? ss : new TO(zs, {
+           this.Bn = null !== (bb = this.Bn) && void 0 !== bb ? bb : new Ar(fb, {
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const ts = `Too many mutations on node '${ss}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const Qb = `Too many mutations on node '${bb}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return Cs.maskAllElementAttributes || Cs.maskAttributeFn || (null == ts ? void 0 : ts.length) && !ts.includes("id") ? gO : ts => {
+                 return Lb.maskAllElementAttributes || Lb.maskAttributeFn || (null == Qb ? void 0 : Qb.length) && !Qb.includes("id") ? Mr : Qb => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (192 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43021: (ss, Cs, ts) => {
+   43566: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var Os = ts(43029).d,
-       zs = ts(43032).b,
+     var rb = Qb(43569).b,
+       fb = Qb(43577).c,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23)

```diff
-     Cs.d = function(ss) {
+     Lb.b = function(bb) {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   43032: (ss, Cs) => {
+   43577: (bb, Lb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L80)

```diff
-         as = !0;
+         Kb = !0;
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L82)

```diff
-         for (Hs = ls - 15, Ms = ks(os(ss, Cs += 1), Ds); as;) {
+         for (Tb = gb - 15, ib = Yb(Vb(bb, Lb += 1), wb); Kb;) {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L86)

```diff
-               as = !1;
+               Kb = !1;
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L91)

```diff
-           if (!as) break;
+           if (!Kb) break;
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L96)

```diff
-               as = !1;
+               Kb = !1;
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L101)

```diff
-           if (!as) break;
+           if (!Kb) break;
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, Cs.b = ps
+     }, Lb.c = Ab
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   43029: (ss, Cs) => {
+   43569: (bb, Lb) => {
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, Cs.d = Es
+     }, Lb.b = Hb
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   43015: (ss, Cs, ts) => {
+   43548: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L215-L218` → after: `L215-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L215-L218)

```diff
-     var Ps = ts(4482),
-       Os = ts(4506),
-       zs = ts(14),
-       hs = ts(36499);
+     var Sb = Qb(4793),
+       rb = Qb(4819),
+       fb = Qb(30),
+       mb = Qb(36793);
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L220)

```diff
-       xs = Ps.g,
+       Fb = Sb.d,
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L238)

```diff
-       return ss.type === Ps.d.IncrementalSnapshot ? null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.source : void 0
+       return bb.type === Sb.b.IncrementalSnapshot ? null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source : void 0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L252)

```diff
-           return qs.includes(Ts(ss)) || ss.type === Ps.d.Custom && (null === (Cs = ss.data) || void 0 === Cs ? void 0 : Cs.tag) === Ps.q.active
+           return Xb.includes(kb(bb)) || bb.type === Sb.b.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === Sb.l.active
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L257)

```diff
-           if (ss.type === Ps.d.Custom && "$json_ld" === (null === ts || void 0 === ts ? void 0 : ts.tag)) return;
+           if (bb.type === Sb.b.Custom && "$json_ld" === (null === Qb || void 0 === Qb ? void 0 : Qb.tag)) return;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L264)

```diff
-         if (ss.type === Ps.d.Plugin && "rrweb/console@1" === (null === ks || void 0 === ks ? void 0 : ks.plugin)) {
+         if (bb.type === Sb.b.Plugin && "rrweb/console@1" === (null === Yb || void 0 === Yb ? void 0 : Yb.plugin)) {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L288-L289` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L288-L289)

```diff
-         const Cs = ss.slice(0, hs.l);
-         this.firstUrl ??= Cs, this.urls.size < hs.j && !this.urls.has(Cs) && this.urlsLength + Cs.length <= hs.g && (this.urls.add(Cs), this.urlsLength += Cs.length)
+         const Lb = bb.slice(0, mb.p);
+         this.firstUrl ??= Lb, this.urls.size < mb.l && !this.urls.has(Lb) && this.urlsLength + Lb.length <= mb.j && (this.urls.add(Lb), this.urlsLength += Lb.length)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L302)

```diff
-           if (os = Cs ? ss : os, Os) null !== (Es = ks) && void 0 !== Es && Es.isActive && (ts += Math.max(1, ks.end - ks.start)), ks = {
+           if (Vb = Lb ? bb : Vb, rb) null !== (Hb = Yb) && void 0 !== Hb && Hb.isActive && (Qb += Math.max(1, Yb.end - Yb.start)), Yb = {
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L312)

```diff
-     const ws = hs.e / 3;
+     const ab = mb.h / 3;
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L330) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L330)

```diff
-         !this.Ix && this.chars + os > this.chunkChars && ks.push(this.finish());
+         !this.sF && this.chars + Vb > this.chunkChars && Yb.push(this.finish());
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L334)

```diff
-           !this.Ix && this.chars + os.length > this.chunkChars && (ks.push(this.finish()), Es = !1), Es || (this.counter.addMessage(), Es = !0), this.counter.addEvent(ss), this.lines.push(os), this.chars += os.length, this.startMs = Math.min(this.startMs, ss.timestamp), this.endM … [truncated]
+           !this.sF && this.chars + Vb.length > this.chunkChars && (Yb.push(this.finish()), Hb = !1), Hb || (this.counter.addMessage(), Hb = !0), this.counter.addEvent(bb), this.lines.push(Vb), this.chars += Vb.length, this.startMs = Math.min(this.startMs, bb.timestamp), this.endM … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L338)

```diff
-         if (this.Ix) return null;
+         if (this.sF) return null;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L410)

```diff
-       return Ps.byteLength > hs.c || Os > hs.e ? (console.warn(`Session replay: dropped a ${Os}-byte page recording chunk, over the size limits`), null) : {
+       return Sb.byteLength > mb.e || rb > mb.h ? (console.warn(`Session replay: dropped a ${rb}-byte page recording chunk, over the size limits`), null) : {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L418)

```diff
-     var ns = ts(43018);
+     var zb = Qb(43557);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L426)

```diff
-         null === Cs || null !== this.tailTimer || this.writer.Ix || (this.tailTimer = setTimeout((() => {
+         null === Lb || null !== this.tailTimer || this.writer.sF || (this.tailTimer = setTimeout((() => {
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L430)

```diff
-         }), 3e3))
+         }), 1e3))
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L443)

```diff
-         if (!this.tickedSinceVideoCut || this.writer.Ix) return;
+         if (!this.tickedSinceVideoCut || this.writer.sF) return;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L462)

```diff
-               return Cs.length <= hs.e || (console.warn(`Session replay: dropped a page recording chunk of ${Cs.length} characters, over the size limits`), !1)
+               return Lb.length <= mb.h || (console.warn(`Session replay: dropped a page recording chunk of ${Lb.length} characters, over the size limits`), !1)
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L496)

```diff
-           ss.packed ??= (0, ns.c)(ss.text.text)
+           bb.packed ??= (0, zb.d)(bb.text.text)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L547-L555` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555) · [Before (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L547-L555)

```diff
-     var ls = ts(43040),
-       Vs = ts(43060),
-       Gs = ts(5144),
-       as = ts(43043),
-       Fs = ts(8422),
-       Bs = ts(43052),
-       bs = ts(43068),
-       cs = ts(43073),
-       Ks = ts(43079);
+     var gb = Qb(43584),
+       Jb = Qb(43597),
+       eb = Qb(5281),
+       Kb = Qb(43589),
+       pb = Qb(8512),
+       Mb = Qb(43593),
+       ob = Qb(43608),
+       jb = Qb(43617),
+       Ib = Qb(43626);
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L558)

```diff
-       return (0, Bs.c)().manifestUrl
+       return (0, Mb.d)().manifestUrl
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L573)

```diff
-         const os = Math.round((0, as.d)());
+         const Vb = Math.round((0, Kb.b)());
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L600)

```diff
-         ss > (null !== (ts = null === (ks = this.manifest.still) || void 0 === ks ? void 0 : ks.atMs) && void 0 !== ts ? ts : -1 / 0) && (this.manifest.still = {
+         bb > (null !== (Qb = null === (Yb = this.manifest.still) || void 0 === Yb ? void 0 : Yb.atMs) && void 0 !== Qb ? Qb : -1 / 0) && (this.manifest.still = {
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L621)

```diff
-           joinedAtMs: Math.round((0, as.d)()),
+           joinedAtMs: Math.round((0, Kb.b)()),
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L640-L641)

```diff
-           Ps = Math.max(null !== (Cs = os.unboundKeyPresses) && void 0 !== Cs ? Cs : 0, null !== (ts = ss.unboundKeyPresses) && void 0 !== ts ? ts : 0);
-         return (Es !== os.furthestStep || Ps !== (null !== (ks = os.unboundKeyPresses) && void 0 !== ks ? ks : 0)) && (void 0 !== Es && (os.furthestStep = Es), Ps > 0 && (os.unboundKeyPresses = Ps), !0)
+           Sb = Math.max(null !== (Lb = Vb.unboundKeyPresses) && void 0 !== Lb ? Lb : 0, null !== (Qb = bb.unboundKeyPresses) && void 0 !== Qb ? Qb : 0);
+         return (Hb !== Vb.furthestStep || Sb !== (null !== (Yb = Vb.unboundKeyPresses) && void 0 !== Yb ? Yb : 0)) && (void 0 !== Hb && (Vb.furthestStep = Hb), Sb > 0 && (Vb.unboundKeyPresses = Sb), !0)
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L645)

```diff
-         ss && null === ss.leftAtMs && (ss.leftAtMs = Math.round((0, as.d)()))
+         bb && null === bb.leftAtMs && (bb.leftAtMs = Math.round((0, Kb.b)()))
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L657)

```diff
-         if (this.sending) return void(this.queuedSend = Us(null !== (Cs = this.queuedSend) && void 0 !== Cs ? Cs : [], ss));
+         if (this.sending) return void(this.queuedSend = hb(null !== (Lb = this.queuedSend) && void 0 !== Lb ? Lb : [], bb));
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L670)

```diff
-           of null !== (Cs = this.prepareSend(ss)) && void 0 !== Cs ? Cs : []) {
+           of null !== (Lb = this.prepareSend(bb)) && void 0 !== Lb ? Lb : []) {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L672)

```diff
-           bs.e.sendBeacon(Rs(), JSON.stringify(ts)) || (0, cs.c)(Rs(), ts)
+           ob.i.sendBeacon(Eb(), JSON.stringify(Qb)) || (0, jb.e)(Eb(), Qb)
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L681` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L681)

```diff
-           const ss = await (0, cs.c)(Rs(), Cs);
+           const bb = await (0, jb.e)(Eb(), Lb);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L702)

```diff
-         this.manifest.endedAtMs = Math.round((0, as.d)());
+         this.manifest.endedAtMs = Math.round((0, Kb.b)());
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L707)

```diff
-         }), (0, Ks.c)(this.requestBase(this.manifest.endedAtMs), Cs)
+         }), (0, Ib.e)(this.requestBase(this.manifest.endedAtMs), Lb)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L809)

```diff
-         return this.leaving() && ss <= Vs.e
+         return this.leaving() && bb <= Jb.d
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L818)

```diff
-         const Es = this.manifest.requestBase(Math.max(Math.round((0, as.d)()), os.endMs)),
+         const Hb = this.manifest.requestBase(Math.max(Math.round((0, Kb.b)()), Vb.endMs)),
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L828)

```diff
-             domChunks: [(0, Gs.h)(new Uint8Array(ss.bytes))]
+             domChunks: [(0, eb.e)(new Uint8Array(bb.bytes))]
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L830)

```diff
-         (0, cs.c)(Rs(), Ps).then((Cs => {
+         (0, jb.e)(Eb(), Sb).then((Lb => {
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L839-L843` → after: `L839-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L843) · [Before (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L839-L843)

```diff
-     var Ws = ts(4799),
-       is = ts(91),
-       rs = ts(100),
-       Zs = ts(21),
-       Qs = ts(6178);
+     var Cb = Qb(5125),
+       qb = Qb(111),
+       ub = Qb(116),
+       cb = Qb(40),
+       yb = Qb(6322);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L849-L850` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L849-L850)

```diff
-       const Cs = Zs.i.getItem(ss);
-       return "number" === typeof Cs && Number.isFinite(Cs) ? Cs : null
+       const Lb = cb.j.getItem(bb);
+       return "number" === typeof Lb && Number.isFinite(Lb) ? Lb : null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L854)

```diff
-       const os = Zs.i.getItem(ss);
+       const Vb = cb.j.getItem(bb);
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859-L860) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L859-L860)

```diff
-       const Cs = Zs.i.getItem("replayGrab");
-       return "stream" === Cs ? [(0, Ws.e)()] : "videoFrame" === Cs || "bitmap" === Cs ? [] : ss
+       const Lb = cb.j.getItem("replayGrab");
+       return "stream" === Lb ? [(0, Cb.b)()] : "videoFrame" === Lb || "bitmap" === Lb ? [] : bb
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L862-L865` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L865) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L865)

```diff
-     var Ns = ts(36492),
-       ms = ts(1444),
-       sC = ts(43085),
-       CC = ts(43094);
+     var nb = Qb(36791),
+       vb = Qb(1497),
+       Rb = Qb(43633),
+       db = Qb(43642);
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L868)

```diff
-       return `replayJoiner/${ss}`
+       return `replayJoiner/${bb}`
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L872)

```diff
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs.e;
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ob.i;
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L876-L878` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L876-L878)

```diff
-         const ts = (0, sC.f)(ss, Cs),
-           ks = Ns.s + (0, Ns.x)(ts.size);
-         return this.post(Ns.j, ts, ts.size, ks, ss.sequence)
+         const Qb = (0, Rb.g)(bb, Lb),
+           Yb = nb.q + (0, nb.v)(Qb.size);
+         return this.post(nb.i, Qb, Qb.size, Yb, bb.sequence)
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L882)

```diff
-         return this.post(Ns.e, Cs, (0, bs.h)(Cs), 2 * Ns.s, ss.sequence)
+         return this.post(nb.c, Lb, (0, ob.k)(Lb), 2 * nb.q, bb.sequence)
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return !this.keepalive.isInFlight(tC(ss.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Ns.o}`, JSON.stringify(ss))
+         return !this.keepalive.isInFlight(bL(bb.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${nb.o}`, JSON.stringify(bb))
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         const Es = `${this.baseUrl}${ss}`,
+         const Hb = `${this.baseUrl}${bb}`,
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L895` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L895)

```diff
-             signal: (0, ms.A)(ks)
+             signal: (0, vb.w)(Yb)
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L897-L898` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L897-L898)

```diff
-           Os = ts <= bs.d ? await this.keepalive.fetch(Es, Ps, ts, tC(os)) : await fetch(Es, Ps);
-         if (!Os.ok) throw new CC.c(`Part joiner ${ss} failed with ${Os.status}`, Os.status);
+           rb = Qb <= ob.e ? await this.keepalive.fetch(Hb, Sb, Qb, bL(Vb)) : await fetch(Hb, Sb);
+         if (!rb.ok) throw new db.d(`Part joiner ${bb} failed with ${rb.status}`, rb.status);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L905)

```diff
-         releaseUrl: `${ss.url}${Ns.o}`,
+         releaseUrl: `${bb.url}${nb.o}`,
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908-L909)

```diff
-           url: `${ss.url}${Ns.m}`,
-           maxBytes: Ns.h
+           url: `${bb.url}${nb.k}`,
+           maxBytes: nb.f
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L913)

```diff
-     var EC = ts(6194);
+     var YL = Qb(6334);
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L935)

```diff
-           lateUploadUntilMs: Cs.expiresAtMs + Vs.i,
+           lateUploadUntilMs: Lb.expiresAtMs + Jb.g,
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L939)

```diff
-         }, null === (os = navigator.locks) || void 0 === os || os.request((0, EC.r)(Cs.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (Vb = navigator.locks) || void 0 === Vb || Vb.request((0, YL.v)(Lb.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L993)

```diff
-         this.record.nextDomSequence = Math.max(null !== (os = this.record.nextDomSequence) && void 0 !== os ? os : 0, ss + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (Vb = this.record.nextDomSequence) && void 0 !== Vb ? Vb : 0, bb + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1021` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1031) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1021)

```diff
-         Zs.i.setItem(EC.m, !0)
+         cb.j.setItem(YL.l, !0)
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1085` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1095) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1085)

```diff
-     var hC = ts(38790),
+     var rL = Qb(39088),
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1089` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1099) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1089)

```diff
-       return pC()('/*! For license information please see sessionReplayVideo.worker.8792cd8b.worker.js.LICENSE.txt */\n(()=>{var ss={11:()=>{}},Cs={};function ts(ks){var os=Cs[ks];if(void 0!==os)return os.exports;var Es=Cs[ks]={exports:{}};return ss[ks](Es,Es.exports,ts),Es.expor … [truncated]
+       return fL()('/*! For license information please see sessionReplayVideo.worker.767f08fd.worker.js.LICENSE.txt */\n(()=>{var bb={13:()=>{}},Lb={};function Qb(Yb){var Vb=Lb[Yb];if(void 0!==Vb)return Vb.exports;var Hb=Lb[Yb]={exports:{}};return bb[Yb](Hb,Hb.exports,Qb),Hb.expor … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1142` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1152) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1142)

```diff
-         this.requester = "requestFrame" in ks ? ks : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(ts), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in Yb ? Yb : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Qb), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1169` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1179) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1169)

```diff
-             this.stream === Cs && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ss instanceof Error?ss.message:String(ss)}`))
+             this.stream === Lb && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${bb instanceof Error?bb.message:String(bb)}`))
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1194` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1204) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1194)

```diff
-           sq: {
+           nX: {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1226` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1236) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1226)

```diff
-             const ks = Cs.width * Cs.height < ss.width * ss.height ? Cs : ss;
+             const Yb = Lb.width * Lb.height < bb.width * bb.height ? Lb : bb;
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1244` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1254) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1244)

```diff
-           }(0 === ts.width ? Cs.sq : ts, Cs.sq, this.grab.maxMacroblocks);
+           }(0 === Qb.width ? Lb.nX : Qb, Lb.nX, this.grab.maxMacroblocks);
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1279` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1289) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1279)

```diff
-           sq: Cs.sq,
+           nX: Lb.nX,
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1294` → after: `L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1304) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1294)

```diff
-         !(ss instanceof DOMException && "InvalidStateError" === ss.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ss instanceof Error?ss.message:String(ss)}`))
+         !(bb instanceof DOMException && "InvalidStateError" === bb.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${bb instanceof Error?bb.message:String(bb)}`))
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1307` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1317) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307)

```diff
-     var wC = ts(1540);
+     var kL = Qb(1589);
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1320` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1330) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320)

```diff
-         const Cs = (0, wC.V)().gameRender();
+         const Lb = (0, kL.ib)().gameRender();
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1323` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1323)

```diff
-         return this.canvas = Cs.canvas, this.observe(Cs.canvas, null !== (ss = Cs.contextEvents) && void 0 !== ss ? ss : Cs.canvas), ts ? this.events.onCanvasSwapped(Cs) : this.events.onFirstCanvas(Cs), Cs
+         return this.canvas = Lb.canvas, this.observe(Lb.canvas, null !== (bb = Lb.contextEvents) && void 0 !== bb ? bb : Lb.canvas), Qb ? this.events.onCanvasSwapped(Lb) : this.events.onFirstCanvas(Lb), Lb
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1436` → after: `L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1446) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1436)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${Cs.sequence}; uploading ${ks?"every held segment":"it"} straight to storage.`, ss), "unreachable" === ts && (this.downUntilMs = this.options.nowMs() + SC);
+             console.warn(`Session replay part joiner failed on video segment ${Lb.sequence}; uploading ${Yb?"every held segment":"it"} straight to storage.`, bb), "unreachable" === Qb && (this.downUntilMs = this.options.nowMs() + lL);
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1462` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1472) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1462)

```diff
-             if (void 0 === ts) throw new uC("missing", `the joiner asked for part ${Cs} of ${ss.parts.length}`);
+             if (void 0 === Qb) throw new NL("missing", `the joiner asked for part ${Lb} of ${bb.parts.length}`);
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1485` → after: `L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1495) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1485)

```diff
-         if ("refused" === ss.outcome) return this.refused = !0, new uC("refused", `refused: ${ss.reason}`);
+         if ("refused" === bb.outcome) return this.refused = !0, new NL("refused", `refused: ${bb.reason}`);
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1487` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1497) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1487)

```diff
-         return new uC(Cs, `answered ${ss.outcome}`)
+         return new NL(Lb, `answered ${bb.outcome}`)
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1503` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1513) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1503)

```diff
-     const vC = bs.d;
+     const xL = ob.e;
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1542` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1552) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1542)

```diff
-         if ((null === Cs || void 0 === Cs ? void 0 : Cs.sequence) === ss) return this.telemetry = null, VC(Cs.hO, this.nowMs()) ? Cs.hO.target : void 0
+         if ((null === Lb || void 0 === Lb ? void 0 : Lb.sequence) === bb) return this.telemetry = null, PL(Lb.zA, this.nowMs()) ? Lb.zA.target : void 0
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1550` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1560) · [Before (L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1550)

```diff
-           os = null === ks || void 0 === ks ? void 0 : ks.hO.get(ts);
+           Vb = null === Yb || void 0 === Yb ? void 0 : Yb.zA.get(Qb);
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1552` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1562) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1552)

```diff
-           for (const [Es, Ps] of ks.hO) Ps.expiresAtMs <= os.expiresAtMs && ks.hO.delete(Es)
+           for (const [Hb, Sb] of Yb.zA) Sb.expiresAtMs <= Vb.expiresAtMs && Yb.zA.delete(Hb)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1568` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1578) · [Before (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1568)

```diff
-           hO: new Map,
+           zA: new Map,
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1574` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1584) · [Before (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1574)

```diff
-         const ts = ss.hO.get(Cs);
+         const Qb = bb.zA.get(Lb);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1580` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1590) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1580)

```diff
-         return this.telemetryAsked === ss || null !== Cs && Cs.sequence === ss && VC(Cs.hO, this.nowMs()) ? null : ss
+         return this.telemetryAsked === bb || null !== Lb && Lb.sequence === bb && PL(Lb.zA, this.nowMs()) ? null : bb
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1639` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1649) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1639)

```diff
-               ss.hO.set(Cs + ks, {
+               bb.zA.set(Lb + Yb, {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1644` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1654) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1644)

```diff
-             return null !== os && os >= this.nextTelemetrySequence() && (null !== (Es = null === (Ps = this.telemetry) || void 0 === Ps ? void 0 : Ps.sequence) && void 0 !== Es ? Es : -1) <= os && void 0 !== ts.telemetryTarget && (this.telemetry = {
+             return null !== Vb && Vb >= this.nextTelemetrySequence() && (null !== (Hb = null === (Sb = this.telemetry) || void 0 === Sb ? void 0 : Sb.sequence) && void 0 !== Hb ? Hb : -1) <= Vb && void 0 !== Qb.telemetryTarget && (this.telemetry = {
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1646` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1656) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1646)

```diff
-               hO: {
+               zA: {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1670` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1680) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1670)

```diff
-       return `${ss}:${Cs}`
+       return `${bb}:${Lb}`
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1701` → after: `L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1711) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1701)

```diff
-           return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
+           return null !== (bb = this.nextSequence.get("telemetry")) && void 0 !== bb ? bb : 0
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1745` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1755) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1745)

```diff
-         const os = null !== (Cs = null !== (ts = null === (ks = ss.part) || void 0 === ks ? void 0 : ks.sequence) && void 0 !== ts ? ts : ss.sequence) && void 0 !== Cs ? Cs : null;
+         const Vb = null !== (Lb = null !== (Qb = null === (Yb = bb.part) || void 0 === Yb ? void 0 : Yb.sequence) && void 0 !== Qb ? Qb : bb.sequence) && void 0 !== Lb ? Lb : null;
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1751` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1761) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1751)

```diff
-             sequence: null !== os && void 0 !== os ? os : this.takeSequence(ss.kind)
+             sequence: null !== Vb && void 0 !== Vb ? Vb : this.takeSequence(bb.kind)
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1762` → after: `L1772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1772) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1762)

```diff
-         const ts = null !== (Cs = this.nextSequence.get(ss)) && void 0 !== Cs ? Cs : 0;
+         const Qb = null !== (Lb = this.nextSequence.get(bb)) && void 0 !== Lb ? Lb : 0;
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1800` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1810) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1800)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== Cs.type ? (this.callbacks.onDropped(ss, Cs.reason, ss.sequence), this.segmentBroken(ss), "refused" !== Cs.type || this.stopped || "telemetry" !== ss.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= bb.bytes.byteLength, "uploaded" !== Lb.type ? (this.callbacks.onDropped(bb, Lb.reason, bb.sequence), this.segmentBroken(bb), "refused" !== Lb.type || this.stopped || "telemetry" !== bb.kind || (console. … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1817` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1827) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1817)

```diff
-                 throw new Error(`rejected for now: ${ts.reason}`)
+                 throw new Error(`rejected for now: ${Qb.reason}`)
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1824` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1834) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1824)

```diff
-               if (ks instanceof CC.c && null !== ks.status && ks.status < 500 && !RC.has(ks.status) && (null === ks.storageCode || !LC.has(ks.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, ks), {
+               if (Yb instanceof db.d && null !== Yb.status && Yb.status < 500 && !jL.has(Yb.status) && (null === Yb.storageCode || !IL.has(Yb.storageCode))) return console.warn(`Session replay ${bb.kind} segment ${bb.sequence} refused by storage:`, Yb), {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1835-L1836` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1845-L1846) · [Before (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1835-L1836)

```diff
-               Es = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
-             if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Es} upload failed:`, ks), ks instanceof CC.c && (403 === ks.status && (Cs = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++ts >= this.options.maxAttempts)) re … [truncated]
+               Hb = void 0 === bb.part ? "" : ` part ${bb.part.index}`;
+             if (console.warn(`Session replay ${bb.kind} segment ${bb.sequence}${Hb} upload failed:`, Yb), Yb instanceof db.d && (403 === Yb.status && (Lb = null, void 0 !== bb.part && this.targets.expire(bb.kind, bb.sequence, bb.part.index)), ++Qb >= this.options.maxAttempts)) re … [truncated]
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1854` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1864) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1854)

```diff
-           return "rejected" in ts ? ts : {
+           return "rejected" in Qb ? Qb : {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1877` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1887) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1877)

```diff
-         return "rejected" in os ? os : {
+         return "rejected" in Vb ? Vb : {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1991` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2001) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1991)

```diff
-           }, null !== (ks = ss.completeUntilIndex) && void 0 !== ks ? ks : 0)
+           }, null !== (Yb = bb.completeUntilIndex) && void 0 !== Yb ? Yb : 0)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2019-L2020` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2029-L2030) · [Before (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2019-L2020)

```diff
-     var yC = ts(4794),
-       WC = ts(6170);
+     var BL = Qb(5120),
+       hL = Qb(6315);
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2050` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2060) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2050)

```diff
-           console.warn("Session replay couldn't start its video; recording DOM and events without it.", Cs), this.videoUnavailable(`video couldn't start: ${Cs instanceof Error?Cs.message:String(Cs)}`)
+           console.warn("Session replay couldn't start its video; recording DOM and events without it.", Lb), this.videoUnavailable(`video couldn't start: ${Lb instanceof Error?Lb.message:String(Lb)}`)
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2056` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2066) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2056)

```diff
-           Ps = (0, Vs.q)(Cs),
+           Sb = (0, Jb.p)(Lb),
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2067-L2068` → after: `L2077-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2077-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2077-L2078) · [Before (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2067-L2068)

```diff
-           console.error("Session replay video worker error.", ss.message), this.worker === Es && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
-         }, this.worker = Es, this.uploads = hs, this.joiner = zs, this.deps.debug.joiner = null !== (ts = null === zs || void 0 === zs ? void 0 : zs.stats) && void 0 !== ts ? ts : null, this.videoStarted = !0, this.deps.stills.start();
+           console.error("Session replay video worker error.", bb.message), this.worker === Hb && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${bb.message||"it didn't load"}`))
+         }, this.worker = Hb, this.uploads = mb, this.joiner = fb, this.deps.debug.joiner = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.stats) && void 0 !== Qb ? Qb : null, this.videoStarted = !0, this.deps.stills.start();
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2070` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2080) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2070)

```diff
-           xs = (0, Ws.e)();
+           Fb = (0, Cb.b)();
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2084` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2094) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2084)

```diff
-           journalRecordingId: null !== (ks = null === (os = this.deps.journal) || void 0 === os ? void 0 : os.recordingId) && void 0 !== ks ? ks : null
+           journalRecordingId: null !== (Yb = null === (Vb = this.deps.journal) || void 0 === Vb ? void 0 : Vb.recordingId) && void 0 !== Yb ? Yb : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2104` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2114) · [Before (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2104)

```diff
-           pausedChanged: WC.f
+           pausedChanged: hL.o
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2138` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2148) · [Before (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2138)

```diff
-               atMs: (0, as.d)(),
+               atMs: (0, Kb.b)(),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2142` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2152) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2142)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ss.level} (${ss.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${bb.level} (${bb.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2156` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2166) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2156)

```diff
-         this.videoStatus = ss, (0, yC.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, WC.j)(ss, Cs)
+         this.videoStatus = bb, (0, BL.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, hL.r)(bb, Lb)
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2161` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2171) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2161)

```diff
-         console.warn(`Session replay stats: ${Cs} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${Lb} fps encoded, ${bb.encodeWidth}x${bb.encodeHeight} ${bb.hardwareAcceleration}`)
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2181` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2191) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2181)

```diff
-     const rC = 3 * bs.d / 4,
+     const CL = 3 * ob.e / 4,
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2187` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2197) · [Before (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2187)

```diff
-     var QC = ts(43103);
+     var uL = Qb(43647);
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2190` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2200) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2190)

```diff
-         maxBytes: Vs.l
+         maxBytes: Jb.k
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2195` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2195)

```diff
-         let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bs.e;
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ob.i;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2209` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2209)

```diff
-         const Es = ts.byteLength <= JC.maxBytes ? ts : ks;
+         const Hb = Qb.byteLength <= cL.maxBytes ? Qb : Yb;
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2219` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2229) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219)

```diff
-         if (this.stopped || null === ts || ts.atMs <= (null !== (ss = null === (Cs = this.queued) || void 0 === Cs ? void 0 : Cs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
+         if (this.stopped || null === Qb || Qb.atMs <= (null !== (bb = null === (Lb = this.queued) || void 0 === Lb ? void 0 : Lb.atMs) && void 0 !== bb ? bb : -1 / 0)) return;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2249` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2259) · [Before (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2249)

```diff
-         if (this.stopped || null === os || os.atMs <= (null !== (ss = null === (Cs = this.manifest.contents.still) || void 0 === Cs ? void 0 : Cs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
+         if (this.stopped || null === Vb || Vb.atMs <= (null !== (bb = null === (Lb = this.manifest.contents.still) || void 0 === Lb ? void 0 : Lb.atMs) && void 0 !== bb ? bb : -1 / 0)) return;
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2252` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2262) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2252)

```diff
-         const Ps = null !== (ks = null === Es || void 0 === Es ? void 0 : Es.sequence) && void 0 !== ks ? ks : this.nextSequence,
+         const Sb = null !== (Yb = null === Hb || void 0 === Hb ? void 0 : Hb.sequence) && void 0 !== Yb ? Yb : this.nextSequence,
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2264` → after: `L2274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2274) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2264)

```diff
-         }, Cs, IC, this.keepalive)) && void 0 !== ts ? ts : null;
+         }, Lb, yL, this.keepalive)) && void 0 !== Qb ? Qb : null;
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2269` → after: `L2279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2279) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2269)

```diff
-         } = (0, QC.k)(ss, Cs, IC);
+         } = (0, uL.f)(bb, Lb, yL);
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2283-L2288` → after: `L2293-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2293-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2293-L2298) · [Before (L2283-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2283-L2288)

```diff
-     var dC = ts(6185),
-       eC = ts(43107),
-       NC = ts(43114),
-       mC = ts(43121),
-       jC = ts(8430),
-       st = ts(8435);
+     var DL = Qb(6326),
+       UL = Qb(43654),
+       ZL = Qb(43662),
+       nL = Qb(43670),
+       vL = Qb(8516),
+       RL = Qb(8518);
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2295` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2295)

```diff
-         this.writer = new jC.d((0, as.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new vL.e((0, Kb.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2298` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2308) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2298)

```diff
-         null !== ss && (this.setActionBits(ss.getActionBits(), (0, as.d)()), this.setPointerLocked(ss.isPointerLocked(), (0, as.d)()), this.unsubscribers.push(ss.onKey(((ss, Cs, ks, os, Es, Ps) => {
+         null !== bb && (this.setActionBits(bb.getActionBits(), (0, Kb.b)()), this.setPointerLocked(bb.isPointerLocked(), (0, Kb.b)()), this.unsubscribers.push(bb.onKey(((bb, Lb, Yb, Vb, Hb, Sb) => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305-L2307` → after: `L2315-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2315-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315-L2317) · [Before (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305-L2307)

```diff
-         })))), this.unsubscribers.push((0, wC.L)((() => {
-           const ss = (0, wC.j)();
-           this.writer.writeFrame((0, as.d)() - ss, ss), this.framesSinceFpsSample++, Cs()
+         })))), this.unsubscribers.push((0, kL._)((() => {
+           const bb = (0, kL.l)();
+           this.writer.writeFrame((0, Kb.b)() - bb, bb), this.framesSinceFpsSample++, Lb()
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2311` → after: `L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2321) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2311)

```diff
-         this.writer.writeState((0, as.d)(), {
+         this.writer.writeState((0, Kb.b)(), {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2324` → after: `L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2334) · [Before (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2324)

```diff
-         this.writer.writeEvent((0, as.d)(), ss)
+         this.writer.writeEvent((0, Kb.b)(), bb)
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2350) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-           Cs = (0, as.d)(),
+           Lb = (0, Kb.b)(),
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2359-L2360` → after: `L2369-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2369-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2369-L2370) · [Before (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2359-L2360)

```diff
-     var kt = ts(6201),
-       ot = ts(43125);
+     var LQ = Qb(6342),
+       QQ = Qb(43672);
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2365-L2367` → after: `L2375-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2375-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2375-L2377) · [Before (L2365-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2365-L2367)

```diff
-         const ks = Cs.dryRun ? null : null !== (ts = ss.partJoiner) && void 0 !== ts ? ts : null,
-           os = null === ks ? null : (0, sC.g)(oC(ks)),
-           Ps = Cs.dryRun ? new QC.d : new QC.g((0, Bs.c)().segmentUploadUrl, {
+         const Yb = Lb.dryRun ? null : null !== (Qb = bb.partJoiner) && void 0 !== Qb ? Qb : null,
+           Vb = null === Yb ? null : (0, Rb.k)(QL(Yb)),
+           Sb = Lb.dryRun ? new uL.c : new uL.e((0, Mb.d)().segmentUploadUrl, {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2376-L2379` → after: `L2386-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2386-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2386-L2389) · [Before (L2376-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2376-L2379)

```diff
-               maxFps: null !== (Cs = Ys("replayMaxFps")) && void 0 !== Cs ? Cs : Ps.maxFps,
-               maxMacroblocks: null !== (ts = Ys("replayMaxMacroblocks")) && void 0 !== ts ? ts : Ps.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (ks = Ys("replayCaptureBudgetMs")) && void 0 !== ks ? ks : Ps.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (os = Ys("replayCaptureCostFloorMs")) && void 0 !== os ? os : Ps.captureFrameCostFloorMs,
+               maxFps: null !== (Lb = Db("replayMaxFps")) && void 0 !== Lb ? Lb : Sb.maxFps,
+               maxMacroblocks: null !== (Qb = Db("replayMaxMacroblocks")) && void 0 !== Qb ? Qb : Sb.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (Yb = Db("replayCaptureBudgetMs")) && void 0 !== Yb ? Yb : Sb.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (Vb = Db("replayCaptureCostFloorMs")) && void 0 !== Vb ? Vb : Sb.captureFrameCostFloorMs,
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2393-L2394` → after: `L2403-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403-L2404) · [Before (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2393-L2394)

```diff
-         const xs = (0, kt.b)(Os);
-         this.videoConfig = Os && (0, kt.f)(Os), (0, yC.m)("recorded" === xs ? "video" : "dom_only", ss), this.manifest = new gs(ss.recordingId, ss.uploadToken, !Cs.dryRun, {
+         const Fb = (0, LQ.d)(rb);
+         this.videoConfig = rb && (0, LQ.g)(rb), (0, BL.k)("recorded" === Fb ? "video" : "dom_only", bb), this.manifest = new Bb(bb.recordingId, bb.uploadToken, !Lb.dryRun, {
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2407` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2417) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2407)

```diff
-             if ("videoSegments" === Cs) null === (ks = this.video.uploads) || void 0 === ks || ks.listed(ts.sequence, null !== (os = ts.parts) && void 0 !== os ? os : null);
+             if ("videoSegments" === Lb) null === (Yb = this.video.uploads) || void 0 === Yb || Yb.listed(Qb.sequence, null !== (Vb = Qb.parts) && void 0 !== Vb ? Vb : null);
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2416` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2426) · [Before (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2416)

```diff
-         }), !Cs.dryRun && mC.b.supported && (this.journal = new OC(new mC.b, ss, this.manifest.contents, (0, Bs.c)())), this.debug = function() {
+         }), !Lb.dryRun && nL.e.supported && (this.journal = new HL(new nL.e, bb, this.manifest.contents, (0, Mb.d)())), this.debug = function() {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2436` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2436)

```diff
-             this.debug.uploadedBytesByKind[ss.kind] = (null !== (ts = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== ts ? ts : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Cs, ss.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[bb.kind] = (null !== (Qb = this.debug.uploadedBytesByKind[bb.kind]) && void 0 !== Qb ? Qb : 0) + bb.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(bb.meta, Lb, bb.bytes), this.pageExi … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2440` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2450) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2440)

```diff
-             if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Cs}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (ks = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${bb.kind} segment: ${Lb}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === bb.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Yb = this.video.uplo … [truncated]
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2451` → after: `L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2461) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2451)

```diff
-             this.stop(`uploads refused: ${ss}`)
+             this.stop(`uploads refused: ${bb}`)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2487` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2497) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2487)

```diff
-             logStats: !0 === Zs.i.getItem("replayLogStats")
+             logStats: !0 === cb.j.getItem("replayLogStats")
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2495` → after: `L2505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2505) · [Before (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2495)

```diff
-           const Cs = null !== (ss = (0, Qs.f)() ? rs.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : Zs.i.getItem("replayPostHogHost");
+           const Lb = null !== (bb = (0, yb.f)() ? ub.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== bb ? bb : cb.j.getItem("replayPostHogHost");
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2501` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2511) · [Before (L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2501)

```diff
-         if (this.ownFpsMonitor = null === Ds ? new ot.d({
+         if (this.ownFpsMonitor = null === wb ? new QQ.b({
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2508` → after: `L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2518) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2508)

```diff
-           }) : null, zs.j.subscribe("sessionReplayLowFps", (ss => {
+           }) : null, fb.i.subscribe("sessionReplayLowFps", (bb => {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2523) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-           })), zs.j.subscribe("sessionReplayStayProgress", (ss => {
+           })), fb.i.subscribe("sessionReplayStayProgress", (bb => {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2515` → after: `L2525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2525) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2515)

```diff
-           })), zs.j.subscribe("sessionReplayGameQuit", (ss => {
+           })), fb.i.subscribe("sessionReplayGameQuit", (bb => {
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2521` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2531) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2521)

```diff
-           })), null !== Cs.currentGame && (this.listStay(Cs.currentGame), zs.j.vx("sessionReplayStayOpened", Cs.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Ds) {
+           })), null !== Lb.currentGame && (this.listStay(Lb.currentGame), fb.i.YF("sessionReplayStayOpened", Lb.currentGame.gameNameWithVariation)), this.start(bb.expiresAtMs), this.dom = null, null !== wb) {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2525-L2526` → after: `L2535-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2535-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2535-L2536) · [Before (L2525-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2525-L2526)

```diff
-           }, this.journal, new ls.b, Cs.dryRun ? null : new ys(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
-           this.dom = ts, (0, WC.c)({
+           }, this.journal, new gb.c, Lb.dryRun ? null : new tb(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
+           this.dom = Qb, (0, hL.e)({
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2539` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2550) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2539)

```diff
-         return null !== (ss = null === (Cs = this.videoConfig) || void 0 === Cs ? void 0 : Cs.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
+         return null !== (bb = null === (Lb = this.videoConfig) || void 0 === Lb ? void 0 : Lb.manifestIntervalMs) && void 0 !== bb ? bb : 3e4
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2560) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Cs ? ts : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Lb ? Qb : {
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2568) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-         }), this.flushTelemetry(), this.listStay(ss), zs.j.vx("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(bb), fb.i.YF("sessionReplayStayOpened", bb.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2579` → after: `L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2590) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2579)

```diff
-         }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(Cs), this.telemetry.attach((0, NC.c)(), (() => {
+         }), Math.max(0, bb - Date.now() - 6e4))), this.pageExit.listen(Lb), this.telemetry.attach((0, ZL.e)(), (() => {
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2582` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2593) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2582)

```diff
-         }), (0, Ps.w)(this.recording));
+         }), (0, Sb.p)(this.recording));
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2584` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2595) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2584)

```diff
-           (0, eC.b)(ss) && this.manifest.flagCurrentGame("hadError")
+           (0, UL.c)(bb) && this.manifest.flagCurrentGame("hadError")
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2588` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2588)

```diff
-         (0, kt.d)((() => {
+         (0, LQ.f)((() => {
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2590` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2590)

```diff
-         }), Cs), null !== this.journal && (0, dC.c)(Cs)
+         }), Lb), null !== this.journal && (0, DL.e)(Lb)
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2595` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2606) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2595)

```diff
-           console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${bb}`), this.debug.stoppedReason = bb, this.lifetime.abort();
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2597` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2608) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2597)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, WC.k)(), this.telemetry.stop(), this.flushTelemetry(), null === (Cs = this.dom) || void 0 === Cs || Cs.cut(), null === (ts = this.dom) || void 0 === ts || ts.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, hL.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (Lb = this.dom) || void 0 === Lb || Lb.cut(), null === (Qb = this.dom) || void 0 === Qb || Qb.close(), this.video.endVideo(), this … [truncated]
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2606` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2617) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2606)

```diff
-         } = this.video.canvasWatch, os = Os.d.getLastColyseusPingMs();
+         } = this.video.canvasWatch, Vb = rb.b.getLastColyseusPingMs();
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2608` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2619) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2608)

```diff
-           canvas: null !== (ss = ts.backing) && void 0 !== ss ? ss : ts.canvas,
+           canvas: null !== (bb = Qb.backing) && void 0 !== bb ? bb : Qb.canvas,
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2682) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-   36499: (ss, Cs, ts) => {
+   36793: (bb, Lb, Qb) => {
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2675` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2685) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2675)

```diff
-       g: () => Os,
+       h: () => Vb,
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2677` → after: `L2687-L2688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2687-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687-L2688) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2677)

```diff
-       l: () => Ps
+       l: () => Hb,
+       p: () => Sb
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2685` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2696) · [Before (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2685)

```diff
-   36492: (ss, Cs, ts) => {
+   36791: (bb, Lb, Qb) => {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687-L2690` → after: `L2698-L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2698-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2698-L2701) · [Before (L2687-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687-L2690)

```diff
-       e: () => Es,
-       h: () => zs,
-       j: () => os,
-       m: () => Os,
+       c: () => Hb,
+       f: () => fb,
+       i: () => Vb,
+       k: () => rb,
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2692` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2703) · [Before (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2692)

```diff
-       s: () => ps,
+       q: () => Ab,
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2694` → after: `L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2705) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2694)

```diff
-       x: () => xs
+       v: () => Fb
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2696` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2707) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2696)

```diff
-     var ks = ts(36499);
+     var Yb = Qb(36793);
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2701` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2712) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2701)

```diff
-       zs = ks.c,
+       fb = Yb.e,
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2709` → after: `L2720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2720) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2709)

```diff
-   8430: (ss, Cs, ts) => {
+   8516: (bb, Lb, Qb) => {
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2711-L2712` → after: `L2722-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2722-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2722-L2723) · [Before (L2711-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2711-L2712)

```diff
-       d: () => Vs,
-       g: () => Gs
+       e: () => Jb,
+       f: () => eb
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2714` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2725) · [Before (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2714)

```diff
-     var ks = ts(8435);
+     var Yb = Qb(8518);
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2760` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2771) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2760)

```diff
-         ts.setUint8(ks, hs), ts.setUint32(ks + 1, this.timeUnits(ss), !0), ts.setUint16(ks + 5, ls(Cs.backingWidth), !0), ts.setUint16(ks + 7, ls(Cs.backingHeight), !0), ts.setUint16(ks + 9, ls(Cs.cssWidth), !0), ts.setUint16(ks + 11, ls(Cs.cssHeight), !0), ts.setUint16(ks + 13,  … [truncated]
+         Qb.setUint8(Yb, mb), Qb.setUint32(Yb + 1, this.timeUnits(bb), !0), Qb.setUint16(Yb + 5, gb(Lb.backingWidth), !0), Qb.setUint16(Yb + 7, gb(Lb.backingHeight), !0), Qb.setUint16(Yb + 9, gb(Lb.cssWidth), !0), Qb.setUint16(Yb + 11, gb(Lb.cssHeight), !0), Qb.setUint16(Yb + 13,  … [truncated]
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2775` → after: `L2786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2786) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2775)

```diff
-         this.view.setUint8(Es, Ds), this.view.setUint32(Es + 1, this.timeUnits(ss), !0), this.view.setUint8(Es + 5, Cs), this.view.setUint8(Es + 6, (ts ? ws : 0) | (ks ? Xs : 0) | (os ? As : 0)), this.length += Ms
+         this.view.setUint8(Hb, wb), this.view.setUint32(Hb + 1, this.timeUnits(bb), !0), this.view.setUint8(Hb + 5, Lb), this.view.setUint8(Hb + 6, (Qb ? ab : 0) | (Yb ? lb : 0) | (Vb ? Nb : 0)), this.length += ib
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2797` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2808) · [Before (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2797)

```diff
-       if (ts < Ps || ts > Es || Cs.getUint32(0, !0) !== os) throw new Error(`Not a version ${Ps}-${Es} replay telemetry chunk`);
+       if (Qb < Sb || Qb > Hb || Lb.getUint32(0, !0) !== Vb) throw new Error(`Not a version ${Sb}-${Hb} replay telemetry chunk`);
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2809-L2811` → after: `L2820-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2820-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2820-L2822) · [Before (L2809-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2809-L2811)

```diff
-       let as = Os;
-       for (; as < ss.byteLength;) {
-         const ss = Cs.getUint8(as);
+       let Kb = rb;
+       for (; Kb < bb.byteLength;) {
+         const bb = Lb.getUint8(Kb);
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2813-L2815` → after: `L2824-L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2824-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2824-L2826) · [Before (L2813-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2813-L2815)

```diff
-           atMs: Gs(as + 1),
-           cpuFrameMs: Cs.getUint16(as + 5, !0) / 100
-         }), as += qs;
+           atMs: eb(Kb + 1),
+           cpuFrameMs: Lb.getUint16(Kb + 5, !0) / 100
+         }), Kb += Xb;
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2818-L2819` → after: `L2829-L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2829-L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2829-L2830) · [Before (L2818-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2818-L2819)

```diff
-           const ss = Cs.getUint16(as + 16, !0),
-             ts = Cs.getUint8(as + 18);
+           const bb = Lb.getUint16(Kb + 16, !0),
+             Qb = Lb.getUint8(Kb + 18);
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2821-L2827` → after: `L2832-L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2832-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2832-L2838) · [Before (L2821-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2821-L2827)

```diff
-             atMs: Gs(as + 1),
-             backingWidth: Cs.getUint16(as + 5, !0),
-             backingHeight: Cs.getUint16(as + 7, !0),
-             cssWidth: Cs.getUint16(as + 9, !0),
-             cssHeight: Cs.getUint16(as + 11, !0),
-             devicePixelRatio: Cs.getUint16(as + 13, !0) / 100,
-             renderer: null !== (Fs = ns[Cs.getUint8(as + 15)]) && void 0 !== Fs ? Fs : "unknown",
+             atMs: eb(Kb + 1),
+             backingWidth: Lb.getUint16(Kb + 5, !0),
+             backingHeight: Lb.getUint16(Kb + 7, !0),
+             cssWidth: Lb.getUint16(Kb + 9, !0),
+             cssHeight: Lb.getUint16(Kb + 11, !0),
+             devicePixelRatio: Lb.getUint16(Kb + 13, !0) / 100,
+             renderer: null !== (pb = zb[Lb.getUint8(Kb + 15)]) && void 0 !== pb ? pb : "unknown",
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2831` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2842) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2831)

```diff
-           }), as += fs
+           }), Kb += Gb
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2835-L2837` → after: `L2846-L2848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2846-L2848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2846-L2848) · [Before (L2835-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2835-L2837)

```diff
-             atMs: Gs(as + 1),
-             event: null !== (Bs = vs[Cs.getUint8(as + 5)]) && void 0 !== Bs ? Bs : "none"
-           }), as += Hs
+             atMs: eb(Kb + 1),
+             event: null !== (Mb = Pb[Lb.getUint8(Kb + 5)]) && void 0 !== Mb ? Mb : "none"
+           }), Kb += Tb
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2839-L2841` → after: `L2850-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2850-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2850-L2852) · [Before (L2839-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2839-L2841)

```diff
-           atMs: Gs(as + 1),
-           bits: Cs.getUint16(as + 5, !0)
-         }), as += Ts;
+           atMs: eb(Kb + 1),
+           bits: Lb.getUint16(Kb + 5, !0)
+         }), Kb += kb;
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2843` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2854) · [Before (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2843)

```diff
-           if (ss !== Ds || !Vs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${as}`);
+           if (bb !== wb || !Jb.inputRecorded) throw new Error(`Unknown replay telemetry record type ${bb} at byte ${Kb}`);
```

#### 189. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2846` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2857) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2846)

```diff
-             const ss = Cs.getUint8(as + 6);
+             const bb = Lb.getUint8(Kb + 6);
```

#### 190. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2848-L2849` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2859-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2859-L2860) · [Before (L2848-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2848-L2849)

```diff
-               atMs: Gs(as + 1),
-               code: null !== (bs = ks.c[Cs.getUint8(as + 5)]) && void 0 !== bs ? bs : ks.c[0],
+               atMs: eb(Kb + 1),
+               code: null !== (ob = Yb.d[Lb.getUint8(Kb + 5)]) && void 0 !== ob ? ob : Yb.d[0],
```
