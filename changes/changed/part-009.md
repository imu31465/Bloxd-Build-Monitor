# Changed — Bundle Modifications Report (Part 009 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `9 / 85` (**355** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L52)

```diff
-                 songBuffer: Rm(mm) ? Um : null
+                 songBuffer: Vm(mm) ? Qm : null
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L67)

```diff
-       return "song" === Fm.get(mm) && (0, xm.j)("userAgentData" in navigator, navigator.userAgent)
+       return "song" === Km.get(mm) && (0, Xm.i)("userAgentData" in navigator, navigator.userAgent)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L106` → after: `L106-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L106-L119) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L106)

```diff
-   8652: (mm, Hm, Um) => {
+   14101: (mm, xm, Qm) => {
+     async function am(mm) {
+       const xm = await fetch(mm, {
+         priority: "low"
+       });
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
+       const Qm = xm.body.getReader();
+       for (; !(await Qm.read()).done;);
+     }
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8598: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L117-L119` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L130-L132) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L117-L119)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L125` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L138) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L125)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L181` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L194) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L181)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L206` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L219) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L206)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L214` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L227) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L214)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L279` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L292) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/137.js#L279)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [135, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   42997: (mm, Hm, Um) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => Bm
+       countDecodesAs: () => em,
+       decodedAudio: () => Fm
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L9-L32) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L8-L11)

```diff
-     var dm = Um(1147),
-       xm = Um(8652),
-       Am = Um(7851);
-     let Dm = null;
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
+     const nm = Om.Howler,
+       gm = new Map;
+     let Ym = 0;
+     const cm = {
+         song: 0,
+         sound: 0
+       },
+       Km = new WeakMap,
+       ym = new WeakSet;
+ 
+     function em(mm, xm) {
+       return Km.set(mm, xm), mm
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L35-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L35-L103) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L14-L31)

```diff
-       var Hm;
-       const Um = xm.howlerOutput.ctx;
-       if (!Um) return;
-       if (null === (Hm = Dm) || void 0 === Hm || Hm.abort(), Dm = null, "hidden" !== document.visibilityState && ("running" === Um.state ? (0, xm.howlerResumed)() : (0, xm.resumeHowler)(), mm()), "running" === Um.state) return;
-       const Bm = new AbortController;
-       Dm = Bm;
-       const Pm = mm => {
-         "running" !== Um.state ? (0, dm.e)(mm.timeStamp, xm.resumeHowler) : Bm.abort()
-       };
-       for (const dm of Am.d) document.addEventListener(dm, Pm, {
-         capture: !0,
-         signal: Bm.signal
-       });
-       Um.addEventListener("statechange", (() => {
-         "running" === Um.state && Bm.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (ym.has(mm)) return;
+       ym.add(mm);
+       const xm = 1 === mm.decodeAudioData.length,
+         Qm = mm.decodeAudioData.bind(mm);
+       mm.decodeAudioData = (mm, am, Xm) => {
+         const Om = mm => {
+           const xm = nm._howls.filter((mm => "loaded" !== mm._state));
+           try {
+             null === am || void 0 === am || am(mm)
+           } finally {
+             const Qm = xm.find((mm => "loaded" === mm._state));
+             void 0 !== Qm && "string" === typeof Qm._src && function(mm, xm, Qm) {
+               var am, Xm;
+               const Om = Qm.length * Qm.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 nm = Km.get(mm);
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L106) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L34)

```diff
-   8652: (mm, Hm, Um) => {
+   8598: (mm, xm, Qm) => {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L117-L119) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L45-L47)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L125) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L53)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L181) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L109)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L206) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L134)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L142` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L214) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L142)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L279) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/138.js#L207)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L3)

```diff
- export const ids = [139];
+ export const ids = [135, 139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L5-L9)

```diff
-   8656: (mm, Hm, Um) => {
-     var dm;
-     ! function() {
-       var xm = function() {
-         this.init()
+   42562: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       recoverAudio: () => gm
+     });
+     var am = Qm(1139),
+       Xm = Qm(8598),
+       Om = Qm(7856);
+     let nm = null;
+ 
+     function gm(mm) {
+       var xm;
+       const Qm = Xm.howlerOutput.ctx;
+       if (!Qm) return;
+       if (null === (xm = nm) || void 0 === xm || xm.abort(), nm = null, "hidden" !== document.visibilityState && ("running" === Qm.state ? (0, Xm.howlerResumed)() : (0, Xm.resumeHowler)(), mm()), "running" === Qm.state) return;
+       const gm = new AbortController;
+       nm = gm;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L11-L163)

```diff
-       xm.prototype = {
-         init: function() {
-           var mm = this || Am;
-           return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, m … [truncated]
-         },
-         volume: function(mm) {
-           var Hm = this || Am;
-           if (mm = parseFloat(mm), Hm.ctx || am(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
-             if (Hm._volume = mm, Hm._muted) return Hm;
-             Hm.usingWebAudio && Hm.masterGain.gain.setValueAtTime(mm, Am.ctx.currentTime);
-             for (var Um = 0; Um < Hm._howls.length; Um++)
-               if (!Hm._howls[Um]._webAudio)
-                 for (var dm = Hm._howls[Um]._getSoundIds(), xm = 0; xm < dm.length; xm++) {
-                   var Dm = Hm._howls[Um]._soundById(dm[xm]);
-                   Dm && Dm._node && (Dm._node.volume = Dm._volume * mm)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const am of Om.f) document.addEventListener(am, Ym, {
+         capture: !0,
+         signal: gm.signal
+       });
+       Qm.addEventListener("statechange", (() => {
+         "running" === Qm.state && gm.abort()
+       }), {
+         signal: gm.signal
+       })
+     }
+   },
+   8598: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Howl: () => Xm.Howl,
+       Howler: () => Xm.Howler,
+       howlerOutput: () => Ym,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L165-L168)

```diff
-       };
-       var Am = new xm,
-         Dm = function(mm) {
-           mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
+       const mm = gm.ctx;
+       if (gm._audioUnlocked || !mm) return;
+       gm.autoUnlock = !1;
+       const xm = mm.createBuffer(1, 1, 22050);
+       gm._scratchBuffer = xm;
+       const Qm = new AbortController;
+       let am = "afterPaint";
+       const Xm = () => {
+           var am;
+           if (gm._audioUnlocked) return;
+           null === (am = gm._autoResume) || void 0 === am || am.call(gm);
+           const Xm = mm.createBufferSource();
+           Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
+             Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L170-L266)

```diff
-       Dm.prototype = {
-         init: function(mm) {
-           var Hm = this;
-           return Am.ctx || am(), Hm._autoplay = mm.autoplay || !1, Hm._format = "string" !== typeof mm.format ? mm.format : [mm.format], Hm._html5 = mm.html5 || !1, Hm._muted = mm.mute || !1, Hm._loop = mm.loop || !1, Hm._pool = mm.pool || 5, Hm._preload = "boolean" !== typeof mm … [truncated]
-             method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
-             headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
-             withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
-           }, Hm._duration = 0, Hm._state = "unloaded", Hm._sounds = [], Hm._endTimers = {}, Hm._queue = [], Hm._playLock = !1, Hm._onend = mm.onend ? [{
-             fn: mm.onend
-           }] : [], Hm._onfade = mm.onfade ? [{
-             fn: mm.onfade
-           }] : [], Hm._onload = mm.onload ? [{
-             fn: mm.onload
-           }] : [], Hm._onloaderror = mm.onloaderror ? [{
-             fn: mm.onloaderror
-           }] : [], Hm._onplayerror = mm.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
+         capture: !0,
+         signal: Qm.signal
+       });
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
+         capture: !0,
+         signal: Qm.signal
+       })
+     });
+     let Pm = 0;
+     const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);
+ 
+     function Jm() {
+       Sm();
+       const {
+         ctx: mm,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L268-L891)

```diff
-           if (!(Lm >= am)) {
-             var Rm = Bm._node;
-             if (Um._webAudio) {
-               var lm = function() {
-                 Um._playLock = !1, km(), Um._refreshBuffer(Bm);
-                 var mm = Bm._muted || Um._muted ? 0 : Bm._volume;
-                 Rm.gain.setValueAtTime(mm, Am.ctx.currentTime), Bm._playStart = Am.ctx.currentTime, "undefined" === typeof Rm.bufferSource.start ? Bm._loop ? Rm.bufferSource.noteGrainOn(0, Lm, 86400) : Rm.bufferSource.noteGrainOn(0, Lm, Fm) : Bm._loop ? Rm.bufferSource.start(0, L … [truncated]
-                   Um._emit("play", Bm._id), Um._loadQueue()
-                 }), 0)
-               };
-               "running" === Am.state && "interrupted" !== Am.ctx.state ? lm() : (Um._playLock = !0, Um.once("resume", lm), Um._clearTimer(Bm._id))
-             } else {
-               var Im = function() {
-                 Rm.currentTime = Lm, Rm.muted = Bm._muted || Um._muted || Am._muted || Rm.muted, Rm.volume = Bm._volume * Am.volume(), Rm.playbackRate = Bm._rate;
-                 try {
-                   var dm = Rm.play();
- ... (608 more removed lines; see GitHub link above)
+           mm.suspend().then(am, am)
+         },
+         wake: Zm
+       } : null
+     }
+ 
+     function Am() {
+       gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
+     }
+ 
+     function Zm() {
+       const mm = gm.ctx;
+       if (mm && "running" !== mm.state) {
+         if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
+         Am(), mm.resume().then(om, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/139.js#L893)

```diff
-     }()
+     }
+ 
+     function km() {
+       "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
+     }
+ 
+     function om() {
+       var mm;
+       gm.state = "running";
+       for (const xm of gm._howls) xm._emit("resume");
+       null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
+     }
+ 
+     function Sm() {
+       var mm;
+       (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L214` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L5-L163) · [Before (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L4-L214)

```diff
-   8672: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
- 
-     function bm(mm) {
-       let {
- ... (195 more removed lines; see GitHub link above)
+   8603: (mm, xm, Qm) => {
+     var am;
+     ! function() {
+       var Xm = function() {
+         this.init()
+       };
+       Xm.prototype = {
+         init: function() {
+           var mm = this || Om;
+           return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, m … [truncated]
+         },
+         volume: function(mm) {
+           var xm = this || Om;
+           if (mm = parseFloat(mm), xm.ctx || Fm(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
+             if (xm._volume = mm, xm._muted) return xm;
+             xm.usingWebAudio && xm.masterGain.gain.setValueAtTime(mm, Om.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L280` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L165-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L165-L782) · [Before (L216-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L216-L280)

```diff
-       }), [Um, ...Hm]);
-       return [Bm, (0, dm.useCallback)((mm => {
-         Pm((Hm => "loaded" === Hm.status ? {
-           status: "loaded",
-           data: mm(Hm.data)
-         } : Hm))
-       }), [])]
-     }
- 
-     function Am(mm, Hm, Um, dm) {
-       return xm(mm, Hm, Um, dm)[0]
-     }
- 
-     function Dm() {
-       for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-       return Hm.some((mm => "error" === mm.status)) ? "error" : Hm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var Om = new Xm,
+         nm = function(mm) {
+           mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       nm.prototype = {
+         init: function(mm) {
+           var xm = this;
+           return Om.ctx || Fm(), xm._autoplay = mm.autoplay || !1, xm._format = "string" !== typeof mm.format ? mm.format : [mm.format], xm._html5 = mm.html5 || !1, xm._muted = mm.mute || !1, xm._loop = mm.loop || !1, xm._pool = mm.pool || 5, xm._preload = "boolean" !== typeof mm … [truncated]
+             method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
+             headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
+             withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
+           }, xm._duration = 0, xm._state = "unloaded", xm._sounds = [], xm._endTimers = {}, xm._queue = [], xm._playLock = !1, xm._onend = mm.onend ? [{
+             fn: mm.onend
+           }] : [], xm._onfade = mm.onfade ? [{
+             fn: mm.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L282-L285` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L784-L789) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L282-L285)

```diff
-         for (let Pm = xm.exec(mm); Pm; Pm = xm.exec(mm)) {
-           const Um = bm(mm, Hm, Pm.index) - Pm.index;
-           if (Pm[0] = Pm[0].slice(Um), Pm.index += Um, Am.push(Pm), !Hm.global) break;
-           xm.lastIndex = Dm(Pm)
+         for (var Om = am._getSoundIds(Qm), nm = 0; nm < Om.length; nm++) {
+           var gm = am._soundById(Om[nm]);
+           if (gm) {
+             if ("number" !== typeof mm) return gm._stereo;
+             gm._stereo = mm, gm._pos = [mm, 0, 0], gm._node && (gm._pannerAttr.panningModel = "equalpower", gm._panner && gm._panner.pan || xm(gm, Xm), "spatial" === Xm ? "undefined" !== typeof gm._panner.positionX ? (gm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L288-L295` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L792-L811) · [Before (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L288-L295)

```diff
-       }(mm, Hm, Um.notAfter) : function(mm, Hm, Um) {
-         const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
-           xm = [];
-         for (let Am = dm.exec(mm); Am; Am = dm.exec(mm))
-           if (!Um || Um(Am)) {
-             if (xm.push(Am), !Hm.global) break;
-             "" === Am[0] && (dm.lastIndex = bm(mm, Hm, dm.lastIndex))
-           } else dm.lastIndex = bm(mm, Hm, Am.index);
+       }, Howl.prototype.pos = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "pos",
+           action: function() {
+             Om.pos(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? 0 : Qm, am = "number" !== typeof am ? -.5 : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._pos;
+           Om._pos = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L297-L505` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L813-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L813-L891) · [Before (L297-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L297-L505)

```diff
-       }(mm, Hm, Um)
-     }
- 
-     function Fm(mm, Hm, Um, dm) {
-       let xm = "",
-         Am = 0;
-       for (const Dm of Lm(mm, Hm, Um)) xm += mm.slice(Am, Dm.index) + dm(Dm), Am = Dm.index + Dm[0].length;
-       return xm + mm.slice(Am)
-     }
- 
-     function hm(mm, Hm, Um) {
-       const dm = [];
-       let xm = 0;
-       for (const Am of Lm(mm, Hm, Um)) dm.push(mm.slice(xm, Am.index)), xm = Am.index + Am[0].length;
-       return [...dm, mm.slice(xm)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "orientation",
+           action: function() {
+             Om.orientation(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? Om._orientation[1] : Qm, am = "number" !== typeof am ? Om._orientation[2] : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._orientation;
+           Om._orientation = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L507-L511` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L893-L894) · [Before (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/140.js#L507-L511)

```diff
-       return dm
-     }
-   },
-   10367: () => {},
-   8670: () => {}
+     }()
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4-L11)

```diff
-   55461: mm => {
-     function Hm(mm) {
-       var Hm = new Error("Cannot find module '" + mm + "'");
-       throw Hm.code = "MODULE_NOT_FOUND", Hm
-     }
-     Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 55461, mm.exports = Hm
-   },
-   55522: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L13-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L6) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L13-L14)

```diff
-       b: () => dm,
-       e: () => xm
+       c: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L20` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L8-L48) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L16-L20)

```diff
-     const dm = "Sends one question to the AI",
-       xm = {
-         title: dm,
-         "data-asks-ai": !0
-       }
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
+ 
+     function em(mm) {
+       let {
+         game: xm,
+         defer: Qm = !1
+       } = mm;
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L22` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L50) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L22)

```diff
-   55439: (mm, Hm, Um) => {
+   10316: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L24` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L52-L56) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L24)

```diff
-       b: () => dm
+       d: () => Vm,
+       h: () => ym,
+       j: () => bm,
+       l: () => Fm,
+       p: () => em
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L2364` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L58-L67) · [Before (L26-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L26-L2364)

```diff
-     const dm = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2323 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(2012),
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(2007),
+       Ym = Qm(1394),
+       cm = Qm(10327),
+       Km = Qm(1375);
+     const ym = (0, am.createContext)(!1);
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2366-L3099` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L69-L71) · [Before (L2366-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L2366-L3099)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
- 
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
- 
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
- 
- 	// Tools
- 	| "Break Speed"
- ... (718 more removed lines; see GitHub link above)
+     function em() {
+       return (0, am.useContext)(ym)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3101-L3102` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L73-L78) · [Before (L3101-L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3101-L3102)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Fm() {
+       const {
+         userContext: mm
+       } = (0, Ym.d)(), [xm] = (0, Xm.j)();
+       return xm.get(cm.n) === cm.k && mm.playerHasRank("developer")
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3104` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L80-L94) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3104)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function bm(mm) {
+       let {
+         to: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return (0, Km.jsxs)(gm.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: xm,
+         children: [(0, Km.jsx)(nm.d, {
+           name: "eye"
+         }), Qm("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3106` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L96-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L96-L139) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3106)

```diff
- 	keepScopeOnShot?: boolean
+     function Vm(mm) {
+       let {
+         name: xm,
+         exitTo: Qm,
+         tabTo: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), [Ym, cm] = Xm("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, Km.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, Km.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, Km.jsx)(nm.d, {
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3108` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L141-L145) · [Before (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3108)

```diff
- 	aimZoomFactor?: number
+     function gm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = (0, Xm.s)((0, am.e)(mm), "monetise");
+       return xm ? `${Qm}&${Om}=${nm}` : Qm
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3110-L3119` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L147-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L147-L162) · [Before (L3110-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3110-L3119)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Ym(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = `${Xm.z.monetise}/${encodeURIComponent(mm)}`;
+       return xm ? `${Qm}?${Om}=${nm}` : Qm
+     }
+     const cm = "/docs/how-to-monetise-your-game"
+   },
+   10283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(715),
+       nm = Qm(1469),
+       gm = Qm(1375);
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3121-L3243` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L164-L189) · [Before (L3121-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3121-L3243)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       let {
+         ccu: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)();
+       return (0, gm.jsxs)("div", {
+         className: Xm()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === xm
+         }),
+         children: [(0, gm.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Qm("studio:liveCcu", {
+           players: null === xm ? "-" : (0, Om.E)(xm)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3245-L3247` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L191-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L191-L223) · [Before (L3245-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3245-L3247)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Xm(mm, xm, Qm, Xm) {
+       let {
+         keepOnReload: Om,
+         keepOnFailedReload: nm = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [gm, Ym] = (0, am.useState)({
+         status: "loading"
+       });
+       (0, am.useEffect)((() => {
+         if (!Qm) return;
+         let xm = !1;
+         return Ym((mm => "loaded" === mm.status && !0 === (null === Om || void 0 === Om ? void 0 : Om(mm.data)) ? mm : {
+           status: "loading"
+         })), mm().then((mm => {
+           xm || Ym({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3249-L4191` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L225-L227) · [Before (L3249-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L3249-L4191)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (927 more removed lines; see GitHub link above)
+     function Om(mm, xm, Qm, am) {
+       return Xm(mm, xm, Qm, am)[0]
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4193-L4454` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L229-L232) · [Before (L4193-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4193-L4454)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function nm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.some((mm => "error" === mm.status)) ? "error" : xm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4456` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L234) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4456)

```diff
-   8660: (mm, Hm, Um) => {
+   8612: (mm, xm, Qm) => {
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4463` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L241-L242) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4463)

```diff
-       c: () => Pm,
+       b: () => Ym,
+       e: () => cm,
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4485` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L263) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4485)

```diff
-       return mm.index > 0 && new RegExp(`[${Hm}]`).test(mm.input[mm.index - 1])
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4493` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L271) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4493)

```diff
-           xm = new RegExp(`[^${Um}](?:${Hm.source})`, `${dm}g`),
+           Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4499` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L277) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4499)

```diff
-           Bm = new RegExp(`(?:${Hm.source})`, `${dm}y`).exec(mm);
+           gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4511` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L289) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4511)

```diff
-         const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
+         const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4538` → after: `L316-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L316-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L316-L439) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4538)

```diff
-       return Um + (Hm.unicode && (null !== (dm = mm.codePointAt(Um)) && void 0 !== dm ? dm : 0) > 65535 ? 2 : 1)
+       return Qm + (xm.unicode && (null !== (am = mm.codePointAt(Qm)) && void 0 !== am ? am : 0) > 65535 ? 2 : 1)
+     }
+   },
+   10231: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => gm,
+       i: () => Om,
+       k: () => Xm
+     });
+     var am = Qm(10159);
+ 
+     function Xm(mm) {
+       return mm.split(" / ").pop()
+     }
+ 
+ ... (108 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4541` → after: `L442-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L442-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L442-L482) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4541)

```diff
-   55507: mm => {
+   10159: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       g: () => Om,
+       j: () => nm,
+       n: () => Xm,
+       q: () => gm,
+       t: () => Km,
+       x: () => Ym
+     });
+     const am = "All Game Categories",
+       Xm = 120,
+       Om = 200,
+       nm = 500;
+ 
+     function gm(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4543-L4544` → after: `L484-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L484-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L484-L507) · [Before (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4543-L4544)

```diff
-       var Hm = new Error("Cannot find module '" + mm + "'");
-       throw Hm.code = "MODULE_NOT_FOUND", Hm
+       let xm = 3735928559,
+         Qm = 1103547991;
+       for (let am = 0; am < mm.length; am++) {
+         const Xm = mm.charCodeAt(am);
+         xm = Math.imul(xm ^ Xm, 2654435761), Qm = Math.imul(Qm ^ Xm, 1597334677)
+       }
+       return xm = Math.imul(xm ^ xm >>> 16, 2246822507) ^ Math.imul(Qm ^ Qm >>> 13, 3266489909), Qm = Math.imul(Qm ^ Qm >>> 16, 2246822507) ^ Math.imul(xm ^ xm >>> 13, 3266489909), (4294967296 * (2097151 & Qm) + (xm >>> 0)).toString(36)
+     }
+ 
+     function Km(mm, xm) {
+       const Qm = new Map;
+       mm.forEach((mm => {
+         Qm.set(mm, [])
+       })), xm.forEach((mm => {
+         var xm;
+         null === (xm = Qm.get(mm.toKey)) || void 0 === xm || xm.push(mm.fromKey)
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4548-L4555` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L510-L511) · [Before (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/141.js#L4548-L4555)

```diff
-   55458: () => {},
-   55496: () => {},
-   55477: () => {},
-   55515: () => {},
-   55492: () => {},
-   55483: () => {},
-   55473: () => {},
-   55500: () => {}
+   10323: () => {},
+   8625: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L4-L17)

```diff
-   8672: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
- 
+   55171: mm => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L47` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L6-L7) · [Before (L19-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L19-L47)

```diff
-       let {
-         game: Hm,
-         defer: Um = !1
-       } = mm;
-       const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
-           defer: Um
-         }),
-         km = void 0 !== am.blurhash;
-       return (0, hm.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
-           loaderType: "Secondary"
-         }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
-           className: xm()("SchematicImage", Fm.k, {
- ... (13 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L52` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L11-L14) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L50-L52)

```diff
-   8666: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => cm
+   55226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       e: () => Xm
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L54-L75` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L16-L35) · [Before (L54-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L54-L75)

```diff
-     Um(8670);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(483),
-       Bm = Um(1299),
-       Pm = Um(780),
-       Lm = Um(1471),
-       Fm = Um(1376),
-       hm = Um(1988),
-       bm = Um(8672),
-       am = Um(1946),
-       km = Um(8679),
-       Rm = Um(1957),
-       lm = Um(1997),
-       Im = Um(3238),
- ... (6 more removed lines; see GitHub link above)
+     const am = "Sends one question to the AI",
+       Xm = {
+         title: am,
+         "data-asks-ai": !0
+       }
+   },
+   55142: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L77-L124` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L37-L41) · [Before (L77-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L77-L124)

```diff
-     function qm() {
-       const {
-         t: mm
-       } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), Um = (0, pm.j)(), xm = (0, dm.useMemo)((() => [...sm.b].sort(((Hm, dm) => {
-         var xm, Am;
-         const Dm = (null !== (xm = (0, pm.b)(dm, Um)) && void 0 !== xm ? xm : 0) - (null !== (Am = (0, pm.b)(Hm, Um)) && void 0 !== Am ? Am : 0);
-         return 0 !== Dm ? Dm : (0, Km.v)(Hm, mm).localeCompare((0, Km.v)(dm, mm))
-       }))), [Um, mm]);
-       return (0, Qm.jsxs)(Qm.Fragment, {
-         children: [(0, Qm.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Qm.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: mm("studio:firstPartyGames")
-           })
-         }), (0, Qm.jsx)(km.e, {
- ... (32 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L126-L238` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L43-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L43-L4454) · [Before (L126-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L126-L238)

```diff
-     function cm() {
-       const {
-         t: mm
-       } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), {
-         userContext: Um,
-         isUserContextUpdating: xm
-       } = (0, Fm.e)(), {
-         isCreating: sm,
-         create: pm
-       } = (0, Im.g)(), [cm, Xm] = (0, dm.useState)(null), [tm, jm] = (0, dm.useState)(null), [Zm, Cm] = (0, dm.useState)(!1);
-       (0, dm.useEffect)((() => {
-         xm || (Cm(!1), hm.d.getPublishedGamePreviews(Um, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (97 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L240` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4456-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4456-L4461) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L240)

```diff
-   8688: (mm, Hm, Um) => {
+   8612: (mm, xm, Qm) => {
+     function am(mm) {
+       return {
+         notAfter: mm
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L243` → after: `L4465-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4465-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4465-L4471) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L243)

```diff
-       i: () => Lm
+       g: () => gm,
+       k: () => am,
+       n: () => Xm,
+       r: () => Om,
+       t: () => nm,
+       v: () => Km,
+       x: () => ym
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L245-L249` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4473-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4473-L4474) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L245-L249)

```diff
-     var dm = Um(780),
-       xm = Um(1471),
-       Am = Um(1822),
-       Dm = Um(2028),
-       Bm = Um(1361);
+     const Xm = am("\\w$."),
+       Om = am("\\w.,");
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L252-L269` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4477) · [Before (L252-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L252-L269)

```diff
-       let {
-         ccu: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), Dm = Um("studio:liveCcu", {
-         players: (0, dm.K)(Hm)
-       });
-       return (0, Bm.jsx)(Am.d, {
-         tooltipInner: Dm,
-         hoverOnly: !0,
-         children: (0, Bm.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": Dm,
-           children: (0, dm.K)(Hm)
- ... (2 more removed lines; see GitHub link above)
+       return xm => Ym(xm, mm)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L273-L289` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4481) · [Before (L273-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L273-L289)

```diff
-       let {
-         thumbnail: Hm,
-         name: Um,
-         ccu: dm = null
-       } = mm;
-       return (0, Bm.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, Bm.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [Hm, null !== dm && (0, Bm.jsx)(Pm, {
-             ccu: dm
-           })]
-         }), (0, Bm.jsx)("span", {
-           className: "StudioTableGameName",
-           children: Um
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return xm => !mm.test(xm.input.slice(0, xm.index))
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L292-L300` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4484-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4484-L4485) · [Before (L292-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L292-L300)

```diff
-     function Fm(mm) {
-       let {
-         game: Hm
-       } = mm;
-       return (0, Bm.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Dm.r)(Hm),
-         alt: ""
-       })
+     function Ym(mm, xm) {
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L313-L335` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4543-L4544) · [Before (L313-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L313-L335)

```diff
-       let {
-         columns: Hm,
-         rows: Um,
-         getRowKey: xm,
-         renderRow: Bm,
-         className: Pm,
-         style: Lm
-       } = mm;
-       return (0, Dm.jsxs)("table", {
-         className: Am()("Table", Pm),
-         style: Lm,
-         children: [(0, Dm.jsx)("thead", {
-           children: (0, Dm.jsx)("tr", {
-             children: Hm.map((mm => (0, Dm.jsx)("th", {
-               children: mm.header
-             }, mm.key)))
- ... (7 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L338` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4548-L4555) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/142.js#L338)

```diff
-   8670: () => {}
+   55167: () => {},
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L10-L16)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L24-L25)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L31)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L34)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L38)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L50)

```diff
-   10382: (mm, Hm, Um) => {
+   8616: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L54-L55` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L54-L58) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L54-L55)

```diff
-     Um(8670);
-     var dm = Um(50),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(454),
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L57-L148` → after: `L60-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L60-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L60-L75) · [Before (L57-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L57-L148)

```diff
-       Am = Um.n(xm),
-       Dm = Um(483),
-       Bm = Um(10380),
-       Pm = Um(1299),
-       Lm = Um(780),
-       Fm = Um(1291),
-       hm = Um(1471),
-       bm = Um(1988),
-       am = Um(7164),
-       km = Um(1376),
-       Rm = Um(8672),
-       lm = Um(3420),
-       Im = Um(3757),
-       Nm = Um(1946),
-       sm = Um(7689),
-       pm = Um(8679),
- ... (76 more removed lines; see GitHub link above)
+       Ym = Qm(715),
+       cm = Qm(1469),
+       Km = Qm(1394),
+       ym = Qm(1994),
+       em = Qm(8632),
+       Fm = Qm(1934),
+       bm = Qm(8636),
+       Vm = Qm(1949),
+       Dm = Qm(2007),
+       um = Qm(3213),
+       Pm = Qm(1835),
+       tm = Qm(1312),
+       Jm = Qm(5298),
+       Am = Qm(8645),
+       Zm = Qm(2033),
+       km = Qm(1375);
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L154-L260` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L80-L85) · [Before (L154-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L154-L260)

```diff
-       } = (0, hm.I)(), xm = (0, Km.useNavigatePreserveSearch)(), {
-         userContext: Am,
-         isUserContextUpdating: tm
-       } = (0, km.e)(), um = (0, qm.j)(), [rm, gm] = (0, Qm.n)(), ym = (Em = rm.get(om), Cm.some((mm => mm.scope === Em)) ? Em : Jm);
-       var Em;
-       const Vm = function(mm) {
-           return Dm.ib.includes(mm) ? mm : null
-         }(rm.get(zm)),
-         Wm = (0, Qm.f)(rm.get(Qm.e)),
-         [Om, fm] = (0, dm.useState)(null),
-         [Gm, wm] = (0, dm.useState)(!1);
- 
-       function Ym(mm) {
-         gm((Hm => {
-           (0, Qm.j)(Hm, om, mm.scope === Jm ? null : mm.scope), (0, Qm.j)(Hm, zm, mm.category), (0, Qm.l)(Hm, mm.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), Qm = (0, Jm.k)(), Xm = (0, am.useMemo)((() => [...tm.d].sort(((xm, am) => {
+         var Xm, Om;
+         const nm = (null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0) - (null !== (Om = (0, Jm.b)(xm, Qm)) && void 0 !== Om ? Om : 0);
+         return 0 !== nm ? nm : (0, Zm.q)(xm, mm).localeCompare((0, Zm.q)(am, mm))
+       }))), [Qm, mm]);
+       return (0, km.jsxs)(km.Fragment, {
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L265-L360` → after: `L90-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L90-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L90-L105) · [Before (L265-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L265-L360)

```diff
-             children: Um("studio:leaderboard")
-           })
-         }), (0, Zm.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!HH && (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardBanner")
-           }), HH && (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardDormantBanner")
-           }), (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardMetricsBanner", {
-               days: Dm.pb
-             })
-           })]
-         }), im && (0, Zm.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: Cm.map((mm => (0, Zm.jsx)(Nm.X, {
- ... (80 more removed lines; see GitHub link above)
+             children: mm("studio:firstPartyGames")
+           })
+         }), (0, km.jsx)(bm.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: mm("general:game")
+           }, {
+             key: "ccu",
+             header: mm("studio:metricCcu")
+           }],
+           rows: Xm,
+           getRowKey: mm => mm,
+           renderRow: am => {
+             var Xm;
+             return (0, km.jsxs)("tr", {
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L362-L363` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L107-L108) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L362-L363)

```diff
-               onClick: Hm => {
-                 null === Hm.target.closest(`[${Im.e}]`) && xm(mm.url)
+               onClick: () => {
+                 xm((0, Zm.s)((0, gm.h)(am, !0)))
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L365-L366` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L110-L116) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L365-L366)

```diff
-               children: [(0, Zm.jsx)(Tm, {
-                 position: mm.position
+               children: [(0, km.jsx)("td", {
+                 children: (0, km.jsx)(Am.f, {
+                   thumbnail: (0, km.jsx)(Am.c, {
+                     game: am
+                   }),
+                   name: (0, Zm.q)(am, mm)
+                 })
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L368-L388` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L118) · [Before (L368-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L368-L388)

```diff
-                 children: (0, Zm.jsx)(Xm.i, {
-                   thumbnail: mm.thumbnail,
-                   name: mm.name,
-                   ccu: HH ? null : mm.ccu
-                 })
-               }), (0, Zm.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === mm.owner && "-", null !== mm.owner && (0, Zm.jsx)(lm.e, {
-                   playerSocialPreview: mm.owner,
-                   showLocation: !1
-                 })]
-               }), null === Vm && (0, Zm.jsx)("td", {
-                 children: (0, Dm.yb)(mm.category)
-               }), im && (0, Zm.jsx)(Sm, {
-                 discoverability: mm.discoverability
-               }), (0, Zm.jsx)(em, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, Ym.E)(null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0)
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L406-L421` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L125-L126) · [Before (L406-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L406-L421)

```diff
-   },
-   8688: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Fm,
-       i: () => Lm
-     });
-     var dm = Um(780),
-       xm = Um(1471),
-       Am = Um(1822),
-       Dm = Um(2028),
-       Bm = Um(1361);
- 
-     function Pm(mm) {
-       let {
-         ccu: Hm
-       } = mm;
+ 
+     function Sm() {
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L424-L425` → after: `L129-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L129-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L129-L258) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L424-L425)

```diff
-       } = (0, xm.I)(), Dm = Um("studio:liveCcu", {
-         players: (0, dm.K)(Hm)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: Xm
+       } = (0, Km.d)(), {
+         isCreating: tm,
+         create: Jm
+       } = (0, um.h)(), [Sm, Tm] = (0, am.useState)(null), [rm, dm] = (0, am.useState)(null), [sm, Gm] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         Xm || (Gm(!1), ym.b.getPublishedGamePreviews(Qm, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (114 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L427` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L260) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L427)

```diff
-       return (0, Bm.jsx)(Am.d, {
+       return (0, gm.jsx)(Om.g, {
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L434` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L267) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L434)

```diff
-           children: (0, dm.K)(Hm)
+           children: (0, am.E)(xm)
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L465` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L298) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L465)

```diff
-         src: (0, Dm.r)(Hm),
+         src: (0, nm.o)(xm),
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L470` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L303) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L470)

```diff
-   10385: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L472-L474` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L305) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L472-L474)

```diff
-       e: () => hm,
-       f: () => Fm,
-       h: () => Lm
+       c: () => gm
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L476-L551` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L307-L308) · [Before (L476-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L476-L551)

```diff
-     var dm = Um(10380),
-       xm = Um(780),
-       Am = Um(1471),
-       Dm = Um(4911),
-       Bm = Um(1822),
-       Pm = Um(1361);
- 
-     function Lm(mm) {
-       const Hm = (0, dm.d)(mm);
-       return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
-         minimumFractionDigits: Hm,
-         maximumFractionDigits: Hm
-       })
-     }
-     const Fm = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L310) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L553)

```diff
-       Dm = Um(1361);
+       nm = Qm(1375);
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L581-L612` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L338) · [Before (L581-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/143.js#L581-L612)

```diff
-   10380: (mm, Hm, Um) => {
-     function dm(mm) {
-       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
-     }
- 
-     function xm(mm) {
-       const {
-         earningsPerPlayer_total: Hm,
-         earningsPerPlayer_superGems: Um,
-         earningsPerPlayer_memberCores: dm
-       } = mm;
-       return void 0 === Hm || void 0 === Um || void 0 === dm ? null : {
-         total: Hm,
-         superGems: Um,
-         memberCores: dm
-       }
- ... (16 more removed lines; see GitHub link above)
+   8625: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L10-L16)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L24-L25)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L31)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L34)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L38)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L50-L52)

```diff
-   40041: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => bm
+   10343: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L54-L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L54-L56) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L54-L55)

```diff
-     var dm = Um(1544),
-       xm = Um(1319),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L57-L72` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L58-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L58-L100) · [Before (L57-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L57-L72)

```diff
-       Dm = Um(1972),
-       Bm = Um(1968),
-       Pm = Um(2923),
-       Lm = Um(2660),
-       Fm = Um(1361);
- 
-     function hm(mm) {
-       return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
-         ...mm,
-         style: {
-           ...mm.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : mm)) : mm
-     }
+       nm = Qm(454),
+       gm = Qm(10335),
+       Ym = Qm(1319),
+       cm = Qm(715),
+       Km = Qm(1312),
+       ym = Qm(1469),
+       em = Qm(1994),
+       Fm = Qm(7186),
+       bm = Qm(1394),
+       Vm = Qm(8632),
+       Dm = Qm(3392),
+       um = Qm(3780),
+       Pm = Qm(1934),
+       tm = Qm(7715),
+       Jm = Qm(8636),
+       Am = Qm(1949),
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L77-L82` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L104) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L77-L82)

```diff
-         title: xm,
-         buttonText: bm,
-         onClick: am,
-         analyticsClick: km,
-         touchPressOn: Rm,
-         compact: lm = !1
+         position: xm
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L84-L87` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L106-L110) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L84-L87)

```diff
-       return (0, Fm.jsxs)(dm.d, {
-         level: 2,
-         className: Am()("ShopHyperOffer", {
-           Compact: lm
+       const Qm = rm.b[xm];
+       return (0, sm.jsxs)("td", {
+         className: Om()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Qm,
+           [`StudioLeaderboardTopPosition${xm}`]: void 0 !== Qm
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L112-L116) · [Before (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L89-L106)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Dm.getAnalyticsClickAttributes)(km),
-         ...Rm ? (0, Bm.e)(am, Rm) : {
-           onClick: am
-         },
-         children: [(0, Fm.jsx)(Pm.b, {
-           className: "ShopHyperOfferLogo"
-         }), (0, Fm.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, Fm.jsx)(Lm.d, {
-             text: null !== (Hm = hm(xm)) && void 0 !== Hm ? Hm : ""
-           })
-         }), !lm && void 0 !== bm && (0, Fm.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, Fm.jsx)(Lm.d, {
-             text: null !== (Um = hm(bm)) && void 0 !== Um ? Um : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Qm && (0, sm.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Qm,
+           alt: ""
+         }), xm]
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L121-L126` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L122) · [Before (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L121-L126)

```diff
-         columns: Hm,
-         rows: Um,
-         getRowKey: xm,
-         renderRow: Bm,
-         className: Pm,
-         style: Lm
+         discoverability: xm
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L128-L140` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L124-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L124-L135) · [Before (L128-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L128-L140)

```diff
-       return (0, Dm.jsxs)("table", {
-         className: Am()("Table", Pm),
-         style: Lm,
-         children: [(0, Dm.jsx)("thead", {
-           children: (0, Dm.jsx)("tr", {
-             children: Hm.map((mm => (0, Dm.jsx)("th", {
-               children: mm.header
-             }, mm.key)))
-           })
-         }), (0, Dm.jsx)("tbody", {
-           children: Um.map(((mm, Hm) => (0, Dm.jsx)(dm.Fragment, {
-             children: Bm(mm, Hm)
-           }, xm(mm))))
+       const {
+         playsPerDay: Qm,
+         avgPlaytimeMinutes: Xm,
+         retention: Om
+       } = null === xm ? wm : (0, Fm.m)(xm);
+       return (0, sm.jsxs)(am.Fragment, {
+         children: [(0, sm.jsx)("td", {
+           children: null !== Qm ? (0, Fm.d)(Qm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Xm ? (0, Fm.f)(Xm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Om ? (0, Fm.j)(Om) : "-"
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L242-L244` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L142) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L242-L244)

```diff
-         place: Hm,
-         hidden: Um = !1,
-         children: dm
+         discoverability: xm
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L246-L258` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L144-L146) · [Before (L246-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L246-L258)

```diff
-       return "OverHotbar" !== Hm ? (0, Dm.jsx)("div", {
-         className: xm()("ClientGameCentreSlot", Hm, {
-           Hidden: Um
-         }),
-         children: dm
-       }) : (0, Dm.jsx)(Am.c, {
-         children: (0, Dm.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Dm.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: dm
-           })
-         })
+       return (0, sm.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === xm || void 0 === xm ? void 0 : xm.engagementScore) ? (0, cm.E)(Math.round(xm.engagementScore)) : "-"
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L409` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L154-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L154-L173) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L409)

```diff
-       } = (0, qm.I)(), [Bm, Pm] = (0, dm.useState)(!1), [Lm, Fm] = (0, dm.useState)(!1), hm = xm && "open" === (null === mm || void 0 === mm ? void 0 : mm[0]) ? mm[1] : null, bm = xm && "pending" === (null === mm || void 0 === mm ? void 0 : mm[0]);
+       } = (0, ym.A)(), Xm = (0, Zm.useNavigatePreserveSearch)(), {
+         userContext: Om,
+         isUserContextUpdating: rm
+       } = (0, bm.d)(), wm = (0, om.k)(), [pm, lm] = (0, km.p)(), Mm = (im = pm.get(hm), Gm.some((mm => mm.scope === im)) ? im : Nm);
+       var im;
+       const Wm = function(mm) {
+           return nm.hb.includes(mm) ? mm : null
+         }(pm.get(Um)),
+         jm = (0, km.h)(pm.get(km.e)),
+         [qm, zm] = (0, am.useState)(null),
+         [Lm, Cm] = (0, am.useState)(!1);
+ 
+       function Rm(mm) {
+         lm((xm => {
+           (0, km.j)(xm, hm, mm.scope === Nm ? null : mm.scope), (0, km.j)(xm, Um, mm.category), (0, km.m)(xm, mm.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L411-L425` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L175-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L175-L196) · [Before (L411-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L411-L425)

```diff
-         if (!xm) return;
-         Hm.showAddMap(!0);
-         const mm = setInterval((() => {
-           Hm.showAddMap(!0)
-         }), gm);
-         return () => {
-           clearInterval(mm), Hm.showAddMap(!1)
-         }
-       }), [xm, Hm]), (0, dm.useEffect)((() => {
-         if (!Lm) return;
-         const mm = setTimeout((() => {
-           Fm(!1)
-         }), nm.e);
-         return () => {
-           clearTimeout(mm)
+         if (rm) return;
+         let mm = !1;
+         return zm(null), Cm(!1), em.b.getPublishedGamePreviews(Om, {
+           searchQuery: null,
+           pageNumber: jm,
+           pageSize: fm,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Wm ? [Wm] : [],
+           upAndComing: !1,
+           dormantGames: xx,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: mx ? Km.d : void 0,
+           includeOwners: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L427-L473` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L198-L253) · [Before (L427-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L427-L473)

```diff
-       }), [Lm, mm]);
-       const am = bm || void 0 !== mm && null !== mm && "open" !== mm[0];
-       (0, dm.useEffect)((() => {
-         am && Lm && Fm(!1)
-       }), [am, Lm]), (0, dm.useEffect)((() => {
-         null === hm && Pm(!1)
-       }), [hm]);
-       return {
-         maps: hm,
-         adding: bm || Lm,
-         pickerOpen: Bm && null !== hm,
-         pressAdd: () => {
-           (0, om.e)({
-             id: "map_vote.add_map"
-           }), Pm(!0)
-         },
- ... (31 more removed lines; see GitHub link above)
+       }), [rm, mx, xx, Wm, jm, Om]);
+       const Qx = null !== (mm = null === qm || void 0 === qm ? void 0 : qm.results) && void 0 !== mm ? mm : null,
+         ax = function(mm, xm, Qm) {
+           const [Xm, Om] = (0, am.useState)({}), nm = Qm ? (null !== mm && void 0 !== mm ? mm : []).flatMap((mm => "firstPartyGame" === mm.type ? [(0, Ym.h)(mm.gameNameWithVariation, !0)] : [])).join(",") : "", gm = (0, am.useMemo)((() => "" === nm ? [] : nm.split(",")), [nm]);
+           return (0, am.useEffect)((() => {
+             if (0 === gm.length) return void Om({});
+             let mm = !1;
+             return em.b.getGamesByAnalyticsIds(xm, gm).then((xm => {
+               mm || Om(xm)
+             })).catch((mm => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", mm)
+             })), () => {
+               mm = !0
+             }
+           }), [gm, xm]), Xm
+         }(Qx, Om, Hm),
+ ... (40 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L475-L486` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L255-L258) · [Before (L475-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L475-L486)

```diff
-         }
-       }
-     }
- 
-     function Om(mm) {
-       let {
-         name: Hm,
-         src: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, qm.I)();
+         }(Qx, wm, ax, (jm - 1) * fm, Qm) : [],
+         Ox = !Lm && null === qm,
+         nx = !Ox && !Lm && 0 === Xx.length,
+         gx = null !== (xm = null === qm || void 0 === qm ? void 0 : qm.totalPages) && void 0 !== xm ? xm : 1;
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L488-L497` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L260-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L260-L402) · [Before (L488-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L488-L497)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, rm.jsx)("img", {
-           alt: "",
-           src: Um
-         }), (0, rm.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: Hm
-         }), (0, rm.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: dm("mapPick:confirmText")
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, sm.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, sm.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Qm("studio:leaderboard")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardBanner")
+           }), xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardDormantBanner")
+           }), (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardMetricsBanner", {
+               days: nm.qb
+ ... (127 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L504-L516` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L420) · [Before (L504-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L504-L516)

```diff
-         price: Hm
-       } = mm;
-       return (0, rm.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, rm.jsx)(Jm.g, {}), Hm]
-       })
-     }
- 
-     function Gm(mm) {
-       let {
-         adding: Hm,
-         price: Um,
-         onOpen: dm
+         ccu: xm
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L520-L530` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L424-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L424-L435) · [Before (L520-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L520-L530)

```diff
-       } = (0, qm.I)();
-       return (0, rm.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: Hm,
-         ...(0, cm.e)(dm, "pointerup"),
-         children: [(0, rm.jsx)(Pm.d, {
-           name: "plus"
-         }), xm(Hm ? "mapPick:adding" : "mapPick:addMapShort"), !Hm && (0, rm.jsx)(fm, {
-           price: Um
-         })]
+       } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
+         players: (0, am.E)(xm)
+       });
+       return (0, gm.jsx)(Om.g, {
+         tooltipInner: nm,
+         hoverOnly: !0,
+         children: (0, gm.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": nm,
+           children: (0, am.E)(xm)
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L539` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L441-L443) · [Before (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L536-L539)

```diff
-         maps: Hm,
-         imageDir: Um,
-         onPick: dm,
-         onBack: xm
+         thumbnail: xm,
+         name: Qm,
+         ccu: am = null
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L545` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L446) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L545)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L547-L557` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L448-L450) · [Before (L547-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L547-L557)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, rm.jsx)("span", {
-             className: "MapVoteTitle",
-             children: Am("mapPick:pickTitle")
-           }), (0, rm.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, cm.e)(xm, "pointerup"),
-             children: [(0, rm.jsx)(Pm.d, {
-               name: "arrow-left"
-             }), Am("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [xm, null !== am && (0, gm.jsx)(Ym, {
+             ccu: am
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L599` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L453) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L599)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L608` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L461) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L608)

```diff
-         addedBy: Um
+         game: xm
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L610-L622` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L463-L466) · [Before (L610-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L610-L622)

```diff
-       const {
-         t: dm
-       } = (0, qm.I)(), xm = null === (Hm = (0, Qm.h)("players").byId[Um]) || void 0 === Hm ? void 0 : Hm.name, Am = xm ? dm("mapPick:addedBy", {
-         player: (0, em.f)(xm, um.gameBridge.latest("hiddenPlayerNames"))
-       }) : dm("mapPick:addedTag");
-       return (0, rm.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, rm.jsx)(Pm.d, {
-           name: "plus"
-         }), (0, rm.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: Am
-         })]
+       return (0, gm.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, nm.o)(xm),
+         alt: ""
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L625-L632` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L469-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L469-L481) · [Before (L625-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L625-L632)

```diff
-     var mH = Um(66173);
-     const HH = "mapVoteStrip",
-       UH = 8;
- 
-     function dH() {
-       const mm = (0, sm.t)();
-       return 1 === mm.length && mm[0] === HH && ((0, sm.u)(HH), !0)
-     }
+   },
+   10351: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => ym,
+       g: () => Km,
+       i: () => cm
+     });
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L635-L800` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L484-L487) · [Before (L635-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L635-L800)

```diff
-       var Hm, Um, xm, bm, km;
-       let {
-         maps: sm,
-         myVoteWeight: Qm,
-         votes: jm,
-         imageDir: Zm,
-         mutationLabel: Cm,
-         className: nm,
-         mapAdd: zm
-       } = mm;
-       const {
-         t: Jm
-       } = (0, qm.I)(), um = Qm > 1, em = (0, Fm.f)(), Sm = !um && em, [gm, Om] = (0, dm.useState)(null), fm = (0, Nm.h)(Xm.d, jm.getView()), {
-         isTouchScreen: Ym,
-         loadingOverlayVisible: im
-       } = (0, Mm.l)(["isTouchScreen", "loadingOverlayVisible"]), UH = (0, Km.n)().length > 0, xH = (0, mH.h)(gm, Ym), DH = function() {
- ... (150 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L806-L813` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L500) · [Before (L806-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L806-L813)

```diff
-         map: Hm,
-         chance: Um,
-         mine: xm,
-         onVote: Dm,
-         showHeads: Bm,
-         imageDir: Lm,
-         mutationLabel: Fm,
-         addShown: hm
+         earnings: xm
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L817-L869` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L504-L511) · [Before (L817-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L817-L869)

```diff
-       } = (0, qm.I)(), [Rm, lm, Im, , Nm, , , sm, pm, Mm] = Hm, [Km, Qm] = (0, dm.useState)(!1);
-       return (0, rm.jsxs)(am.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: Am()("MapVoteCard", {
-           Mine: xm
-         }),
-         "aria-pressed": xm,
-         ...(0, cm.e)((() => {
-           xm || Dm(Rm)
-         }), "pointerup"),
-         children: [(0, rm.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== pm && (0, rm.jsx)(bm.c, {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L871-L886` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L513-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L513-L531) · [Before (L871-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L871-L886)

```diff
-           className: "MapVoteCardBar",
-           children: (0, rm.jsx)("i", {
-             style: {
-               width: `${Um}%`
-             }
-           })
-         }), (0, rm.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [Bm && (0, rm.jsx)(DH, {
-             voters: sm
-           }), (0, rm.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: km("clientGameLobby:chance", {
-               percent: Um
-             })
-           })]
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+             const Om = Qm(`creatorMonetise:earningsPerPlayer_${am}`),
+               nm = cm(xm[am]);
+             return (0, Ym.jsx)(gm.g, {
+               tooltipInner: Om,
+               hoverOnly: !0,
+               children: (0, Ym.jsxs)("span", {
+                 className: "StudioLeaderboardEarningsPart",
+                 role: "img",
+                 "aria-label": `${Om}: ${nm}`,
+                 children: [Xm, nm]
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L890-L905` → after: `L535-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L535-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L535-L543) · [Before (L890-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L890-L905)

```diff
- 
-     function DH(mm) {
-       let {
-         voters: Hm
-       } = mm;
-       const Um = (0, Qm.h)("players");
-       return (0, rm.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: Hm.slice(0, UH).map((mm => {
-           var Hm;
-           const dm = null === (Hm = Um.byId[mm]) || void 0 === Hm ? void 0 : Hm.cosmetics;
-           return dm && (0, rm.jsx)(km.c, {
-             cosmetics: dm
-           }, mm)
-         }))
-       })
+   },
+   10123: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = {
+       1: Qm(10127),
+       2: Qm(10129),
+       3: Qm(10137)
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L908` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L546) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L908)

```diff
-   66127: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L910-L912` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L548) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L910-L912)

```diff
-       k: () => am,
-       d: () => Rm,
-       g: () => km
+       c: () => gm
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L914` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L550-L551) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L914)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L916-L971` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L553) · [Before (L916-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L916-L971)

```diff
-       Am = Um(1844),
-       Dm = Um(1544),
-       Bm = Um(1946),
-       Pm = Um(7639),
-       Lm = Um(8679),
-       Fm = Um(5e3),
-       hm = Um(66132),
-       bm = Um(1361);
- 
-     function am(mm) {
-       let {
-         titleId: Hm,
-         title: Um,
-         meta: dm,
-         leading: Lm,
-         className: hm,
- ... (40 more removed lines; see GitHub link above)
+       nm = Qm(1375);
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1016-L1020` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L564-L565) · [Before (L1016-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1016-L1020)

```diff
-       return (0, bm.jsxs)("tr", {
-         className: xm()({
-           Mine: dm,
-           Dead: Am
-         }),
+       return (0, nm.jsxs)("table", {
+         className: Om()("Table", Ym),
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1022-L1033` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L567-L571) · [Before (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1022-L1033)

```diff
-         children: [(0, bm.jsx)("td", {
-           children: (0, bm.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [Bm, (0, bm.jsx)(hm.e, {
-               playerId: Hm
-             }), (0, bm.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: Um
-             }), Pm && (0, bm.jsx)("small", {
-               className: "MatchBoardNote",
-               children: Pm
-             })]
+         children: [(0, nm.jsx)("thead", {
+           children: (0, nm.jsx)("tr", {
+             children: xm.map((mm => (0, nm.jsx)("th", {
+               children: mm.header
+             }, mm.key)))
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1035-L1081` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L573-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L573-L576) · [Before (L1035-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1035-L1081)

```diff
-         }), Dm.map(((mm, Hm) => (0, bm.jsx)("td", {
-           children: mm
-         }, Hm)))]
-       })
-     }
-   },
-   66209: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Lm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1361);
-     const Bm = 19,
-       Pm = 2 * Math.PI * Bm;
- ... (31 more removed lines; see GitHub link above)
+         }), (0, nm.jsx)("tbody", {
+           children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
+             children: gm(mm, xm)
+           }, Xm(mm))))
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1086-L1095` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L581) · [Before (L1086-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1086-L1095)

```diff
-   66206: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Pm
-     });
-     var dm = Um(1844),
-       xm = Um(1544),
-       Am = Um(66209),
-       Dm = Um(66132),
-       Bm = Um(1361);
- 
+   10335: (mm, xm, Qm) => {
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1097-L1135` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L583) · [Before (L1097-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1097-L1135)

```diff
-       let {
-         killerId: Hm,
-         eyebrow: Um,
-         title: Pm,
-         detail: Lm,
-         state: Fm
-       } = mm;
-       return (0, Bm.jsxs)(xm.d, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== Hm && (0, Bm.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Bm.jsx)(Dm.e, {
-             playerId: Hm
-           })
- ... (23 more removed lines; see GitHub link above)
+       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1146-L1152` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L587-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L587-L596) · [Before (L1146-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1146-L1152)

```diff
-       (0, dm.useEffect)((() => {
-         if (!mm) return;
-         const Hm = (0, xm.M)(xm.F);
-         return () => {
-           Hm(), (0, xm.n)()
-         }
-       }), [mm])
+       const {
+         earningsPerPlayer_total: xm,
+         earningsPerPlayer_superGems: Qm,
+         earningsPerPlayer_memberCores: am
+       } = mm;
+       return void 0 === xm || void 0 === Qm || void 0 === am ? null : {
+         total: xm,
+         superGems: Qm,
+         memberCores: am
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1158-L1177` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L600-L601) · [Before (L1158-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1158-L1177)

```diff
-       f: () => Dm
-     });
-     var dm = Um(50);
-     const xm = 3e3;
- 
-     function Am(mm, Hm) {
-       return mm >= Hm - xm
-     }
- 
-     function Dm(mm, Hm) {
-       var Um;
-       const xm = (0, dm.useRef)(performance.now()),
-         Dm = (0, dm.useRef)(Hm);
-       !Hm && Dm.current && (xm.current = performance.now()), Dm.current = Hm;
-       const Bm = (0, dm.useRef)(null);
-       return mm && Am(mm.at, xm.current) && (Bm.current = {
- ... (4 more removed lines; see GitHub link above)
+       h: () => Xm
+     })
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1179-L1192` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L603-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L603-L605) · [Before (L1179-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1179-L1192)

```diff
-   66178: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
-     });
-     var dm = Um(66165);
-     const xm = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function Am(mm, Hm) {
-       (0, dm.d)(null === Hm ? null : mm, Hm, xm)
-     }
+   8625: () => {},
+   10127: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1194-L1210` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L607-L608) · [Before (L1194-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1194-L1210)

```diff
-   66190: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm
-     });
-     var dm = Um(50);
- 
-     function xm(mm) {
-       const [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0);
-       (0, dm.useEffect)((() => {
-         const Hm = mm - performance.now();
-         if (0 === mm || Hm <= 0) return;
-         const dm = window.setTimeout(Um, Math.ceil(Hm));
-         return () => {
-           window.clearTimeout(dm)
-         }
-       }), [mm, Hm])
- ... (1 more removed lines; see GitHub link above)
+   10129: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1212-L1228` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L610-L611) · [Before (L1212-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/144.js#L1212-L1228)

```diff
-   66119: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Am,
-       e: () => Dm,
-       g: () => dm,
-       i: () => xm
-     });
-     const dm = "lobbyMapVote";
- 
-     function xm(mm, Hm) {
-       const Um = mm.reduce(((mm, Hm) => mm + Hm[5]), 0);
-       return 0 === Um ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[Hm][5] / Um * 100)
-     }
-     const Am = "lobbyMapAdd",
-       Dm = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   10137: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 150];
+ export const ids = [145];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L4-L6)

```diff
-   39672: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CreateCustomLobby: () => nm
+   8632: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L8-L12)

```diff
-     var dm = Um(1544),
-       xm = (Um(39679), Um(8729)),
-       Am = Um(50),
-       Dm = Um(2317),
-       Bm = Um(1319),
+     var am = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L10-L16) · [Before (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L14-L35)

```diff
-       Lm = Um(5958),
-       Fm = Um(1385),
-       hm = Um(1478),
-       bm = Um(3240),
-       am = Um(1946),
-       km = Um(39687),
-       Rm = Um(1471),
-       lm = Um(115),
-       Im = Um(1997),
-       Nm = Um(14),
-       sm = Um(1953),
-       pm = Um(469),
-       Mm = Um(8708),
-       Km = Um(121),
-       Qm = Um(793),
-       qm = Um(780),
- ... (6 more removed lines; see GitHub link above)
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L40-L42` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L20-L21) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L40-L42)

```diff
-         gameNameWithVariation: om,
-         close: zm,
-         initialDefaultGamemode: Jm
+         game: xm,
+         defer: Qm = !1
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L44-L103` → after: `L23-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L23-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L23-L61) · [Before (L44-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L44-L103)

```diff
-       const {
-         t: um
-       } = (0, Rm.I)(), Tm = (0, Im.useNavigatePreserveSearch)(), [em, Sm] = (0, Am.useState)("Enter"), [rm, gm] = (0, Am.useState)(""), ym = Am.useRef(null), Em = null === (Hm = Km.b[om]) || void 0 === Hm ? void 0 : Hm.showWorldsInsteadOfCustomLobbies, Vm = Em ? 1 : null === (Um  … [truncated]
-       Jm || (Jm = "classic_creative" === om || "classic_creativeFlat" === om ? "creative" : "classic" === om ? "peaceful" : "survival");
-       const fm = {
-         baseOptions: {
-           gameNameWithVariation: Em ? "classic" : om,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (44 more removed lines; see GitHub link above)
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
+           defer: Qm
+         }),
+         bm = void 0 !== Fm.blurhash;
+       return (0, ym.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
+           loaderType: "Secondary"
+         }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
+           className: Xm()("SchematicImage", Km.j, {
+             SchematicImageFadeIn: Fm.fadeIn && !bm
+           }),
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L105-L113` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L63-L72) · [Before (L105-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L105-L113)

```diff
-       function UH(mm, Hm) {
-         wm({
-           ...Gm,
-           worldOptions: {
-             ...Gm.worldOptions,
-             [mm]: Hm
-           }
-         })
-       }
+     function ym(mm) {
+       return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
+         ...mm,
+         style: {
+           ...mm.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : mm)) : mm
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L115-L185` → after: `L74-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L74-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L74-L92) · [Before (L115-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L115-L185)

```diff
-       function dH(mm) {
-         wm({
-           ...Gm,
-           mapOptions: {
-             ...Gm.mapOptions,
-             ...mm
-           }
-         })
-       }(0, Am.useEffect)((() => {
-         bm.c.getNewStarterName().then((mm => {
-           wm((Hm => "" !== Hm.baseOptions.name ? Hm : {
-             ...Hm,
-             baseOptions: {
-               ...Hm.baseOptions,
-               name: mm
-             }
- ... (55 more removed lines; see GitHub link above)
+     function em(mm) {
+       var xm, Qm;
+       let {
+         title: Xm,
+         buttonText: em,
+         onClick: Fm,
+         analyticsClick: bm,
+         touchPressOn: Vm,
+         compact: Dm = !1
+       } = mm;
+       return (0, Km.jsxs)(am.e, {
+         level: 2,
+         className: Om()("ShopHyperOffer", {
+           Compact: Dm
+         }),
+         "data-pad-focusable": !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L187-L191` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L94-L97) · [Before (L187-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L187-L191)

```diff
-         AH = "Enter" !== em,
-         DH = (0, Cm.jsx)(Mm.f, {
-           className: "NameInput",
-           label: "general:name",
-           disabled: "Enter" !== em,
+         children: [(0, Km.jsx)(Ym.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Km.jsx)("div", {
+           className: "ShopHyperOfferTitle",
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L193-L199` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L99) · [Before (L193-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L193-L199)

```diff
-             domRef: ym,
-             onValueChange: (mm, Hm) => {
-               const Um = (0, qm.gb)(mm);
-               mH("name", Um), ym.current.value = Um
-             },
-             maxLength: qm.H,
-             defaultValue: Gm.baseOptions.name
+             text: null !== (xm = ym(Xm)) && void 0 !== xm ? xm : ""
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L201-L448` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L101-L104) · [Before (L201-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L201-L448)

```diff
-         });
-       return (0, Cm.jsxs)("div", {
-         className: Pm()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === em,
-           AdvancedMode: Wm
-         }),
-         children: [(0, Cm.jsx)(Zm.b, {
-           children: um(Em ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === em && (0, Cm.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, Cm.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, Cm.jsx)(Xm.d, {
-               name: "check"
-             }), (0, Cm.jsx)(sm.b, {})]
-           }), (0, Cm.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), !Dm && void 0 !== em && (0, Km.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Km.jsx)(cm.b, {
+             text: null !== (Qm = ym(em)) && void 0 !== Qm ? Qm : ""
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L491` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L110) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L491)

```diff
-   39694: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L493` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L112) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L493)

```diff
-       b: () => Pm
+       c: () => gm
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L495` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L114-L115) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L495)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L497-L499` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L117) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L497-L499)

```diff
-       Am = Um(50),
-       Dm = Um(2333),
-       Bm = Um(1361);
+       nm = Qm(1375);
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L503` → after: `L121-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L121-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L121-L243) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L503)

```diff
-         locked: Hm,
+         columns: xm,
+         rows: Qm,
+         getRowKey: Xm,
+         renderRow: gm,
+         className: Ym,
+         style: cm
+       } = mm;
+       return (0, nm.jsxs)("table", {
+         className: Om()("Table", Ym),
+         style: cm,
+         children: [(0, nm.jsx)("thead", {
+           children: (0, nm.jsx)("tr", {
+             children: xm.map((mm => (0, nm.jsx)("th", {
+               children: mm.header
+             }, mm.key)))
+           })
+ ... (107 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L506-L512` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L246-L248) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L506-L512)

```diff
-       const dm = (0, Am.useRef)(null),
-         Pm = (0, Dm.l)(dm, "y");
-       return (0, Bm.jsx)("div", {
-         ref: dm,
-         className: xm()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Pm.before,
-           CreateCustomLobbyBodyMoreBelow: Pm.after
+       return "OverHotbar" !== xm ? (0, nm.jsx)("div", {
+         className: Xm()("ClientGameCentreSlot", xm, {
+           Hidden: Qm
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L519` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L262) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L519)

```diff
-   39687: (mm, Hm, Um) => {
+   65836: (mm, xm, Qm) => {
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L521-L522` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L264-L265) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L521-L522)

```diff
-       e: () => bm,
-       h: () => km
+       d: () => nm,
+       g: () => Ym
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L524-L532` → after: `L267-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L267-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L267-L477) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L524-L532)

```diff
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(1471),
-       Dm = Um(1957),
-       Bm = Um(7108),
-       Pm = Um(8701),
-       Lm = Um(1544),
-       Fm = Um(1585),
-       hm = Um(1361);
+     var am = Qm(65843),
+       Xm = Qm(45703),
+       Om = Qm(23);
+     const nm = "clientGame:mapVote";
+     class gm {
+       constructor(mm, xm) {
+         this.LK = mm, this.api = xm, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = mm => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: mm
+           }), this.flush()
+         }, this.addMap = (mm, xm) => {
+           this.api.sendMessageToServer(am.i, {
+ ... (195 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L536-L540` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L481-L482) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L536-L540)

```diff
-         loading: Hm,
-         schematics: Um,
-         onSchematicPicked: dm,
-         selectedSchematicIdList: xm = [],
-         disableAutoExport: Pm
+         name: xm,
+         src: Qm
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L544` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L486) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L544)

```diff
-       } = (0, Am.I)();
+       } = (0, om.A)();
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L546-L567` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L488-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L488-L530) · [Before (L546-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L546-L567)

```diff
-         className: "SchematicList",
-         children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Lm("worldBuilder:noSavedSchematic")
-         }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
-           source: {
-             type: "schematic",
-             schematic: mm
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             dm(mm)
-           },
-           isSelected: xm.includes(mm.schematicId),
-           hideCcu: !0,
- ... (6 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, pm.jsx)("img", {
+           alt: "",
+           src: Qm
+         }), (0, pm.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: xm
+         }), (0, pm.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: am("mapPick:confirmText")
+         })]
+       })
+     }
+ 
+     function zm(mm) {
+       let {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L573-L575` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L536-L539) · [Before (L573-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L573-L575)

```diff
-         ownedSchematics: Hm,
-         currentWorldSchematicId: Um,
-         onClose: xm
+         maps: xm,
+         imageDir: Qm,
+         onPick: am,
+         onBack: Xm
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L579` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L543) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L579)

```diff
-       } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
+       } = (0, om.A)();
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L581-L603` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L545-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L545-L557) · [Before (L581-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L581-L603)

```diff
-         className: "SchematicListWindow",
-         children: [null === Bm && (0, hm.jsxs)(hm.Fragment, {
-           children: [(0, hm.jsx)(Fm.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Dm("worldBuilder:schematicList")
-           }), (0, hm.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, hm.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: Dm("worldBuilder:clickSchematicForOptions")
-             }), (0, hm.jsx)(Lm.d, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, hm.jsx)(bm, {
-                 loading: !1,
- ... (7 more removed lines; see GitHub link above)
+         className: "MapAddPicker",
+         children: [(0, pm.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, pm.jsx)("span", {
+             className: "MapVoteTitle",
+             children: Om("mapPick:pickTitle")
+           }), (0, pm.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Sm.e)(Xm, "pointerup"),
+             children: [(0, pm.jsx)(Ym.d, {
+               name: "arrow-left"
+             }), Om("mapPick:back")]
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L605-L613` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L559-L570) · [Before (L605-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L605-L613)

```diff
-         }), null !== Bm && (0, hm.jsx)(Pm.h, {
-           schematic: Bm,
-           inSourceWorld: Bm.schematicId === Um,
-           onSchematicUpdate: mm => {
-             am(mm)
-           },
-           onClose: () => {
-             am(null), xm()
-           }
+         }), (0, pm.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: xm.map((mm => {
+             const [xm, Xm, Om] = mm;
+             return (0, pm.jsx)(Rm, {
+               name: Xm,
+               src: `/textures/games/${Qm}/${Om}`,
+               onPick: () => {
+                 am(mm)
+               }
+             }, xm)
+           }))
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L620-L622` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L577-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L577-L579) · [Before (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L620-L622)

```diff
-         ownedSchematics: Hm,
-         currentWorldSchematicId: Um,
-         onClose: dm
+         name: xm,
+         src: Qm,
+         onPick: Xm
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L624-L632` → after: `L581-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L581-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L581-L601) · [Before (L624-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L624-L632)

```diff
-       xm.NotificationProvider.showCustomPopup({
-         body: mm => (0, hm.jsx)(am, {
-           ownedSchematics: Hm,
-           currentWorldSchematicId: Um,
-           onClose: mm
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: dm,
-         unlockPointerKey: "schematicListPopup"
+       const [Om, nm] = (0, am.useState)(!1);
+       return (0, pm.jsxs)(Fm.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Sm.e)(Xm, "pointerup"),
+         children: [(0, pm.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !Om && (0, pm.jsx)("img", {
+             alt: "",
+             src: Qm,
+             onError: () => {
+               nm(!0)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L652-L653` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L608) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L652-L653)

```diff
-         game: Hm,
-         defer: Um = !1
+         addedBy: Qm
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L655-L658` → after: `L610-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L610-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L610-L725) · [Before (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L655-L658)

```diff
-       const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
-           defer: Um
+       const {
+         t: am
+       } = (0, om.A)(), Xm = null === (xm = (0, km.k)("players").byId[Qm]) || void 0 === xm ? void 0 : xm.name, Om = Xm ? am("mapPick:addedBy", {
+         player: (0, Em.h)(Xm, wm.gameBridge.latest("hiddenPlayerNames"))
+       }) : am("mapPick:addedTag");
+       return (0, pm.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, pm.jsx)(Ym.d, {
+           name: "plus"
+         }), (0, pm.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: Om
+         })]
+       })
+     }
+     var mx = Qm(65885);
+ ... (100 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L660-L667` → after: `L727-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L727-L736) · [Before (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L660-L667)

```diff
-         km = void 0 !== am.blurhash;
-       return (0, hm.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
-           loaderType: "Secondary"
-         }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
-           className: xm()("SchematicImage", Fm.k, {
-             SchematicImageFadeIn: am.fadeIn && !km
+         style: null === Xx ? void 0 : {
+           top: Xx.top,
+           height: Xx.bottom - Xx.top
+         },
+         children: (0, pm.jsxs)(Fm.e, {
+           level: 3,
+           surface: "hud",
+           ref: qm,
+           className: Om()("MapVoteStrip", fm, {
+             Touch: Rm
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L669-L678` → after: `L738-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L738-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L738-L800) · [Before (L669-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L669-L678)

```diff
-           style: (0, Fm.g)(am),
-           children: (0, hm.jsx)(Fm.e, {
-             image: am
-           })
-         }), am.failed && (0, hm.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, hm.jsx)(Am.d, {
-             name: "face-dizzy"
-           })
-         })]
+           children: [(0, pm.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, pm.jsx)("span", {
+               className: "MapVoteTitle",
+               children: Nm("clientGameLobby:voteTitle")
+             }), (0, pm.jsx)("span", {
+               className: "MapVoteHint",
+               children: Nm("clientGameLobby:voteHint")
+             }), Bm && (0, pm.jsx)(cm.b, {
+               title: Nm("hyperMapVote:popupTitle"),
+               compact: !0,
+               analyticsClick: {
+                 id: "map_vote.get_hyper",
+                 value: "strip"
+               },
+               touchPressOn: "pointerup",
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L702-L706` → after: `L806-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L806-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L806-L813) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L702-L706)

```diff
-         folderName: Hm,
-         onTexturePackUpdated: xm,
-         disabled: lm = !1,
-         maxFileSizeMb: Im,
-         packOwner: Nm
+         map: xm,
+         chance: Qm,
+         mine: Xm,
+         onVote: nm,
+         showHeads: gm,
+         imageDir: cm,
+         mutationLabel: Km,
+         addShown: ym
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L710-L774` → after: `L817-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L817-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L817-L829) · [Before (L710-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L710-L774)

```diff
-       } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
-       async function tm(mm) {
-         Mm(!0), cm([]), Xm.current = null;
-         try {
-           const {
-             texturePackJson: Hm,
-             warnings: dm
-           } = await (0, Lm.p)(mm);
-           if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
-           if (void 0 !== Im) {
-             const mm = JSON.stringify(Hm).length / 1048576;
-             if (mm > Im) return void Qm(sm("customTexturePack:packTooBig", {
-               size: mm.toFixed(1),
-               max: Im
-             }))
-           }
- ... (49 more removed lines; see GitHub link above)
+       } = (0, om.A)(), [Vm, Dm, um, , Pm, , , tm, Jm, Am] = xm, [Zm, km] = (0, am.useState)(!1);
+       return (0, pm.jsxs)(Fm.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: Om()("MapVoteCard", {
+           Mine: Xm
+         }),
+         "aria-pressed": Xm,
+         ...(0, Sm.e)((() => {
+           Xm || nm(Vm)
+         }), "pointerup"),
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L776-L790` → after: `L831-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L831-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L831-L848) · [Before (L776-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L776-L790)

```diff
-           className: "CustomTextureWarning",
-           children: [sm("settingsMenu:customTextureWarning"), ".", (0, Rm.jsx)("br", {}), sm("settingsMenu:viewDocumentation"), ":", " ", (0, Rm.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Km && (0, Rm.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [sm("general:error"), ": ", Km]
-         }), qm.length > 0 && (0, Rm.jsxs)("div", {
-           className: "CustomTexturePackWarnings",
-           children: [(0, Rm.jsx)("div", {
-             children: sm("customTexturePack:loadedWithSkips")
-           }), qm.map((mm => (0, Rm.jsx)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== Jm && (0, pm.jsx)(em.c, {
+             game: {
+               schematicId: Jm
+             }
+           }), null === Jm && !Zm && (0, pm.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${cm}/${um}`,
+             onError: () => {
+               km(!0)
+             }
+           }), Pm && (0, pm.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: bm("clientGameLobby:new")
+           }), Am && ym && (0, pm.jsx)(Hm, {
+             addedBy: Am
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L792-L802` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L850-L856) · [Before (L792-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L792-L802)

```diff
-           }, mm)))]
-         }), (0, Rm.jsxs)("div", {
-           ...jm({
-             className: Am()("CustomTextureFolderUpload", {
-               ActiveDrag: Cm,
-               Disabled: lm
-             })
-           }),
-           children: [(0, Rm.jsx)("input", {
-             ...Zm({
-               webkitdirectory: "true"
+           }), !Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardVoteLabel",
+             children: bm("clientGameLobby:vote")
+           }), Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, pm.jsx)(Ym.d, {
+               name: "check"
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L804-L825` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L858-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L858-L867) · [Before (L804-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L804-L825)

```diff
-           }), pm && (0, Rm.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Rm.jsx)(Bm.e, {})
-           }), !pm && !Cm && Hm && (0, Rm.jsxs)(Rm.Fragment, {
-             children: [(0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, Rm.jsx)(hm.d, {
-                 name: "folder-image"
-               })
-             }), (0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: Hm
-             })]
-           }), !pm && (Cm || !Hm) && (0, Rm.jsxs)(Rm.Fragment, {
-             children: [(0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (6 more removed lines; see GitHub link above)
+           })]
+         }), (0, pm.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, pm.jsx)("span", {
+             className: "MapVoteCardName",
+             children: Dm
+           }), (0, pm.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [tm.length, (0, pm.jsx)(Ym.d, {
+               name: "user"
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L827-L831` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L869-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L869-L874) · [Before (L827-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L827-L831)

```diff
-           }), !pm && (0, Rm.jsx)(km.d, {
-             disabled: lm,
-             openFolderPicker: nm,
-             onFiles: mm => {
-               tm(mm)
+           })]
+         }), (0, pm.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, pm.jsx)("i", {
+             style: {
+               width: `${Qm}%`
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L856-L858` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L893) · [Before (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L856-L858)

```diff
-         disabled: Hm,
-         openFolderPicker: Um,
-         onFiles: Dm
+         voters: xm
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L860-L885` → after: `L895-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L895-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L895-L904) · [Before (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L860-L885)

```diff
-       const {
-         t: Fm
-       } = (0, Am.I)(), hm = (0, dm.useRef)(null);
-       return (0, Pm.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Pm.jsx)("input", {
-           ref: hm,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(mm) {
-             const Hm = Array.from(mm.target.files);
-             mm.target.value = "", Dm(Hm)
-           }
-         }), Lm() && (0, Pm.jsx)(xm.d, {
- ... (10 more removed lines; see GitHub link above)
+       const Qm = (0, km.k)("players");
+       return (0, pm.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: xm.slice(0, Qx).map((mm => {
+           var xm;
+           const am = null === (xm = Qm.byId[mm]) || void 0 === xm ? void 0 : xm.cosmetics;
+           return am && (0, pm.jsx)(bm.d, {
+             cosmetics: am
+           }, mm)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L889` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L908) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L889)

```diff
-   8803: (mm, Hm, Um) => {
+   65849: (mm, xm, Qm) => {
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L892` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L912) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L892)

```diff
-       d: () => lm
+       g: () => bm
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L894-L897` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L914) · [Before (L894-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L894-L897)

```diff
-     var dm = Um(6750),
-       xm = Um(3181),
-       Am = Um(50),
-       Dm = Um(1319),
+     var am = Qm(1349),
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L899-L909` → after: `L916-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L916-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L916-L923) · [Before (L899-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L899-L909)

```diff
-       Pm = Um(1544),
-       Lm = Um(1957),
-       Fm = Um(6745),
-       hm = Um(1814),
-       bm = Um(8806),
-       am = Um(8826),
-       km = Um(1361);
- 
-     function Rm() {
-       var mm;
-       const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);
+       Om = Qm(1835),
+       nm = Qm(1523),
+       gm = Qm(1934),
+       Ym = Qm(7663),
+       cm = Qm(8636),
+       Km = Qm(5094),
+       ym = Qm(65855),
+       em = Qm(1375);
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L911-L943` → after: `L925-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L925-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L925-L949) · [Before (L911-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L911-L943)

```diff
-       function Um(mm) {
-         Fm.e.setFromJson(mm, "player");
-         const Um = Fm.e.saveTexturePack(),
-           dm = Fm.e.toJson();
-         Um.then((mm => {
-           mm && (0, am.d)(dm)
-         })), Hm()
-       }
-       async function Dm(mm) {
-         if (Fm.e.getId() !== mm.metaData.id) {
-           if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
-             const mm = hm.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (17 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       let {
+         titleId: xm,
+         title: Qm,
+         meta: am,
+         leading: cm,
+         className: ym,
+         children: Fm,
+         footer: bm
+       } = mm;
+       return (0, em.jsx)(Ym.e, {
+         close: Km.s,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, em.jsxs)(nm.e, {
+           as: "section",
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L945-L953` → after: `L951-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L951-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L951-L967) · [Before (L945-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L945-L953)

```diff
-               isSelected: mm === Fm.e.getId(),
-               setSelected: Dm
-             }, mm)))
-           }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
-             folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
-             onTexturePackUpdated: function(mm) {
-               Um(mm)
-             },
-             packOwner: "player"
+               className: "SmallTextBold",
+               children: [(0, em.jsx)(Om.d, {
+                 name: "list"
+               }), Qm]
+             }), (0, em.jsx)("div", {
+               className: "MatchBoardMeta SmallTextBold",
+               children: am
+             }), (0, em.jsx)(gm.h, {
+               className: "MatchBoardClose",
+               onClick: Km.s
+             })]
+           }), (0, em.jsx)("div", {
+             className: "MatchBoardColumns",
+             children: Fm
+           }), bm && (0, em.jsx)("footer", {
+             className: "MatchBoardFooter SmallTextBold",
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L961-L964` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L975-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L975-L981) · [Before (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L961-L964)

```diff
-         id: Hm,
-         isSelected: Um,
-         setSelected: Dm,
-         disabled: Fm = !1
+         columns: xm,
+         teamStyle: Qm,
+         rows: am,
+         getRowKey: Om,
+         renderRow: gm,
+         className: Ym,
+         card: Km = !1
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L966-L981` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L983-L985) · [Before (L966-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L966-L981)

```diff
-       const [hm, bm] = (0, Am.useState)(!0), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(""), [Nm, sm] = (0, Am.useState)(""), pm = (0, Am.useRef)({});
-       return (0, Am.useEffect)((() => {
-         (0, dm.l)(Hm).then((mm => {
-           var Hm;
-           mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
-         })).catch((mm => {
-           console.warn(`Failed to fetch texture pack ${Hm}`, mm)
-         }))
-       }), [Hm]), (0, km.jsxs)(Pm.d, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Fm || void 0,
-         className: Bm()("TexturePack", {
-           Selected: Um,
-           Custom: Hm === xm.n.CUSTOM,
-           Disabled: Fm
+       const ym = (0, em.jsx)(cm.c, {
+         className: Xm()("MatchBoardTable", {
+           Team: void 0 !== Qm
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L983-L1000` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L987-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L987-L1001) · [Before (L983-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L983-L1000)

```diff
-         onClick: () => {
-           hm || Fm || Dm(pm.current)
-         },
-         children: [(0, km.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Nm ? `url(${Nm})` : void 0
-           }
-         }), hm && (0, km.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, km.jsx)(Lm.e, {})
-         }), !hm && am && (0, km.jsx)("div", {
-           className: "TexturePackName",
-           children: am
-         }), !hm && lm && (0, km.jsx)("div", {
-           className: "TexturePackAuthor",
- ... (2 more removed lines; see GitHub link above)
+         columns: xm,
+         rows: am,
+         getRowKey: Om,
+         renderRow: gm
+       });
+       return Km ? (0, em.jsx)(nm.e, {
+         level: 2,
+         surface: "content",
+         className: Xm()("MatchBoardColumn", Ym),
+         style: Qm,
+         children: ym
+       }) : (0, em.jsx)("div", {
+         className: Xm()("MatchBoardColumn", Ym),
+         style: Qm,
+         children: ym
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1037-L1057` → after: `L1006-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1006-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1006-L1038) · [Before (L1037-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1037-L1057)

```diff
-       const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
-         Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
-         dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
-       if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
-       let Am = null;
-       for (let Dm = 0; Dm < xm.length; Dm++) {
-         if (1 === Hm[Dm].size) continue;
-         const Um = hm(mm, xm[Dm]).flatMap(Fm);
-         (null === Am || Um.length < Am.length) && (Am = Um)
-       }
-       return Am
-     }
- 
-     function hm(mm, Hm) {
-       const Um = new Map;
-       for (const xm of mm) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         playerId: xm,
+         name: Qm,
+         mine: am,
+         dead: Om,
+         values: nm,
+         lead: gm,
+         note: Ym,
+         style: cm
+       } = mm;
+       return (0, em.jsxs)("tr", {
+         className: Xm()({
+           Mine: am,
+           Dead: Om
+         }),
+         style: cm,
+ ... (17 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1060` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1041) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1060)

```diff
-   39690: (mm, Hm, Um) => {
+   65933: (mm, xm, Qm) => {
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1062-L1063` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1043) · [Before (L1062-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1062-L1063)

```diff
-       c: () => Fm,
-       d: () => hm
+       e: () => cm
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1065-L1066` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1045) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1065-L1066)

```diff
-     var dm = Um(1544),
-       xm = (Um(50), Um(1319)),
+     var am = Qm(1349),
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1068-L1071` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1047-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1047-L1050) · [Before (L1068-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1068-L1071)

```diff
-       Dm = Um(8729),
-       Bm = Um(483),
-       Pm = Um(1471),
-       Lm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1375);
+     const gm = 19,
+       Ym = 2 * Math.PI * gm;
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1075-L1078` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1054-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1054-L1057) · [Before (L1075-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1075-L1078)

```diff
-         value: Hm,
-         onChange: Um,
-         showAll: xm,
-         disabled: Fm = !1
+         secondsLeft: xm,
+         totalSeconds: Qm,
+         done: am,
+         className: cm
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1080-L1082` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1059) · [Before (L1080-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1080-L1082)

```diff
-       const {
-         t: hm
-       } = (0, Pm.I)();
+       const Km = Qm > 0 ? Math.min(1, xm / Qm) : 0;
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1084-L1106` → after: `L1061-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1061-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1061-L1081) · [Before (L1084-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1084-L1106)

```diff
-         className: Am()("BloxdForm GamemodeForm", {
-           BasicOptions: !xm
-         }),
-         children: [(0, Lm.jsx)("div", {
-           className: "SectionTitle",
-           children: hm("classic:defaultGamemode")
-         }), (0, Lm.jsx)(dm.d, {
-           level: 2,
-           className: "SectionBody",
-           children: Dm.D.map((mm => xm || (0, Dm.x)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("WorldGamemode", {
-               Selected: Hm === mm
-             }),
-             disabled: Fm,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+         className: Xm()("MatchCountdownRing", cm),
+         children: [(0, nm.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, nm.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: gm
+           }), (0, nm.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: gm,
+             strokeDasharray: Ym,
+             strokeDashoffset: Ym * (1 - (am ? 0 : Km))
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1113-L1118` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1098-L1102) · [Before (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1113-L1118)

```diff
-         mapTypes: Hm,
-         value: Um,
-         onChange: xm,
-         showAll: Fm,
-         disabled: hm = !1,
-         children: bm
+         killerId: xm,
+         eyebrow: Qm,
+         title: Ym,
+         detail: cm,
+         state: Km
```

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1120-L1147` → after: `L1104-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1104-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1104-L1134) · [Before (L1120-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1120-L1147)

```diff
-       const {
-         t: am
-       } = (0, Pm.I)();
-       return (0, Lm.jsxs)("div", {
-         className: Am()("BloxdForm MapTypeForm", {
-           BasicOptions: !Fm
-         }),
-         children: [(0, Lm.jsx)("div", {
-           className: "SectionTitle",
-           children: am("customLobby:mapType")
-         }), (0, Lm.jsx)(dm.d, {
-           level: 2,
-           className: "SectionBody",
-           children: Hm.map((mm => Fm || (0, Dm.A)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("MapType", {
- ... (12 more removed lines; see GitHub link above)
+       return (0, gm.jsxs)(Xm.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== xm && (0, gm.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, gm.jsx)(nm.b, {
+             playerId: xm
+           })
+         }), null === xm && (0, gm.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, gm.jsx)(am.d, {
+             name: "skull"
+           })
+         }), (0, gm.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (15 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1151` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1138) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1151)

```diff
-   8811: (mm, Hm, Um) => {
+   65924: (mm, xm, Qm) => {
```

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1153-L1155` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1140) · [Before (L1153-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1153-L1155)

```diff
-       d: () => dm.j,
-       g: () => xm,
-       i: () => dm.v
+       e: () => Om
```

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1157-L1170` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1142-L1143) · [Before (L1157-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1157-L1170)

```diff
-     var dm = Um(8818);
-     const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
-       strict: mm,
-       program: Hm
-     })))))
-   },
-   8830: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       return Dm(mm, Hm)
-     }
- 
-     function xm(mm, Hm) {
-       return Dm(Am(mm), Am(Hm))
-     }
+     var am = Qm(54),
+       Xm = Qm(5094);
```

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1173-L1192` → after: `L1146-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1146-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1146-L1152) · [Before (L1173-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1173-L1192)

```diff
-       var Hm, Um, dm, xm, Am;
-       return {
-         textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
-         modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
-         skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
-         customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
-       }
-     }
- 
-     function Dm(mm, Hm) {
-       if (mm === Hm) return !0;
-       if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, am.useEffect)((() => {
+         if (!mm) return;
+         const xm = (0, Xm.K)(Xm.G);
+         return () => {
+           xm(), (0, Xm.p)()
+         }
+       }), [mm])
```

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1199` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1155) · [Before (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1199)

```diff
-   8826: (mm, Hm, Um) => {
+   65916: (mm, xm, Qm) => {
```

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1201-L1202` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1157-L1158) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1201-L1202)

```diff
-       d: () => Dm,
-       g: () => Bm
+       e: () => Om,
+       h: () => nm
```

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1204-L1206` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1160-L1161) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1204-L1206)

```diff
-     var dm = Um(3181),
-       xm = Um(8830);
-     let Am = null;
+     var am = Qm(54);
+     const Xm = 3e3;
```

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1208-L1211` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1163-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1163-L1164) · [Before (L1208-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1208-L1211)

```diff
-     function Dm(mm) {
-       Am = {
-         pack: mm.metaData.id === dm.e ? null : mm
-       }
+     function Om(mm, xm) {
+       return mm >= xm - Xm
```

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1214-L1215` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1167-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1167-L1176) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1214-L1215)

```diff
-     function Bm(mm) {
-       return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
+     function nm(mm, xm) {
+       var Qm;
+       const Xm = (0, am.useRef)(performance.now()),
+         nm = (0, am.useRef)(xm);
+       !xm && nm.current && (Xm.current = performance.now()), nm.current = xm;
+       const gm = (0, am.useRef)(null);
+       return mm && Om(mm.at, Xm.current) && (gm.current = {
+         diedAt: Xm.current,
+         wire: mm.wire
+       }), (null === (Qm = gm.current) || void 0 === Qm ? void 0 : Qm.diedAt) === Xm.current ? gm.current.wire : null
```

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1218` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1179) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1218)

```diff
-   8729: (mm, Hm, Um) => {
+   65899: (mm, xm, Qm) => {
```

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1220-L1232` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1181) · [Before (L1220-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1220-L1232)

```diff
-       A: () => Rm,
-       C: () => Am,
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
-       e: () => xm,
-       i: () => hm,
-       k: () => bm,
-       m: () => lm,
-       q: () => Pm,
-       s: () => dm,
-       v: () => am,
-       x: () => km
+       d: () => Om
```

#### 72. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1234-L1284` → after: `L1183-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1183-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1183-L1188) · [Before (L1234-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1234-L1284)

```diff
-     const dm = ["public", "unlisted", "private"],
-       xm = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       Am = 20,
-       Dm = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Pm = ["default", "customSchematic"],
-       Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (35 more removed lines; see GitHub link above)
+     var am = Qm(65879);
+     const Xm = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 73. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1286-L1313` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1190-L1191) · [Before (L1286-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1286-L1313)

```diff
-       function Hm() {
-         return mm
-       }
-       mm.isRequired = mm;
-       var Um = {
-         array: mm,
-         bigint: mm,
-         bool: mm,
-         func: mm,
-         number: mm,
-         object: mm,
-         string: mm,
-         symbol: mm,
-         any: mm,
-         arrayOf: Hm,
-         element: mm,
- ... (12 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       (0, am.c)(null === xm ? null : mm, xm, Xm)
```

#### 74. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1316-L1323` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1194) · [Before (L1316-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1316-L1323)

```diff
-   8775: (mm, Hm, Um) => {
-     mm.exports = Um(8784)()
-   },
-   8787: mm => {
-     mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   39679: () => {},
-   8818: (mm, Hm, Um) => {
+   65911: (mm, xm, Qm) => {
```

#### 75. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1325-L1334` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1196) · [Before (L1325-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1325-L1334)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
-       j: () => dm,
-       n: () => Rm,
-       r: () => hm,
-       v: () => xm,
-       w: () => Am,
-       y: () => Lm
+       d: () => Xm
```

#### 76. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1336-L1385` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1198) · [Before (L1336-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1336-L1385)

```diff
-     const dm = 5;
- 
-     function xm(mm) {
-       return mm === dm
-     }
- 
-     function Am(mm) {
-       return [...mm.features]
-     }
-     const Dm = 262144,
-       Bm = 256,
-       Pm = 256;
- 
-     function Lm(mm) {
-       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
-       const Hm = [];
- ... (34 more removed lines; see GitHub link above)
+     var am = Qm(54);
```

#### 77. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1388-L1391` → after: `L1201-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1201-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1201-L1207) · [Before (L1388-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1388-L1391)

```diff
-       const Hm = new TextEncoder;
-       let Um = 0;
-       for (const {
-           source: dm
+       const [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
+       (0, am.useEffect)((() => {
+         const xm = mm - performance.now();
+         if (0 === mm || xm <= 0) return;
+         const am = window.setTimeout(Qm, Math.ceil(xm));
+         return () => {
+           window.clearTimeout(am)
```

#### 78. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1393-L1401` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1209) · [Before (L1393-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1393-L1401)

```diff
-         of mm) Um += Hm.encode(dm).byteLength;
-       return Um
-     }
- 
-     function am(mm) {
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       }), [mm, xm])
```

#### 79. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1403` → after: `L1211-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1211-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1211-L1220) · [Before (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1403)

```diff
-     const km = /^(.*)\[rot\[([1-4])$/;
+   },
+   65843: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       i: () => Om,
+       k: () => nm,
+       m: () => am,
+       n: () => Xm
+     });
+     const am = "lobbyMapVote";
```

#### 80. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1406-L1502` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1223-L1224) · [Before (L1406-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/145.js#L1406-L1502)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const dm = new Map;
-       Hm.forEach(((mm, Hm) => {
-         let {
-           numAnimStates: Um,
-           animStartIdx: xm
-         } = mm;
-         for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
-       }));
-       const xm = Object.entries(mm),
-         Am = new Map;
-       for (const [Rm, lm] of xm) {
-         const mm = km.exec(Rm);
-         "1" === mm?.[2] && Am.set(mm[1], lm + 1)
-       }
-       const Dm = mm => {
- ... (81 more removed lines; see GitHub link above)
+       const Qm = mm.reduce(((mm, xm) => mm + xm[5]), 0);
+       return 0 === Qm ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[xm][5] / Qm * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146, 150];
+ export const ids = [146, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L4-L576) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   39687: (mm, Hm, Um) => {
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
+ 
+     function Xm() {}
+ 
+     function Om() {}
+     Om.resetWarningCache = Xm, mm.exports = function() {
+       function mm(mm, xm, Qm, Xm, Om, nm) {
+         if (nm !== am) {
+           var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gm.name = "Invariant Violation", gm
+         }
+       }
+ 
+       function xm() {
+         return mm
+ ... (557 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L7` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L579) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L7)

```diff
-       h: () => km
+       i: () => bm
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L17` → after: `L581-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L581-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L581-L589) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L9-L17)

```diff
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(1471),
-       Dm = Um(1957),
-       Bm = Um(7108),
-       Pm = Um(8701),
-       Lm = Um(1544),
-       Fm = Um(1585),
-       hm = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(1805),
+       Om = Qm(1469),
+       nm = Qm(1949),
+       gm = Qm(7145),
+       Ym = Qm(8655),
+       cm = Qm(1523),
+       Km = Qm(1577),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L29` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L601) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L29)

```diff
-       } = (0, Am.I)();
+       } = (0, Om.A)();
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L32` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L604) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L32)

```diff
-         children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
+         children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L35` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L607) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L35)

```diff
-         }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
+         }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L64` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L636) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L64)

```diff
-       } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
+       } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L68` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L640) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L68)

```diff
-           children: [(0, hm.jsx)(Fm.b, {
+           children: [(0, ym.jsx)(Km.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L77` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L649) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L77)

```diff
-             }), (0, hm.jsx)(Lm.d, {
+             }), (0, ym.jsx)(cm.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L90` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L662) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L90)

```diff
-         }), null !== Bm && (0, hm.jsx)(Pm.h, {
+         }), null !== gm && (0, ym.jsx)(Ym.g, {
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L121` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L693) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L121)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L125` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L697) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L125)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L127-L133` → after: `L699-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L699-L705) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L127-L133)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L141-L142` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L713-L714) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L141-L142)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L148` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L720) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L148)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L151` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L723) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L151)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L155` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L727) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L155)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L167` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L739) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L167)

```diff
-   8806: (mm, Hm, Um) => {
+   8744: (mm, xm, Qm) => {
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L169` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L741) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L169)

```diff
-       e: () => lm
+       c: () => Dm
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L171-L172` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L743-L744) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L171-L172)

```diff
-     var dm = Um(50),
-       xm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L174-L183` → after: `L746-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L746-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L746-L755) · [Before (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L174-L183)

```diff
-       Dm = Um(8769),
-       Bm = Um(1957),
-       Pm = Um(1471),
-       Lm = Um(6750),
-       Fm = Um(6910),
-       hm = Um(1844),
-       bm = Um(6756),
-       am = Um(8809),
-       km = Um(8822),
-       Rm = Um(1361);
+       nm = Qm(8710),
+       gm = Qm(1949),
+       Ym = Qm(1469),
+       cm = Qm(6807),
+       Km = Qm(6967),
+       ym = Qm(1835),
+       em = Qm(6811),
+       Fm = Qm(8750),
+       bm = Qm(8767),
+       Vm = Qm(1375);
```

#### 23. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L195` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L767) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L195)

```diff
-       } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
+       } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
```

#### 24. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L202-L203` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L774-L775) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L202-L203)

```diff
-           } = await (0, Lm.p)(mm);
-           if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
+           } = await (0, cm.o)(mm);
+           if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
```

#### 25. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L222` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L794) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L222)

```diff
-               dm && Um.e(301).then((() => Um(40295))).then((Um => {
+               am && Qm.e(303).then((() => Qm(39997))).then((Qm => {
```

#### 26. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L238-L239` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L810-L811) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L238-L239)

```diff
-           if (Hm instanceof bm.b) {
-             const mm = "customTexturePack:invalidPack" !== Hm.translationKey || (0, km.g)() ? Hm.translationKey : "customTexturePack:invalidPackZip";
+           if (xm instanceof em.c) {
+             const mm = "customTexturePack:invalidPack" !== xm.translationKey || (0, bm.f)() ? xm.translationKey : "customTexturePack:invalidPackZip";
```

#### 27. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L251` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L823) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L251)

```diff
-       } = (0, Dm.b)({
+       } = (0, nm.c)({
```

#### 28. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L291` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L863) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L291)

```diff
-             children: (0, Rm.jsx)(Bm.e, {})
+             children: (0, Vm.jsx)(gm.c, {})
```

#### 29. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L310` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L882) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L310)

```diff
-               children: sm((0, km.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               children: tm((0, bm.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 30. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L312` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L884) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L312)

```diff
-           }), !pm && (0, Rm.jsx)(km.d, {
+           }), !Jm && (0, Vm.jsx)(bm.c, {
```

#### 31. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L323` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L895) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L323)

```diff
-   8822: (mm, Hm, Um) => {
+   8767: (mm, xm, Qm) => {
```

#### 32. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L325-L326` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L897-L898) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L325-L326)

```diff
-       d: () => Fm,
-       g: () => Lm
+       c: () => Km,
+       f: () => cm
```

#### 33. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L328-L333` → after: `L900-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L900-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L900-L905) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L328-L333)

```diff
-     var dm = Um(50),
-       xm = Um(1946),
-       Am = Um(1471),
-       Dm = Um(92),
-       Bm = Um(6691),
-       Pm = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1469),
+       nm = Qm(89),
+       gm = Qm(6744),
+       Ym = Qm(1375);
```

#### 34. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L347` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L919) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L347)

```diff
-       } = (0, Am.I)(), hm = (0, dm.useRef)(null);
+       } = (0, Om.A)(), ym = (0, am.useRef)(null);
```

#### 35. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L360` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L932) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L360)

```diff
-         }), Lm() && (0, Pm.jsx)(xm.d, {
+         }), cm() && (0, Ym.jsx)(Xm.f, {
```

#### 36. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L364` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L936) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L364)

```diff
-         }), (0, Pm.jsx)(xm.d, {
+         }), (0, Ym.jsx)(Xm.f, {
```

#### 37. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L367` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L939) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L367)

```diff
-             (0, Bm.g)(hm.current)
+             (0, gm.i)(ym.current)
```

#### 38. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L374` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L946) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L374)

```diff
-   8803: (mm, Hm, Um) => {
+   8736: (mm, xm, Qm) => {
```

#### 39. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L376-L377` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L948-L949) · [Before (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L376-L377)

```diff
-       c: () => Rm,
-       d: () => lm
+       e: () => Vm,
+       f: () => Dm
```

#### 40. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L379-L382` → after: `L951-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L951-L954) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L379-L382)

```diff
-     var dm = Um(6750),
-       xm = Um(3181),
-       Am = Um(50),
-       Dm = Um(1319),
+     var am = Qm(6807),
+       Xm = Qm(3154),
+       Om = Qm(54),
+       nm = Qm(1349),
```

#### 41. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L384-L390` → after: `L956-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L956-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L956-L962) · [Before (L384-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L384-L390)

```diff
-       Pm = Um(1544),
-       Lm = Um(1957),
-       Fm = Um(6745),
-       hm = Um(1814),
-       bm = Um(8806),
-       am = Um(8826),
-       km = Um(1361);
+       Ym = Qm(1523),
+       cm = Qm(1949),
+       Km = Qm(6803),
+       ym = Qm(1805),
+       em = Qm(8744),
+       Fm = Qm(8774),
+       bm = Qm(1375);
```

#### 42. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L397-L399` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L969-L971) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L397-L399)

```diff
-         Fm.e.setFromJson(mm, "player");
-         const Um = Fm.e.saveTexturePack(),
-           dm = Fm.e.toJson();
+         Km.b.setFromJson(mm, "player");
+         const Qm = Km.b.saveTexturePack(),
+           am = Km.b.toJson();
```

#### 43. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L401` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L973) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L401)

```diff
-           mm && (0, am.d)(dm)
+           mm && (0, Fm.b)(am)
```

#### 44. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L405-L406` → after: `L977-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L977-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L977-L978) · [Before (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L405-L406)

```diff
-         if (Fm.e.getId() !== mm.metaData.id) {
-           if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
+         if (Km.b.getId() !== mm.metaData.id) {
+           if (Km.b.getId() === Xm.r.CUSTOM && Km.b.getFromFolderName()) {
```

#### 45. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L421-L422` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L993-L994) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L421-L422)

```diff
-       const Bm = dm.c,
-         Pm = [Bm, ...Object.values(xm.n).filter((mm => mm !== Bm))];
+       const gm = am.e,
+         Ym = [gm, ...Object.values(Xm.r).filter((mm => mm !== gm))];
```

#### 46. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L430` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1002) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L430)

```diff
-               isSelected: mm === Fm.e.getId(),
+               isSelected: mm === Km.b.getId(),
```

#### 47. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L433-L434` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1005-L1006) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L433-L434)

```diff
-           }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
-             folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
+           }), Km.b.getId() === Xm.r.CUSTOM && (0, bm.jsx)(em.c, {
+             folderName: null !== (mm = Km.b.getFromFolderName()) && void 0 !== mm ? mm : null,
```

#### 48. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L453` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1025) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L453)

```diff
-         (0, dm.l)(Hm).then((mm => {
+         (0, am.n)(xm).then((mm => {
```

#### 49. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L455` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1027) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L455)

```diff
-           mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
+           mm && (Jm.current = mm, em(!1), Vm(Jm.current.metaData.name), um(Jm.current.metaData.author), tm(null !== (xm = Jm.current.metaData.previewImage) && void 0 !== xm ? xm : ""))
```

#### 50. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L457` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1029) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L457)

```diff
-           console.warn(`Failed to fetch texture pack ${Hm}`, mm)
+           console.warn(`Failed to fetch texture pack ${xm}`, mm)
```

#### 51. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L459` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1031) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L459)

```diff
-       }), [Hm]), (0, km.jsxs)(Pm.d, {
+       }), [xm]), (0, bm.jsxs)(Ym.e, {
```

#### 52. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L465` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1037) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L465)

```diff
-           Custom: Hm === xm.n.CUSTOM,
+           Custom: xm === Xm.r.CUSTOM,
```

#### 53. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L474` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1046) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L474)

```diff
-             backgroundImage: Nm ? `url(${Nm})` : void 0
+             backgroundImage: Pm ? `url(${Pm})` : void 0
```

#### 54. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L478` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1050) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L478)

```diff
-           children: (0, km.jsx)(Lm.e, {})
+           children: (0, bm.jsx)(cm.c, {})
```

#### 55. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L489` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1061) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L489)

```diff
-   8809: (mm, Hm, Um) => {
+   8750: (mm, xm, Qm) => {
```

#### 56. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L491-L492` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1063-L1064) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L491-L492)

```diff
-       e: () => Bm,
-       h: () => Dm,
+       d: () => gm,
+       f: () => nm,
```

#### 57. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L495` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1067) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L495)

```diff
-     var dm = Um(8811);
+     var am = Qm(8753);
```

#### 58. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L501` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1073) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L501)

```diff
-       for (const xm in Um) dm[xm] = `\0${xm}\0`;
+       for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
```

#### 59. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L519` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1091) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L519)

```diff
-     const Lm = xm.map((mm => new Set(dm.g.map(mm)).size));
+     const cm = Xm.map((mm => new Set(am.f.map(mm)).size));
```

#### 60. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L540` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1112) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L540)

```diff
-         Um.set(mm, [...null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : [], xm])
+         Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
```

#### 61. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L545-L547` → after: `L1117-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1117-L1120) · [Before (L545-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L545-L547)

```diff
-   55753: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       runClientGameMessage: () => Sm
+   39377: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Km,
+       e: () => ym
```

#### 62. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L549-L555` → after: `L1122-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1122-L1123) · [Before (L549-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L549-L555)

```diff
-     var dm = Um(4191),
-       xm = Um(144),
-       Am = Um(4221),
-       Dm = Um(1762),
-       Bm = Um(39687),
-       Pm = Um(8769),
-       Lm = Um(1319),
+     var am = Qm(1523),
+       Xm = (Qm(54), Qm(1349)),
```

#### 63. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L557-L565` → after: `L1125-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1125-L1128) · [Before (L557-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L557-L565)

```diff
-       hm = Um(50),
-       bm = Um(1814),
-       am = Um(1946),
-       km = Um(151),
-       Rm = Um(1471),
-       lm = Um(1844),
-       Im = Um(1544),
-       Nm = Um(1585),
-       sm = Um(1361);
+       nm = Qm(8682),
+       gm = Qm(454),
+       Ym = Qm(1469),
+       cm = Qm(1375);
```

#### 64. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L569` → after: `L1132-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1132-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1132-L1135) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L569)

```diff
-         onFilePicked: Hm
+         value: xm,
+         onChange: Qm,
+         showAll: Xm,
+         disabled: Km = !1
```

#### 65. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L573-L582` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1139) · [Before (L573-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L573-L582)

```diff
-       } = (0, Rm.I)(), [dm, xm] = (0, hm.useState)(null), {
-         getRootProps: Am,
-         getInputProps: Dm,
-         isDragActive: Bm
-       } = (0, Pm.b)({
-         onDrop: mm => {
-           mm.length > 0 && xm(mm[0])
-         },
-         useFsAccessApi: !1
-       }), Lm = dm && dm.size > 1024 * km.Fc;
+       } = (0, Ym.A)();
```

#### 66. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L584-L741` → after: `L1141-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1141-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1141-L1157) · [Before (L584-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L584-L741)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, sm.jsxs)("div", {
-           ...Am({
-             className: Fm()("SchematicUpload", {
-               ActiveDrag: Bm
-             })
-           }),
-           children: [(0, sm.jsx)("input", {
-             ...Dm({
-               accept: ".bloxdschem"
-             })
-           }), !Bm && dm ? (0, sm.jsxs)(sm.Fragment, {
-             children: [(0, sm.jsx)("div", {
-               className: Fm()("SchematicUploadIcon", "Active", {
-                 TooBig: Lm
-               }),
- ... (142 more removed lines; see GitHub link above)
+         className: Om()("BloxdForm GamemodeForm", {
+           BasicOptions: !Xm
+         }),
+         children: [(0, cm.jsx)("div", {
+           className: "SectionTitle",
+           children: ym("classic:defaultGamemode")
+         }), (0, cm.jsx)(am.e, {
+           level: 2,
+           className: "SectionBody",
+           children: nm.H.map((mm => Xm || (0, nm.y)(mm) ? (0, cm.jsx)("button", {
+             type: "button",
+             className: Om()("WorldGamemode", {
+               Selected: xm === mm
+             }),
+             disabled: Km,
+             onClick: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L743-L744` → after: `L1159-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1159-L1160) · [Before (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L743-L744)

```diff
-             onBack: () => {
-               Fm("choose")
+             style: {
+               "--background-image": `url(${gm.E[mm]})`
```

#### 68. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L746-L747` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1162-L1163) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L746-L747)

```diff
-             prepopName: "existing" === lm ? null === (Hm = Um.find((mm => mm.schematicId === bm))) || void 0 === Hm ? void 0 : Hm.name : null
-           })]
+             children: gm.B[mm]
+           }, mm) : null))
```

#### 69. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L754-L758` → after: `L1170-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1170-L1175) · [Before (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L754-L758)

```diff
-         type: Hm,
-         prepopName: Um,
-         ownedSchematics: dm,
-         onSubmit: xm,
-         onBack: Am
+         mapTypes: xm,
+         value: Qm,
+         onChange: Xm,
+         showAll: Km,
+         disabled: ym = !1,
+         children: em
```

#### 70. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L762-L767` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1179) · [Before (L762-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L762-L767)

```diff
-       } = (0, Rm.I)(), [Bm, Pm] = (0, hm.useState)(""), [Lm, bm] = (0, hm.useState)(""), [km, lm] = (0, hm.useState)(null), [Im, Nm] = (0, hm.useState)(!0), pm = mm => {
-         var xm;
-         mm = null !== (xm = mm) && void 0 !== xm ? xm : Bm;
-         const Am = (0, cm.lb)(mm, "new" === Hm || "existing" === Hm && mm !== Um);
-         return Am ? (lm(Dm(Am.translationKey, Am.params)), !1) : "new" === Hm && dm.find((Hm => Hm.name === mm)) ? (lm(Dm("worldBuilder:schematicAlreadyExists")), !1) : (lm(null), !0)
-       };
+       } = (0, Ym.A)();
```

#### 71. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L769-L822` → after: `L1181-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1181-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1181-L1195) · [Before (L769-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L769-L822)

```diff
-         className: "SaveSchematicWindow",
-         children: [(0, sm.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Dm("general:name")
-         }), (0, sm.jsx)(Qm.b, {
-           className: Fm()("SaveSchematicName", {
-             Error: km
-           }),
-           forcedText: Um,
-           onValueChange: mm => {
-             Pm(mm), pm(mm)
-           },
-           placeholderText: Dm("worldBuilder:schematicNamePlaceholder"),
-           maxLength: cm.eb
-         }), (0, sm.jsx)("h2", {
-           className: Fm()("SaveSchematicError", {
- ... (38 more removed lines; see GitHub link above)
+         className: Om()("BloxdForm MapTypeForm", {
+           BasicOptions: !Km
+         }),
+         children: [(0, cm.jsx)("div", {
+           className: "SectionTitle",
+           children: Fm("customLobby:mapType")
+         }), (0, cm.jsx)(am.e, {
+           level: 2,
+           className: "SectionBody",
+           children: xm.map((mm => Km || (0, nm.C)(mm) ? (0, cm.jsx)("button", {
+             type: "button",
+             className: Om()("MapType", {
+               Selected: Qm === mm
+             }),
+             disabled: ym,
```

#### 72. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L824-L950` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1197) · [Before (L824-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L824-L950)

```diff
-               pm() && xm(Im, Bm, Lm)
-             },
-             children: Dm("file" === Hm ? "general:download" : "general:save")
-           }), (0, sm.jsx)(am.N, {
-             className: "SaveSchematicButton",
-             onClick: Am,
-             children: Dm("general:cancel")
-           })]
-         })]
-       })
-     }
-     var jm = Um(1988),
-       Zm = Um(1511),
-       Cm = Um(1385);
-     async function nm(mm) {
-       var Hm;
- ... (111 more removed lines; see GitHub link above)
+               Xm(mm)
```

#### 73. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L952-L964` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1199-L1200) · [Before (L952-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L952-L964)

```diff
-             onChosenEdit: (Hm, Um, dm, xm) => {
-               const Am = {
-                 schematicId: Hm,
-                 name: Um,
-                 description: dm,
-                 includeLobbyCode: xm
-               };
-               mm = !0, nm(Hm).then((mm => {
-                 if (mm) Lm("save-to-profile", Am);
-                 else {
-                   Lm("cancel", {})
-                 }
-               }))
+             style: {
+               "--background-image": `url(${gm.n[mm]})`
```

#### 74. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L966-L1055` → after: `L1202-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1202-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1202-L1205) · [Before (L966-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L966-L1055)

```diff
-             onChosenNew: (mm, Hm, Um) => {
-               Lm("save-to-profile", {
-                 schematicId: null,
-                 name: mm,
-                 description: Hm,
-                 includeLobbyCode: Um
-               })
-             }
-           })
-         } else if ("Plugin|WorldBuilder|LoadSchematic" === mm) ! function(mm) {
-           let {
-             ownedSchematics: Hm,
-             onChosenFile: Um,
-             onChosenPreset: dm,
-             onClose: xm
-           } = mm;
- ... (74 more removed lines; see GitHub link above)
+             children: gm.l[mm]
+           }, mm) : null))
+         }), em]
+       })
```

#### 75. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1058` → after: `L1208-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1208-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1208-L1220) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1058)

```diff
-   8830: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
+     });
+     var am = Qm(8762);
+     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
+       strict: mm,
+       program: xm
+     })))))
+   },
+   8780: (mm, xm, Qm) => {
```

#### 76. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1070-L1073` → after: `L1232-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1232-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1232-L1235) · [Before (L1070-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1070-L1073)

```diff
-         textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
-         modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
-         skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
-         customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
+         textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
+         modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
+         skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
+         customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
```

#### 77. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1077` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1239) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1077)

```diff
-         animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
+         animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
```

#### 78. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1091` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1253) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1091)

```diff
-       f: () => dm
+       g: () => am
```

#### 79. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1094` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1256) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1094)

```diff
-   8826: (mm, Hm, Um) => {
+   8774: (mm, xm, Qm) => {
```

#### 80. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1096-L1097` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1258-L1259) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1096-L1097)

```diff
-       d: () => Dm,
-       g: () => Bm
+       b: () => nm,
+       e: () => gm
```

#### 81. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1099-L1100` → after: `L1261-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1261-L1262) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1099-L1100)

```diff
-     var dm = Um(3181),
-       xm = Um(8830);
+     var am = Qm(3154),
+       Xm = Qm(8780);
```

#### 82. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1110` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1272) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1110)

```diff
-       return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
+       return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
```

#### 83. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1113` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1275) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1113)

```diff
-   8729: (mm, Hm, Um) => {
+   8682: (mm, xm, Qm) => {
```

#### 84. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1117-L1119` → after: `L1278-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1278-L1280) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1117-L1119)

```diff
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
```

#### 85. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1121-L1122` → after: `L1282-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1282-L1283) · [Before (L1121-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1121-L1122)

```diff
-       i: () => hm,
-       k: () => bm,
+       f: () => Xm,
+       j: () => ym,
```

#### 86. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1126-L1127` → after: `L1287-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1287-L1289) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1126-L1127)

```diff
-       v: () => am,
-       x: () => km
+       t: () => am,
+       x: () => Fm,
+       y: () => bm
```

#### 87. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1167-L1168` → after: `L1329-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1329-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1329-L1343) · [Before (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1167-L1168)

```diff
-   8784: (mm, Hm, Um) => {
-     var dm = Um(8787);
+   39370: () => {},
+   8762: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       h: () => nm,
+       j: () => am,
+       l: () => Vm,
+       n: () => ym,
+       o: () => Xm,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
+       x: () => em
+     });
+     const am = 5;
```

#### 88. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1170` → after: `L1345-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1345-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1345-L1347) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1170)

```diff
-     function xm() {}
+     function Xm(mm) {
+       return mm === am
+     }
```

#### 89. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1172-L1178` → after: `L1349-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1349-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1349-L1364) · [Before (L1172-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1172-L1178)

```diff
-     function Am() {}
-     Am.resetWarningCache = xm, mm.exports = function() {
-       function mm(mm, Hm, Um, xm, Am, Dm) {
-         if (Dm !== dm) {
-           var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Bm.name = "Invariant Violation", Bm
-         }
+     function Om(mm) {
+       return [...mm.features]
+     }
+     const nm = 262144,
+       gm = 256,
+       Ym = 256;
+ 
+     function cm(mm) {
+       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
+       const xm = [];
+       for (const [Qm, am] of Object.entries(mm)) {
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         xm.push({
+           path: Qm,
+           source: am
+         })
```

#### 90. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1181-L1182` → after: `L1384-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L1384-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L1384-L1508) · [Before (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/146.js#L1181-L1182)

```diff
-       function Hm() {
-         return mm
+     function Km(mm) {
+       const xm = {};
+       for (const Qm of mm) xm[Qm.path] = Qm.source;
+       return xm
+     }
+ 
+     function ym(mm, xm) {
+       return mm < xm ? -1 : mm > xm ? 1 : 0
+     }
+ 
+     function em(mm) {
+       const xm = new TextEncoder;
+       let Qm = 0;
+       for (const {
+           source: am
+         }
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147];
+ export const ids = [147, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L7` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L4-L5) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L4-L7)

```diff
-   10760: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       return mm.active.reduce(((mm, Hm) => mm + Hm.cores), Hm)
-     }
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L9-L42` → after: `L7-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L7-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L7-L15) · [Before (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L9-L42)

```diff
-     function xm(mm, Hm, Um) {
-       const xm = Hm - mm.freeCores;
-       if (xm <= 0) return null;
-       const Am = dm(mm, Hm);
-       if (mm.ownedCores < Hm) return {
-         shortBy: xm,
-         kind: "ownTooFew",
-         owned: mm.ownedCores,
-         delegated: Am - Hm,
-         upgradeTo: Am
-       };
-       const Dm = Am - mm.ownedCores;
-       let Bm = 0;
-       const Pm = [],
-         Lm = [];
-       for (const dm of mm.active) dm.unlocked || dm.lockedUntil <= Um ? (Bm += dm.cores, Pm.push(dm)) : Lm.push(dm);
- ... (18 more removed lines; see GitHub link above)
+     function Xm() {}
+ 
+     function Om() {}
+     Om.resetWarningCache = Xm, mm.exports = function() {
+       function mm(mm, xm, Qm, Xm, Om, nm) {
+         if (nm !== am) {
+           var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gm.name = "Invariant Violation", gm
+         }
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L44-L51` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L17-L19) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L44-L51)

```diff
-       const km = hm[hm.length - 1],
-         Rm = Pm.findLast(((mm, Hm) => Hm > am && bm - km.cores + mm.cores >= Dm));
-       return void 0 !== Rm && (hm[hm.length - 1] = Rm), {
-         shortBy: xm,
-         kind: "locked",
-         until: Fm,
-         toEnd: hm,
-         upgradeTo: Am
+ 
+       function xm() {
+         return mm
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L55-L56` → after: `L69-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L69-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L69-L150) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L55-L56)

```diff
-     function Am(mm, Hm) {
-       return Hm && "ownTooFew" === (null === mm || void 0 === mm ? void 0 : mm.kind) && 0 === mm.owned && 0 === mm.delegated
+     function em(mm) {
+       let {
+         loading: xm,
+         schematics: Qm,
+         onSchematicPicked: am,
+         selectedSchematicIdList: Xm = [],
+         disableAutoExport: Ym
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)();
+       return (0, ym.jsxs)("div", {
+         className: "SchematicList",
+         children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
+           className: "NoSchematicsText",
+           children: cm("worldBuilder:noSavedSchematic")
+ ... (66 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L60` → after: `L154-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L154-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L154-L168) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L60)

```diff
-       return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
+       let {
+         ownedSchematics: xm,
+         currentWorldSchematicId: Qm,
+         onClose: am
+       } = mm;
+       Xm.NotificationProvider.showCustomPopup({
+         body: mm => (0, ym.jsx)(Fm, {
+           ownedSchematics: xm,
+           currentWorldSchematicId: Qm,
+           onClose: mm
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: am,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L63-L67` → after: `L173-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L173-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L173-L215) · [Before (L63-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L63-L67)

```diff
-       b: () => xm,
-       f: () => Dm,
-       j: () => dm,
-       k: () => Am
-     })
+       c: () => em
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
+ 
+     function em(mm) {
+       let {
+         game: xm,
+         defer: Qm = !1
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L69-L71` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L217-L219) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L69-L71)

```diff
-   10723: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => gm
+   8744: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Dm
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L73` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L221-L222) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L73)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L75-L97` → after: `L224-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L224-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L224-L233) · [Before (L75-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L75-L97)

```diff
-       Am = Um(7897),
-       Dm = Um(50),
-       Bm = Um(10725),
-       Pm = Um(10733),
-       Lm = Um(10738),
-       Fm = Um(10740),
-       hm = Um(7903),
-       bm = Um(1471),
-       am = Um(1844),
-       km = Um(1957),
-       Rm = Um(10747),
-       lm = Um(1946),
-       Im = Um(7958),
-       Nm = Um(1376),
-       sm = Um(5530),
-       pm = Um(10756),
- ... (7 more removed lines; see GitHub link above)
+       nm = Qm(8710),
+       gm = Qm(1949),
+       Ym = Qm(1469),
+       cm = Qm(6807),
+       Km = Qm(6967),
+       ym = Qm(1835),
+       em = Qm(6811),
+       Fm = Qm(8750),
+       bm = Qm(8767),
+       Vm = Qm(1375);
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L101-L103` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L237-L241) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L101-L103)

```diff
-         noneSold: Hm,
-         startOnCores: Um,
-         loadingLevels: dm
+         folderName: xm,
+         onTexturePackUpdated: Xm,
+         disabled: Dm = !1,
+         maxFileSizeMb: um,
+         packOwner: Pm
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L107-L130` → after: `L245-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L245-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L245-L333) · [Before (L107-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L107-L130)

```diff
-       } = (0, bm.I)(), {
-         plans: Am,
-         loadFailed: Dm,
-         retry: Bm,
-         purchaseUnderWay: Pm,
-         subscribeHeld: Fm,
-         notice: hm,
-         subscribePlan: am
-       } = (0, Lm.c)(cm.e);
-       return Dm ? (0, tm.jsx)(Xm.e, {
-         retry: Bm
-       }) : 0 === (null === Am || void 0 === Am ? void 0 : Am.length) ? Hm : null === Am && 0 === dm.length ? null === Hm ? null : (0, tm.jsx)("div", {
-         className: "MemberCoresPageMessage",
-         children: (0, tm.jsx)(km.e, {})
-       }) : (0, tm.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
+       async function rm(mm) {
+         Am(!0), Sm([]), Tm.current = null;
+         try {
+           const {
+             texturePackJson: xm,
+             warnings: am
+           } = await (0, cm.o)(mm);
+           if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
+           if (void 0 !== um) {
+             const mm = JSON.stringify(xm).length / 1048576;
+             if (mm > um) return void km(tm("customTexturePack:packTooBig", {
+               size: mm.toFixed(1),
+               max: um
+             }))
+           }
+ ... (73 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L132-L137` → after: `L335-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L335-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L335-L417) · [Before (L132-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L132-L137)

```diff
-           busy: Pm,
-           paymentPending: Fm,
-           notice: hm,
-           analyticsClick: {
-             id: "store.buy",
-             value: "memberCores"
+           children: [(0, Vm.jsx)("input", {
+             ...sm({
+               webkitdirectory: "true"
+             })
+           }), Jm && (0, Vm.jsx)("div", {
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, Vm.jsx)(gm.c, {})
+           }), !Jm && !Gm && xm && (0, Vm.jsxs)(Vm.Fragment, {
+             children: [(0, Vm.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, Vm.jsx)(ym.d, {
+                 name: "folder-image"
+               })
+             }), (0, Vm.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: xm
+ ... (67 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L139-L141` → after: `L419-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L419-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L419-L466) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L139-L141)

```diff
-           startOnCores: Um,
-           onChoose: mm => {
-             am(mm, "memberCores")
+           children: Km("general:chooseZip")
+         })]
+       })
+     }
+   },
+   8736: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Vm,
+       f: () => Dm
+     });
+     var am = Qm(6807),
+       Xm = Qm(3154),
+       Om = Qm(54),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(1523),
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L146-L152` → after: `L538-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L538-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L538-L615) · [Before (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L146-L152)

```diff
-     var Zm = Um(2838),
-       Cm = Um(10736),
-       nm = Um(5790),
-       om = Um(1814),
-       zm = Um(3097),
-       Jm = Um(10775),
-       um = Um(10792);
+   },
+   8750: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       f: () => nm,
+       i: () => Om
+     });
+     var am = Qm(8753);
+     const Xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];
+ 
+     function Om(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = {};
+       for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
+       return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
+     }
+ ... (62 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L156-L159` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L619) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L156-L159)

```diff
-         management: Hm,
-         renewalMoves: Um,
-         ownedCores: dm,
-         delegations: xm
+         onFilePicked: xm
```

#### 17. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L162-L196` → after: `L622-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L622-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L622-L651) · [Before (L162-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L162-L196)

```diff
-         t: Am,
-         selectedLanguage: Bm
-       } = (0, bm.I)(), [Fm, hm] = (0, Dm.useState)(!1), {
-         plans: am,
-         loadFailed: km,
-         retry: Rm
-       } = (0, Lm.c)(cm.e), {
-         subscription: lm,
-         levels: Im,
-         movingTo: Nm
-       } = Um, {
-         busy: sm,
-         change: pm
-       } = Hm, Mm = mm => (0, Jm.e)(Bm.code, mm, lm.info.currentPeriodEnd), Km = null === am ? null : (0, Pm.h)(am, Im), Qm = Im.every((mm => mm < dm)), qm = lm.actions.planChangedToday;
-       return (0, tm.jsxs)("section", {
-         className: "MemberCoresSection",
- ... (19 more removed lines; see GitHub link above)
+         t: Qm
+       } = (0, Vm.A)(), [am, Xm] = (0, ym.useState)(null), {
+         getRootProps: Om,
+         getInputProps: nm,
+         isDragActive: gm
+       } = (0, Ym.c)({
+         onDrop: mm => {
+           mm.length > 0 && Xm(mm[0])
+         },
+         useFsAccessApi: !1
+       }), cm = am && am.size > 1024 * bm.yc;
+       return (0, tm.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, tm.jsxs)("div", {
+           ...Om({
+             className: Km()("SchematicUpload", {
+ ... (14 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L200-L202` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L668-L670) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L200-L202)

```diff
-         }), !Fm && Im.length > 0 && 0 !== (null === Km || void 0 === Km ? void 0 : Km.length) && (0, tm.jsx)(zm.b, {
-           className: "MemberCoresRenewalLink",
-           disabled: sm || qm,
+         }), (0, tm.jsx)(Fm.l, {
+           disabled: cm || !am,
+           className: "SchematicUploadButton",
```

#### 19. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L204` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L672) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L204)

```diff
-             hm(!0)
+             !cm && am && xm(am)
```

#### 20. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L206-L270` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L674-L676) · [Before (L206-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L206-L270)

```diff
-           children: Qm ? Am("memberCores:moveDown") : Am("memberCores:changeAtRenewal", {
-             date: Mm("memberCores:changeAtRenewal")
-           })
-         }), Fm && km && (0, tm.jsx)(Xm.e, {
-           retry: Rm
-         }), Fm && !km && (0, tm.jsx)(Xm.c, {
-           plans: Km,
-           loadingLevels: Im,
-           actionLabel: () => Am("memberCores:moveOn", {
-             date: Mm("memberCores:moveOn")
-           }),
-           busy: sm,
-           notice: null,
-           closed: qm,
-           analyticsClick: {
-             id: "store.member_cores_renewal",
- ... (49 more removed lines; see GitHub link above)
+           children: cm ? Qm("worldBuilder:fileTooBig", {
+             maxSizeKb: bm.yc
+           }) : Qm("worldBuilder:upload")
```

#### 21. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L280` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L683-L686) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L280)

```diff
-         whereToLook: Um
+         ownedSchematics: xm,
+         onClose: Qm,
+         onChosenPreset: am,
+         onChosenFile: Xm
```

#### 22. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L284-L290` → after: `L690-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L690-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L690-L697) · [Before (L284-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L284-L290)

```diff
-       } = (0, bm.I)(), xm = null !== (Hm = (0, Km.g)()) && void 0 !== Hm ? Hm : [];
-       return 0 !== xm.length || Um ? (0, tm.jsxs)("section", {
-         className: "MemberCoresSection",
-         children: [0 === xm.length && (0, tm.jsx)("div", {
-           className: "MemberCoresNote",
-           children: dm("memberCores:emptyNote")
-         }), xm.length > 0 && (0, tm.jsxs)(tm.Fragment, {
+       } = (0, Vm.A)();
+       return (0, tm.jsxs)(tm.Fragment, {
+         children: [(0, tm.jsx)(Pm.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: Om("worldBuilder:loadSchematic")
+         }), (0, tm.jsxs)("div", {
+           className: "SchematicPopupBody",
```

#### 23. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L292-L293` → after: `L699-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L699-L700) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L292-L293)

```diff
-             className: "MemberCoresSectionTitle",
-             children: dm("memberCores:storePitch")
+             className: "SchematicPopupSubtitle",
+             children: Om("worldBuilder:chooseOneOfYourSchematics")
```

#### 24. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L295-L297` → after: `L702-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L702-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L702-L724) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L295-L297)

```diff
-             games: xm,
-             layout: "page",
-             analyticsValue: "page_game"
+             level: 2,
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, tm.jsx)(gm.e, {
+               schematics: xm,
+               onSchematicPicked: mm => {
+                 am(mm.schematicId), Qm()
+               },
+               loading: !1,
+               disableAutoExport: !0
+             })
+           }), (0, tm.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: Om("worldBuilder:uploadNewSchematic")
+           }), (0, tm.jsx)(Jm, {
+             onFilePicked: async mm => {
+               try {
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L300` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L727) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L300)

```diff
-       }) : null
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L303-L304` → after: `L734-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L734-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L734-L742) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L303-L304)

```diff
-     function gm() {
-       var mm, Hm, Um, dm, pm;
+     function Tm(mm) {
+       var xm;
+       let {
+         ownedSchematics: Qm,
+         onClose: am,
+         onChosenEdit: Xm,
+         onChosenNew: Om,
+         onChosenDownload: nm
+       } = mm;
```

#### 27. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L307-L334` → after: `L745-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L745-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L745-L750) · [Before (L307-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L307-L334)

```diff
-       } = (0, bm.I)(), {
-         isUserContextUpdating: Xm
-       } = (0, Nm.e)(), {
-         data: Zm,
-         failed: Cm
-       } = (0, Bm.g)(), nm = (0, Fm.g)(Pm.p, !0), om = (0, Lm.h)(nm), zm = (0, Lm.g)(nm), Jm = (0, Sm.g)(), um = (0, Im.h)(null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm.gamePath) && void 0 !== mm ? mm : null), [gm, ym] = (0, Dm.useState)(!1), Em = null !== (Hm = null = … [truncated]
-         className: "MemberCoresPageMessage",
-         children: (0, tm.jsx)("div", {
-           className: "MemberCoresPageMessageText",
-           children: cm("memberCores:noCores")
-         })
-       });
-       return (0, tm.jsxs)("div", {
-         className: xm()("MemberCoresPage", (0, Am.k)()),
-         children: [(0, tm.jsx)("div", {
-           className: "MemberCoresPageBackground",
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Vm.A)(), [cm, Km] = (0, ym.useState)("choose"), [em, bm] = (0, ym.useState)(null), [Dm, Jm] = (0, ym.useState)(null);
+       return (0, tm.jsxs)(tm.Fragment, {
+         children: [(0, tm.jsx)(Pm.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: Ym("worldBuilder:saveSchematic")
```

#### 28. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L336-L382` → after: `L752-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L752-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L752-L763) · [Before (L336-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L336-L382)

```diff
-           className: "MemberCoresPageBody",
-           children: [(0, tm.jsx)("h1", {
-             className: "MemberCoresPageTitle FullyFancyText",
-             children: cm("memberCores:title")
-           }), Gm && (0, tm.jsx)("div", {
-             className: "MemberCoresPageMessage",
-             children: (0, tm.jsx)(km.e, {})
-           }), null === Zm && !Gm && (0, tm.jsxs)("div", {
-             className: "MemberCoresPageMessage",
-             children: [(0, tm.jsx)(am.d, {
-               name: "face-dizzy"
-             }), (0, tm.jsx)("div", {
-               className: "MemberCoresPageMessageText",
-               children: cm("memberCores:loadFailed")
-             }), (0, tm.jsx)(lm.d, {
-               className: "MemberCoresButton",
- ... (31 more removed lines; see GitHub link above)
+           className: "SchematicPopupBody",
+           children: ["choose" === cm && (0, tm.jsxs)(tm.Fragment, {
+             children: [(0, tm.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Ym("worldBuilder:overwriteOneOfYourSchematics")
+             }), (0, tm.jsx)(um.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+               children: (0, tm.jsx)(gm.e, {
+                 schematics: Qm,
+                 onSchematicPicked: mm => {
+                   bm(mm.schematicId), Jm("existing"), Km("save")
```

#### 29. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L384-L415` → after: `L765-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L765-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L765-L784) · [Before (L384-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L384-L415)

```diff
-                 onClick: um,
-                 children: cm("memberCores:backToGame", {
-                   game: Jm.gameName
-                 })
-               }), (0, tm.jsx)("div", {
-                 className: "MemberCoresNote",
-                 children: cm("memberCores:joinOnReturn", {
-                   membership: Jm.membership
-                 })
-               })]
-             }), null !== zm && (0, tm.jsx)(Tm, {
-               management: nm,
-               renewalMoves: zm,
-               ownedCores: Zm.ownedCores,
-               delegations: Em
-             }), Em.length > 0 && (0, tm.jsxs)("section", {
- ... (16 more removed lines; see GitHub link above)
+                 loading: !1,
+                 disableAutoExport: !1
+               })
+             }), (0, tm.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Ym("general:otherOptions")
+             }), (0, tm.jsxs)("div", {
+               className: "OtherOptions",
+               children: [(0, tm.jsx)(Fm.l, {
+                 className: "ChooseUploadSchematicButton",
+                 onClick: () => {
+                   Jm("new"), Km("save")
+                 },
+                 children: Ym("worldBuilder:saveAsNewSchematic")
+               }), (0, tm.jsx)(Fm.f, {
+                 className: "ChooseUploadSchematicButton",
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L439-L441` → after: `L802-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L802-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L802-L1025) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L439-L441)

```diff
-     function xm(mm, Hm, Um) {
-       const xm = (0, dm.s)(mm, Hm),
-         Am = Um.map((mm => {
+     function rm(mm) {
+       let {
+         type: xm,
+         prepopName: Qm,
+         ownedSchematics: am,
+         onSubmit: Xm,
+         onBack: Om
+       } = mm;
+       const {
+         t: nm
+       } = (0, Vm.A)(), [gm, Ym] = (0, ym.useState)(""), [cm, em] = (0, ym.useState)(""), [bm, Dm] = (0, ym.useState)(null), [um, Pm] = (0, ym.useState)(!0), Jm = mm => {
+         var Xm;
+         mm = null !== (Xm = mm) && void 0 !== Xm ? Xm : gm;
+         const Om = (0, Sm.ib)(mm, "new" === xm || "existing" === xm && mm !== Qm);
+         return Om ? (Dm(nm(Om.translationKey, Om.params)), !1) : "new" === xm && am.find((xm => xm.name === mm)) ? (Dm(nm("worldBuilder:schematicAlreadyExists")), !1) : (Dm(null), !0)
+       };
+ ... (208 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L443-L444` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1027-L1030) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L443-L444)

```diff
-             membershipName: Hm,
-             game: Um
+             ownedSchematics: xm,
+             onChosenFile: Qm,
+             onChosenPreset: am,
+             onClose: Xm
```

#### 32. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L446-L448` → after: `L1032-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1032-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1032-L1041) · [Before (L446-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L446-L448)

```diff
-           return null === Um ? Hm : (0, dm.F)(xm, "memberCores:membershipInGame", {
-             membership: Hm,
-             game: Um.name
+           em.NotificationProvider.showCustomPopup({
+             body: mm => (0, tm.jsx)(Am, {
+               ownedSchematics: xm,
+               onChosenFile: Qm,
+               onChosenPreset: am,
+               onClose: mm
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: Xm,
+             unlockPointerKey: "schematicLoaderPopup"
```

#### 33. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L450-L453` → after: `L1043-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1043-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1043-L1137) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L450-L453)

```diff
-         }));
-       return new Intl.ListFormat(xm, {
-         type: "conjunction"
-       }).format(Am)
+         }({
+           ownedSchematics: xm,
+           onChosenFile: async mm => {
+             const xm = am.CK.from(await mm.arrayBuffer()),
+               {
+                 gameNameWithVariation: Xm,
+                 lobbyName: gm
+               } = (0, nm.e)();
+             await (0, Gm.postBinaryWithMetricsCookiesAndCustomResponse)(`${Qm}/schematic/upload-schematic`, Om.n["upload-schematic"].toBuffer({
+               gameNameWithVariation: Xm,
+               lobbyName: gm,
+               schematic: xm
+             }), {
+               retries: 1
+             }, Gm.HttpPayloadType.json)
+           },
+ ... (79 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L456` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1144) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L456)

```diff
-   8672: (mm, Hm, Um) => {
+   8774: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L458` → after: `L1146-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1146-L1147) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L458)

```diff
-       c: () => bm
+       b: () => nm,
+       e: () => gm
```

#### 36. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L460-L468` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/147.js#L1149-L1151) · [Before (L460-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/147.js#L460-L468)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+     var am = Qm(3154),
+       Xm = Qm(8780);
+     let Om = null;
```
