# Changed — Bundle Modifications Report (Part 007 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `7 / 73` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L60-L70` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L75-L80) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L60-L70)

```diff
-     var rk = jk(1867),
-       Yk = jk(8041),
-       Qk = jk(1413);
-     const wk = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
+     let uE = !1;
+     const OE = [];
+ 
+     function pE() {
+       return uE
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L73-L103` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L83-L86) · [Before (L73-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L73-L103)

```diff
-       let {
-         diagnostics: Rk,
-         more: jk = 0,
-         t: rk
-       } = kk;
-       return (0, Qk.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [Rk.map(((kk, Rk) => {
-           const jk = (0, Yk.h)(kk),
-             Tk = function(kk, Rk) {
-               const jk = (0, Yk.d)(null !== kk && void 0 !== kk ? kk : []);
-               if (0 === jk.length) return null;
-               return jk.map((kk => kk.map((kk => Rk(wk[kk]))).join(", "))).join("; ")
-             }(kk.variants, rk);
-           return (0, Qk.jsxs)("li", {
-             children: [jk && (0, Qk.jsx)("span", {
- ... (15 more removed lines; see GitHub link above)
+       if (uE === EE) return !1;
+       uE = EE;
+       for (const mE of OE) mE();
+       return !0
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L107-L123` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L90) · [Before (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L107-L123)

```diff
-       let {
-         className: Rk,
-         label: jk,
-         diagnostics: Yk,
-         t: wk
-       } = kk;
-       return 0 === Yk.length ? null : (0, Qk.jsxs)(Qk.Fragment, {
-         children: [(0, Qk.jsxs)("div", {
-           className: Rk,
-           children: [(0, Qk.jsx)(rk.e, {
-             name: "triangle-exclamation"
-           }), " ", wk(jk)]
-         }), (0, Qk.jsx)(Tk, {
-           diagnostics: Yk,
-           t: wk
-         })]
- ... (1 more removed lines; see GitHub link above)
+       OE.push(EE)
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L126` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L93) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L126)

```diff
-   10102: (kk, Rk, jk) => {
+   42438: (EE, mE, XE) => {
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L128-L129` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L95) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L128-L129)

```diff
-       e: () => Lk,
-       h: () => Dk
+       e: () => uE
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L131-L142` → after: `L97-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L97-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L97-L137) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L131-L142)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(7986),
-       Tk = jk(1982),
-       ck = jk(1867),
-       yk = jk(1528),
-       Uk = jk(10109),
-       Ak = jk(6178),
-       Ck = jk(8041),
-       Ek = jk(8048),
-       Gk = jk(1413);
+     class uE {
+       constructor(EE) {
+         this.events = EE, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(EE, mE) {
+         if (null === EE) return this.recent.length = 0, void this.endEpisode(mE);
+         if (this.sampleSum += EE, this.sampleCount++, this.recent.push(EE), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, EE), this.episode.sum += EE, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const XE = function(EE) {
+           let mE = 0;
+           for (const XE of EE) mE += XE;
+           return mE / EE.length
+         }(this.recent);
+         this.minWindowAvg = null === this.minWindowAvg ? XE : Math.min(this.minWindowAvg, XE), null === this.episode && XE < 20 ? (this.episode = {
+           startedAtMs: mE - 5e3,
+           minFps: Math.min(...this.recent),
+           sum: 5 * XE,
+ ... (25 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L145-L200` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L140) · [Before (L145-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L145-L200)

```diff
-       let {
-         busy: Rk,
-         disabled: jk,
-         onFiles: rk,
-         footer: Yk
-       } = kk;
-       const {
-         t: Uk
-       } = (0, yk.D)(), {
-         getRootProps: Ak,
-         getInputProps: Ck,
-         isDragActive: Lk,
-         open: Dk
-       } = (0, wk.e)({
-         onDrop: rk,
-         noClick: !0,
- ... (40 more removed lines; see GitHub link above)
+       return EE < 15 ? "<15" : EE < 30 ? "15-30" : EE < 50 ? "30-50" : "50+"
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L204-L220` → after: `L144-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L144-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L144-L281) · [Before (L204-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L204-L220)

```diff
-       const {
-         t: Rk
-       } = (0, yk.D)(), [jk, Yk] = (0, rk.useState)(!1), [Qk, wk] = (0, rk.useState)(null), Tk = (0, rk.useRef)(!1);
-       return {
-         loading: jk,
-         error: Qk,
-         setError: wk,
-         onFiles: async function(jk) {
-           if (!Tk.current) {
-             Tk.current = !0, Yk(!0), wk(null);
-             try {
-               await kk(await (0, Uk.c)(jk))
-             } catch (rk) {
-               rk instanceof Ak.b ? wk((0, Ck.k)(Rk, rk.translationKey, rk.params)) : (console.error("Failed to load the shader pack", rk), wk(Rk("shaderPack:unexpectedError")))
-             } finally {
-               Tk.current = !1, Yk(!1)
- ... (1 more removed lines; see GitHub link above)
+       return Math.round(10 * EE) / 10
+     }
+   },
+   42403: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE
+     });
+     var uE = XE(1700);
+ 
+     function OE(EE) {
+       if ("error" === EE.type) {
+         const {
+           error: mE,
+           filename: XE
+         } = EE;
+         return mE instanceof Error && (XE.startsWith(window.location.origin) || XE.startsWith("wasm://"))
+ ... (122 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L226` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L434) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L226)

```diff
-   8041: (kk, Rk, jk) => {
+   41791: (EE, mE, XE) => {
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L438-L441) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L230)

```diff
-       k: () => Qk
+       j: () => OE,
+       m: () => UE,
+       q: () => qE,
+       s: () => cE
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L232-L233` → after: `L443-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L443-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L443-L446) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L232-L233)

```diff
-     var rk = jk(5754);
-     const Yk = [kk => kk.strict ? "strict" : "nonStrict", kk => kk.program];
+     var uE = XE(41793);
+     const OE = "data-camera-fade",
+       pE = "data-catches-game-presses",
+       lE = "data-camera-fade-layer";
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L235-L239` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L448-L449) · [Before (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L235-L239)

```diff
-     function Qk(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rk = {};
-       for (const Yk in jk) rk[Yk] = `\0${Yk}\0`;
-       return kk(Rk, rk).replace(/\0(\w+)\0/g, ((kk, Rk) => jk[Rk]))
+     function UE(EE) {
+       return EE instanceof Element && EE.hasAttribute(pE)
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L243` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L454) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L243)

```diff
-       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
+       DE = EE
```

#### 21. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L246-L250` → after: `L457-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L457-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L457-L462) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L246-L250)

```diff
-     function Tk(kk) {
-       const Rk = new Map(kk.map((kk => [ck(kk).join("."), kk])));
-       if (0 === Rk.size) return [];
-       const jk = Uk([...Rk.values()]);
-       return 0 === jk[0].length ? [] : jk
+     function CE() {
+       const EE = document.createElement("div"),
+         {
+           style: mE
+         } = EE;
+       return mE.position = "absolute", mE.left = "0", mE.right = "0", mE.pointerEvents = "none", EE
```

#### 22. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L254` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L466-L467) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L254)

```diff
-       return Yk.map((Rk => Rk(kk)))
+       const mE = CE();
+       return mE.style[EE] = "0", mE.style.height = 100 * uE.b + "%", mE.style.background = "#000000", mE.style.pointerEvents = "auto", cE(mE), mE
```

#### 23. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L259-L267` → after: `L471-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L471-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L471-L477) · [Before (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L259-L267)

```diff
-       const Rk = Yk.map((Rk => new Set(kk.map(Rk)))),
-         jk = Rk.reduce(((kk, Rk) => kk * Rk.size), 1),
-         rk = Rk.every(((kk, Rk) => 1 === kk.size || kk.size === yk[Rk]));
-       if (jk === kk.length && rk) return [Yk.filter(((kk, jk) => 1 === Rk[jk].size)).map((Rk => Rk(kk[0])))];
-       let Qk = null;
-       for (let wk = 0; wk < Yk.length; wk++) {
-         if (1 === Rk[wk].size) continue;
-         const jk = Ak(kk, Yk[wk]).flatMap(Uk);
-         (null === Qk || jk.length < Qk.length) && (Qk = jk)
+       EE.setAttribute(pE, "");
+       const mE = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       EE.addEventListener("mousedown", ME), EE.addEventListener("contextmenu", LE);
+       for (const XE of mE) EE.addEventListener(XE, LE);
+       return () => {
+         EE.removeAttribute(pE), EE.removeEventListener("mousedown", ME), EE.removeEventListener("contextmenu", LE);
+         for (const XE of mE) EE.removeEventListener(XE, LE)
```

#### 24. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L272-L274` → after: `L481-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L481-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L481-L527) · [Before (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L272-L274)

```diff
-     function Ak(kk, Rk) {
-       const jk = new Map;
-       for (const Yk of kk) {
+     function LE(EE) {
+       EE.preventDefault(), EE.stopPropagation()
+     }
+ 
+     function ME(EE) {
+       LE(EE);
+       const mE = document.activeElement;
+       mE instanceof HTMLElement && mE !== document.body && mE.blur()
+     }
+     class eE {
+       constructor(EE) {
+         this.getContainer = EE, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(EE, mE) {
+         var XE;
+         if (!this.elements && mE <= 0) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L276-L277` → after: `L529-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L529-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L529-L547) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L276-L277)

```diff
-         const kk = Rk(Yk);
-         jk.set(kk, [...null !== (rk = jk.get(kk)) && void 0 !== rk ? rk : [], Yk])
+         const uE = EE !== this.markedHost;
+         if (!uE && mE === this.markedCovered) return !1;
+         var pE, lE;
+         uE && (null === (pE = this.markedHost) || void 0 === pE || null === (lE = pE.parentElement) || void 0 === lE || lE.removeAttribute(OE));
+         return null === EE || void 0 === EE || null === (XE = EE.parentElement) || void 0 === XE || XE.setAttribute(OE, mE ? "covered" : ""), this.markedHost = EE, this.markedCovered = mE, uE
+       }
+       getElements() {
+         if (this.elements) return this.elements;
+         const EE = IE("top"),
+           mE = IE("bottom");
+         EE.style.transform = "translateY(-100%)", mE.style.transform = "translateY(100%)";
+         const XE = CE();
+         XE.style.top = "0", XE.style.bottom = "0", XE.style.display = "none", XE.setAttribute(lE, "");
+         const uE = this.getContainer();
+         return uE.appendChild(EE), uE.appendChild(mE), EE.getBoundingClientRect(), this.elements = {
+           fade: XE,
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L282` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L551) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L282)

```diff
-   10150: (kk, Rk, jk) => {
+   41793: (EE, mE, XE) => {
```

#### 27. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L284` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L553-L554) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L284)

```diff
-       d: () => Ck
+       b: () => uE,
+       c: () => OE
```

#### 28. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L286-L293` → after: `L556-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L556-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L556-L570) · [Before (L286-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L286-L293)

```diff
-     var rk = jk(76),
-       Yk = jk(7891),
-       Qk = jk(1528),
-       wk = jk(7887),
-       Tk = jk(1413);
-     const ck = "\ue000",
-       yk = "\ue001",
-       Uk = new RegExp(`([${ck}${yk}])`);
+     const uE = .12,
+       OE = 1 - 2 * uE
+   },
+   42420: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE,
+       e: () => UE,
+       h: () => DE
+     });
+     const uE = new Map,
+       OE = [];
+ 
+     function pE() {
+       for (const EE of OE) EE()
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L296-L306` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L573-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L573-L581) · [Before (L296-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L296-L306)

```diff
-       let {
-         href: Rk,
-         text: jk
-       } = kk;
-       return (0, Tk.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: Rk,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: jk
-       })
+       var mE;
+       return uE.set(EE, (null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : 0) + 1), pE(), () => {
+         const mE = uE.get(EE) - 1;
+         0 === mE ? uE.delete(EE) : uE.set(EE, mE), pE()
+       }
+     }
+ 
+     function UE() {
+       return [...uE.keys()]
```

#### 30. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L310-L330` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L585) · [Before (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L310-L330)

```diff
-       let {
-         className: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, Qk.D)(), Ck = jk("shaderPackListing:bloxdhubHelp", {
-         site: ck,
-         docs: yk
-       }).split(Uk);
-       return (0, Tk.jsx)("p", {
-         className: Rk,
-         children: Ck.map(((kk, Rk) => kk === ck ? (0, Tk.jsx)(Ak, {
-           href: Yk.i,
-           text: Yk.c
-         }, Rk) : kk === yk ? (0, Tk.jsx)(Ak, {
-           href: wk.e,
- ... (5 more removed lines; see GitHub link above)
+       OE.push(EE)
```

#### 31. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L333-L335` → after: `L588-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L588-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L588-L598) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L333-L335)

```diff
-   10088: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       ShaderPackPublishForm: () => dk
+   42423: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => eE,
+       c: () => AE,
+       e: () => PE,
+       f: () => CE,
+       i: () => ME,
+       m: () => cE,
+       n: () => qE,
+       p: () => LE,
+       r: () => IE
```

#### 32. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L337-L353` → after: `L600-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L600-L608) · [Before (L337-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L337-L353)

```diff
-     var rk = jk(76),
-       Yk = jk(7891),
-       Qk = jk(429),
-       wk = jk(5760),
-       Tk = jk(1867),
-       ck = jk(1970),
-       yk = jk(2307),
-       Uk = jk(1454),
-       Ak = jk(10093),
-       Ck = jk(10102),
-       Ek = jk(2015),
-       Gk = jk(1528),
-       Lk = jk(10111),
-       Dk = jk(10133),
-       bk = jk(7887),
-       Bk = jk(10150),
- ... (1 more removed lines; see GitHub link above)
+     var uE = XE(41090);
+     const OE = {
+       memoryBytes: () => 0,
+       busy: () => !1
+     };
+     let pE = null,
+       lE = null,
+       UE = null,
+       DE = OE;
```

#### 33. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L356-L494` → after: `L611-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L611-L615) · [Before (L356-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L356-L494)

```diff
-       var Rk, jk, Ak;
-       let {
-         existing: dk,
-         onPublished: Sk
-       } = kk;
-       const {
-         t: qk
-       } = (0, Gk.D)(), {
-         userContext: nk,
-         isUserContextUpdating: Kk
-       } = (0, Uk.d)(), [ak, pk] = (0, rk.useState)(null), [zk, Fk] = (0, rk.useState)(0), [Hk, Zk] = (0, rk.useState)(null !== (Rk = null === dk || void 0 === dk ? void 0 : dk.name) && void 0 !== Rk ? Rk : ""), tk = (0, rk.useRef)(Hk), Xk = (0, rk.useRef)(""), xk = kk => {
-         tk.current = kk, Zk(kk)
-       }, [Jk, Nk] = (0, rk.useState)(null !== (jk = null === dk || void 0 === dk ? void 0 : dk.description) && void 0 !== jk ? jk : ""), vk = (0, rk.useRef)(Jk), fk = (0, rk.useRef)(""), ik = kk => {
-         vk.current = kk, Nk(kk)
-       }, [Vk, sk] = (0, rk.useState)(!1), {
-         loading: uk,
- ... (123 more removed lines; see GitHub link above)
+       pE = EE
+     }
+ 
+     function CE() {
+       return pE
```

#### 34. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L498-L533` → after: `L619-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L619-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L619-L643) · [Before (L498-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L498-L533)

```diff
-       var Rk;
-       let {
-         picked: jk
-       } = kk;
-       const {
-         t: rk
-       } = (0, Gk.D)(), {
-         validation: Yk
-       } = jk;
-       if (null === Yk) return (0, Ik.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: rk("shaderPackListing:publishUnchecked")
-       });
-       if (!Yk.ok) {
-         const {
-           forWarnings: kk,
- ... (20 more removed lines; see GitHub link above)
+       lE = EE, DE = null === EE ? OE : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE
+     }
+ 
+     function cE() {
+       return lE
+     }
+ 
+     function LE(EE) {
+       UE = EE
+     }
+ 
+     function ME() {
+       return UE
+     }
+ 
+     function eE() {
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L535-L552` → after: `L645-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L645-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L645-L662) · [Before (L535-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L535-L552)

```diff
-       return (0, Ik.jsxs)(Ik.Fragment, {
-         children: [(0, Ik.jsxs)("div", {
-           className: "ShaderPackPublishNote Ready",
-           children: [(0, Ik.jsx)(Tk.e, {
-             name: "circle-check"
-           }), " ", rk("shaderPackListing:publishReady")]
-         }), (0, Ik.jsx)(Ak.i, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:offInStrict",
-           diagnostics: Yk.offInStrict,
-           t: rk
-         }), (0, Ik.jsx)(Ak.i, {
-           className: "ShaderPackPublishNote Warning",
-           label: "shaderPack:notEveryBrowser",
-           diagnostics: null !== (Rk = Yk.warnings) && void 0 !== Rk ? Rk : [],
-           t: rk
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function PE() {
+       var EE, mE;
+       return AE(null !== (EE = null === (mE = lE) || void 0 === mE ? void 0 : mE.recorder.current) && void 0 !== EE ? EE : null, DE.busy(), DE.memoryBytes())
+     }
+   },
+   41090: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE,
+       f: () => OE,
+       h: () => pE
+     });
+     const uE = 1024,
+       OE = 1024 * uE;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L555` → after: `L665-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L665-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L665-L687) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L555)

```diff
-   10133: (kk, Rk, jk) => {
+   9625: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => uE,
+       g: () => pE,
+       j: () => OE,
+       n: () => lE,
+       q: () => DE,
+       r: () => UE
+     });
+     const uE = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       OE = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       pE = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       lE = 3;
+ 
+     function UE(EE) {
+       return void 0 === EE ? -1 : OE.indexOf(EE)
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L561-L567` → after: `L694-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L694-L701) · [Before (L561-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L561-L567)

```diff
-     var rk = jk(5727),
-       Yk = jk(10138),
-       Qk = jk(10144),
-       wk = jk(5810),
-       Tk = jk(798);
-     const ck = 100,
-       yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const uE = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((EE => `Key${EE}`)), ...Array.from({
+         length: 10
+       }, ((EE, mE) => `Digit${mE}`)), ...Array.from({
+         length: 12
+       }, ((EE, mE) => `F${mE+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((EE, mE) => `Numpad${mE}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       OE = new Map(uE.map(((EE, mE) => [EE, mE])));
```

#### 38. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L571-L581` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L705) · [Before (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L571-L581)

```diff
-       const jk = null !== (Rk = kk.warnings) && void 0 !== Rk ? Rk : [],
-         rk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && yk.some((Rk => kk.message.includes(Rk))) && jk.some((Rk => Rk.file === kk.file && Rk.line === kk.line))));
-       return rk ? {
-         forWarnings: rk,
-         errors: jk,
-         warnings: []
-       } : {
-         forWarnings: rk,
-         errors: kk.errors,
-         warnings: jk
-       }
+       return null !== (mE = OE.get(EE)) && void 0 !== mE ? mE : 0
```

#### 39. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L584-L649` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L709-L710) · [Before (L584-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L584-L649)

```diff
-     function Ak(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
-       return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
-     }
-     async function Ck(kk, Rk, jk, Yk) {
-       if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
-       const Qk = await
-       function(kk) {
-         return (0, Tk.d)(kk, "validate the shader pack")
-       }(Yk);
-       if (!Qk) return null;
-       if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
-       const wk = await async function(kk) {
-         try {
-           return await kk.requestDevice()
-         } catch (Rk) {
- ... (50 more removed lines; see GitHub link above)
+     function UE(EE) {
+       return /^Key[A-Z]$/.test(EE) ? "letter" : /^(Digit|Numpad)\d$/.test(EE) ? "digit" : lE.has(EE) ? "symbol" : null
```

#### 40. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L652-L660` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/165.js#L714-L715) · [Before (L652-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/165.js#L652-L660)

```diff
-     function Gk(kk, Rk, jk) {
-       return {
-         headerVersion: (0, Qk.pageShaderPackValidationVersion)(kk),
-         ok: 0 === Rk.length,
-         errors: Rk.slice(0, ck),
-         moreErrors: Math.max(0, Rk.length - ck),
-         offInStrict: jk.offInStrict,
-         warnings: jk.warnings
-       }
+     function qE(EE) {
+       return 1 << DE.indexOf(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (145 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L3)

```diff
- export const ids = [166];
+ export const ids = [166, 287];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L5)

```diff
-   9458: (kk, Rk, jk) => {
+   38571: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L7-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L6) · [Before (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L7-L13)

```diff
-       Graph: () => ik,
-       debug: () => Hj,
-       default: () => oj,
-       graphlib: () => Qk,
-       layout: () => Gj,
-       util: () => Zj,
-       version: () => wR
+       EverythingMenu: () => ge
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L15-L246` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L8-L34) · [Before (L15-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L15-L246)

```diff
-     var rk = Object.defineProperty,
-       Yk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? rk(kk, Rk, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: jk
-       }) : kk[Rk] = jk)(kk, "symbol" != typeof Rk ? Rk + "" : Rk, jk),
-       Qk = {};
-     ((kk, Rk) => {
-       for (var jk in Rk) rk(kk, jk, {
-         get: Rk[jk],
-         enumerable: !0
-       })
-     })(Qk, {
-       Graph: () => ik,
-       alg: () => bk
- ... (216 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(1441),
+       lE = XE(1222),
+       UE = XE(4247),
+       DE = XE(129),
+       qE = XE(1530),
+       CE = XE(2630),
+       IE = XE(6951),
+       cE = XE(1922),
+       LE = XE(25),
+       ME = XE(1394),
+       eE = XE(1401),
+       AE = XE(1979),
+       PE = XE(452),
+       oE = XE(756),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L248-L249` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L36-L37) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L248-L249)

```diff
-     function Uk(kk, Rk) {
-       void 0 !== kk[Rk] && !--kk[Rk] && delete kk[Rk]
+     function QE(EE) {
+       return zE.has(EE) ? CE.gameBridge.lookup("DH", null) : null
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L252-L259` → after: `L40-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L40-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L40-L43) · [Before (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L252-L259)

```diff
-     function Ak(kk, Rk, jk, rk) {
-       let Yk = "" + Rk,
-         Qk = "" + jk;
-       if (!kk && Yk > Qk) {
-         let kk = Yk;
-         Yk = Qk, Qk = kk
-       }
-       return Yk + "\x01" + Qk + "\x01" + (void 0 === rk ? "\0" : rk)
+     function SE(EE) {
+       if (!(0, oE.H)(LE.e.get("clientEscMenuOptions")[EE])) return LE.e.get("clientEscMenuOptions")[EE];
+       const mE = QE(EE);
+       return null !== mE ? mE[zE.get(EE)] : hE.f.getItem(EE)
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L262-L263` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L46-L47) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L262-L263)

```diff
-     function Ck(kk, Rk) {
-       return Ak(kk, Rk.v, Rk.w, Rk.name)
+     function iE(EE, mE, XE) {
+       return null !== XE && EE >= mE && XE > EE
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L267-L274` → after: `L51-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L51-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L51-L59) · [Before (L267-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L267-L274)

```diff
-       let Rk = {
-           options: {
-             directed: kk.isDirected(),
-             multigraph: kk.isMultigraph(),
-             compound: kk.isCompound()
-           },
-           nodes: Gk(kk),
-           edges: Lk(kk)
+       let mE, XE = null;
+       const uE = {
+         own(uE) {
+           const OE = function(EE, mE) {
+             if ((0, oE.H)(hE.f.getItem(EE))) return null;
+             const XE = "vertical" === zE.get(EE) ? 1 : 0;
+             return (0, yE.e)((0, IE.g)()[XE], mE[XE], (0, TE.d)(mE)[XE])
+           }(EE, uE);
+           return void 0 !== mE && OE === mE || (XE = OE), XE
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L276-L277` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L61-L66) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L276-L277)

```diff
-         jk = kk.graph();
-       return void 0 !== jk && (Rk.value = structuredClone(jk)), Rk
+         toSave(EE, XE, OE) {
+           const pE = uE.own(OE);
+           return mE = iE(EE, XE, pE) ? pE : EE, mE
+         }
+       };
+       return uE
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L280-L288` → after: `L69-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L69-L73) · [Before (L280-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L280-L288)

```diff
-     function Gk(kk) {
-       return kk.nodes().map((Rk => {
-         let jk = kk.node(Rk),
-           rk = kk.parent(Rk),
-           Yk = {
-             v: Rk
-           };
-         return void 0 !== jk && (Yk.value = jk), void 0 !== rk && (Yk.parent = rk), Yk
-       }))
+     function RE(EE, mE, XE) {
+       return uE => {
+         const OE = mE.own(XE);
+         return iE(uE, EE, OE) ? `\u2066${`${OE}\xa0\u2192\xa0${uE}`}\u2069` : String(uE)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L291-L299` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L76-L86) · [Before (L291-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L291-L299)

```diff
-     function Lk(kk) {
-       return kk.edges().map((Rk => {
-         let jk = kk.edge(Rk),
-           rk = {
-             v: Rk.v,
-             w: Rk.w
-           };
-         return void 0 !== Rk.name && (rk.name = Rk.name), void 0 !== jk && (rk.value = jk), rk
-       }))
+     function BE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
+       if ("useTouchControls" === EE) return void(0, jE.c)(mE);
+       EE in LE.e.get("clientEscMenuOptions") && LE.e.setClientEscMenuOptions({
+         [EE]: mE
+       });
+       const uE = QE(EE);
+       null !== uE && CE.gameBridge.send("setChunkAddDistance", {
+         ...uE,
+         [zE.get(EE)]: mE
+       }), hE.f.setItem(EE, XE)
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L303-L378` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L94) · [Before (L303-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L303-L378)

```diff
-       let Rk = new ck(kk.options);
-       return void 0 !== kk.value && Rk.setGraph(kk.value), kk.nodes.forEach((kk => {
-         Rk.setNode(kk.v, kk.value), kk.parent && Rk.setParent(kk.v, kk.parent)
-       })), kk.edges.forEach((kk => {
-         Rk.setEdge({
-           v: kk.v,
-           w: kk.w,
-           name: kk.name
-         }, kk.value)
-       })), Rk
-     }
-     Tk({}, {
-       read: () => Dk,
-       write: () => Ek
-     });
-     var bk = {};
- ... (60 more removed lines; see GitHub link above)
+       return Object.keys(EE).some((EE => EE.startsWith("__reactFiber$")))
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L382-L491` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L99-L100) · [Before (L382-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L382-L491)

```diff
-       let Rk, jk = {},
-         rk = [];
- 
-       function Yk(rk) {
-         var Qk, wk;
-         rk in jk || (jk[rk] = !0, Rk.push(rk), null == (Qk = kk.successors(rk)) || Qk.forEach(Yk), null == (wk = kk.predecessors(rk)) || wk.forEach(Yk))
-       }
-       return kk.nodes().forEach((function(kk) {
-         Rk = [], Yk(kk), Rk.length && rk.push(Rk)
-       })), rk
-     }
-     var lk = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (94 more removed lines; see GitHub link above)
+       var mE;
+       return (null !== (mE = EE.textContent) && void 0 !== mE ? mE : "").replace(/\s+/g, " ").trim()
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L494-L497` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L103-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L103-L112) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L494-L497)

```diff
-     function nk(kk, Rk, jk) {
-       return kk.nodes().reduce((function(rk, Yk) {
-         return rk[Yk] = qk(kk, Yk, Rk, jk), rk
-       }), {})
+     function wE(EE) {
+       for (const mE of function(EE) {
+           const mE = new Set;
+           for (const XE of EE.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) mE.add(XE);
+           for (const XE of [EE, ...EE.querySelectorAll(NE)])
+             for (const EE of XE.children) mE.add(EE);
+           return [...mE]
+         }(EE))
+         if (!xE(mE) || !mE.matches(NE) && gE.test(FE(mE))) return mE;
+       return null
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L501-L534` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L116) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L501-L534)

```diff
-       let Rk = 0,
-         jk = [],
-         rk = {},
-         Yk = [];
- 
-       function Qk(wk) {
-         var Tk;
-         let ck = rk[wk] = {
-           onStack: !0,
-           lowlink: Rk,
-           index: Rk++
-         };
-         if (jk.push(wk), null == (Tk = kk.successors(wk)) || Tk.forEach((function(kk) {
-             if (kk in rk) {
-               let Rk = rk[kk];
-               null != Rk && Rk.onStack && (ck.lowlink = Math.min(ck.lowlink, Rk.index))
- ... (18 more removed lines; see GitHub link above)
+       return EE.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L538` → after: `L121-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L121-L127) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L538)

```diff
-       return Kk(kk).filter((function(Rk) {
+       const mE = document.createTreeWalker(EE, NodeFilter.SHOW_TEXT, {
+         acceptNode: EE => {
+           var mE, XE;
+           return vE.has(null !== (mE = null === (XE = EE.parentElement) || void 0 === XE ? void 0 : XE.tagName.toUpperCase()) && void 0 !== mE ? mE : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
+         }
+       });
+       for (let pE = mE.nextNode(); null !== pE; pE = mE.nextNode()) {
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L540-L542` → after: `L129-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L129-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L129-L135) · [Before (L540-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L540-L542)

```diff
-         let rk = Rk[0];
-         return !!rk && (Rk.length > 1 || 1 === Rk.length && (null != (jk = kk.outEdges(rk, rk)) ? jk : []).length > 0)
-       }))
+         const EE = (null !== (XE = pE.textContent) && void 0 !== XE ? XE : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== EE) {
+           var uE, OE;
+           return (null !== (uE = null === (OE = EE.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === OE ? void 0 : OE[0]) && void 0 !== uE ? uE : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         }
+       }
+       return ""
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L546-L586` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L138-L140) · [Before (L546-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L546-L586)

```diff
-     function zk(kk, Rk, jk) {
-       return function(kk, Rk, jk) {
-         let rk = {},
-           Yk = kk.nodes();
-         return Yk.forEach((function(kk) {
-           let Qk = {};
-           rk[kk] = Qk, Qk[kk] = {
-             distance: 0,
-             predecessor: ""
-           }, Yk.forEach((function(Rk) {
-             kk !== Rk && (Qk[Rk] = {
-               distance: Number.POSITIVE_INFINITY,
-               predecessor: ""
-             })
-           })), jk(kk).forEach((function(jk) {
-             let rk = jk.v === kk ? jk.w : jk.v,
- ... (25 more removed lines; see GitHub link above)
+     function VE(EE, mE) {
+       const XE = GE(mE).slice(0, 40) || "blank";
+       return `${(GE(EE.toLowerCase())||"none").slice(0,Math.max(23,fE.lb-1-XE.length))}:${XE}`.slice(0, fE.lb)
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L588-L592` → after: `L142-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L142-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L142-L169) · [Before (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L588-L592)

```diff
-     var Fk = class extends Error {
-       constructor(kk) {
-         super(kk), this.name = "CycleException"
-       }
-     };
+     const YE = ["bug", "feedback"],
+       kE = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
+       rE = ["idea", "balance", "like", "dislike", "other"],
+       ZE = {
+         bug: kE,
+         feedback: rE
+       },
+       dE = ["minor", "moderate", "urgent"];
+     const aE = ["image/png", "image/jpeg", "image/webp"],
+       tE = [...aE, "video/mp4", "video/webm"];
+     const Em = {
+         stringLength: 200,
+         userAgentLength: 500,
+         routeLength: 300,
+         deviceLines: 12,
+         deviceLineLength: 200,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L595-L603` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L172-L173) · [Before (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L595-L603)

```diff
-       let Rk = {},
-         jk = {},
-         rk = [];
-       if (kk.sinks().forEach((function Yk(Qk) {
-           var wk;
-           if (Qk in jk) throw new Fk;
-           Qk in Rk || (jk[Qk] = !0, Rk[Qk] = !0, null == (wk = kk.predecessors(Qk)) || wk.forEach(Yk), delete jk[Qk], rk.push(Qk))
-         })), Object.keys(Rk).length !== kk.nodeCount()) throw new Fk;
-       return rk
+       var mE;
+       return (new TextEncoder).encode(null !== (mE = JSON.stringify(EE)) && void 0 !== mE ? mE : "").length
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L607-L611` → after: `L177-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L177-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L177-L191) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L607-L611)

```diff
-       try {
-         Hk(kk)
-       } catch (Rk) {
-         if (Rk instanceof Fk) return !1;
-         throw Rk
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var EE, mE;
+           const XE = null !== (EE = null === (mE = lm.userContextManager.peekCurrentUserContext()) || void 0 === mE ? void 0 : mE.getMetricsCookies()) && void 0 !== EE ? EE : null;
+           return Um - (null === XE ? 4096 : qm(XE) + 512)
+         }(),
+         XE = EE;
+       for (const uE of Dm) {
+         if (qm(XE) <= mE) break;
+         const EE = {
+           ...XE.context
+         };
+         delete EE[uE], XE = {
+           ...XE,
+           context: EE
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L613` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L193) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L613)

```diff
-       return !0
+       return XE
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L616-L626` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L209-L211) · [Before (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L616-L626)

```diff
-     function tk(kk, Rk, jk, rk, Yk) {
-       Array.isArray(Rk) || (Rk = [Rk]);
-       let Qk = Rk => {
-           var jk;
-           return null != (jk = kk.isDirected() ? kk.successors(Rk) : kk.neighbors(Rk)) ? jk : []
-         },
-         wk = {};
-       return Rk.forEach((function(Rk) {
-         if (!kk.hasNode(Rk)) throw new Error("Graph does not have node: " + Rk);
-         Yk = Xk(kk, Rk, "post" === jk, wk, Qk, rk, Yk)
-       })), Yk
+     function hm(EE, mE) {
+       const XE = 10 ** mE;
+       return Math.round(EE * XE) / XE
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L629-L632` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L214-L215) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L629-L632)

```diff
-     function Xk(kk, Rk, jk, rk, Yk, Qk, wk) {
-       return Rk in rk || (rk[Rk] = !0, jk || (wk = Qk(wk, Rk)), Yk(Rk).forEach((function(Rk) {
-         wk = Xk(kk, Rk, jk, rk, Yk, Qk, wk)
-       })), jk && (wk = Qk(wk, Rk))), wk
+     function jm(EE, mE) {
+       return `${hm(EE,1)}x${hm(mE,1)}`
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L635-L638` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L218-L219) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L635-L638)

```diff
-     function xk(kk, Rk, jk) {
-       return tk(kk, Rk, jk, (function(kk, Rk) {
-         return kk.push(Rk), kk
-       }), [])
+     function zm(EE, mE, XE, uE) {
+       return `${jm(EE,mE)}+${hm(XE,1)}+${hm(uE,1)}`
```

#### 26. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L641-L642` → after: `L222-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L222-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L222-L235) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L641-L642)

```diff
-     function Jk(kk, Rk) {
-       return xk(kk, Rk, "post")
+     function Qm() {
+       var EE, mE;
+       const XE = [`inner ${jm(window.innerWidth,window.innerHeight)}`, `screen ${jm(window.screen.width,window.screen.height)}`],
+         uE = window.visualViewport;
+       uE && XE.push(`visual ${zm(uE.width,uE.height,uE.offsetLeft,uE.offsetTop)}@${hm(uE.scale,2)}`), XE.push(`dpr ${hm(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hm.s)() ? "yes" : "no"));
+       const OE = null === (EE = window.screen.orientation) || void 0 === EE ? void 0 : EE.type;
+       OE && XE.push(`orientation ${OE}`);
+       const pE = null !== (mE = document.getElementById("wasm-game-canvas")) && void 0 !== mE ? mE : document.getElementById("noa-canvas");
+       if (pE) {
+         const EE = pE.getBoundingClientRect(),
+           mE = "hidden" === getComputedStyle(pE).visibility ? " hidden" : "";
+         XE.push(`canvas ${zm(EE.width,EE.height,EE.left,EE.top)}${mE}`)
+       } else XE.push("canvas none");
+       return XE.join(" ")
```

#### 27. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L644-L646` → after: `L237-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L237-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L237-L309) · [Before (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L644-L646)

```diff
- 
-     function Nk(kk, Rk) {
-       return xk(kk, Rk, "pre")
+     let Sm = null;
+     var im = XE(2458);
+     async function sm(EE) {
+       const mE = Em,
+         uE = (0, om.d)(),
+         OE = {
+           build: "" === uE ? String(Im.d) : `${Im.d}+${uE}`,
+           client: Am.m.client,
+           site: JE.siteUsed,
+           userAgent: navigator.userAgent.slice(0, mE.userAgentLength),
+           language: Jm.c.get().getCurrentLanguageCode()
+         },
+         pE = (0, ym.peekVisitSessionId)();
+       null !== pE && (OE.visitSessionId = pE);
+       const lE = (0, Lm.b)().route.slice(0, mE.routeLength);
+       "" !== lE && (OE.route = lE), OE.viewport = function() {
+ ... (57 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L649` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L320) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L649)

```diff
-     function vk(kk, Rk) {
+     function Fm() {
```

#### 29. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L651-L653` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L322-L323) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L651-L653)

```diff
-       let rk, Yk = new ck,
-         Qk = {},
-         wk = new lk;
+       return !0 === (null !== (EE = fm) && void 0 !== EE ? EE : Km) && !gm
+     }
```

#### 30. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L655-L676` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L325-L329) · [Before (L655-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L655-L676)

```diff
-       function Tk(kk) {
-         let jk = kk.v === rk ? kk.w : kk.v,
-           Yk = wk.priority(jk);
-         if (void 0 !== Yk) {
-           let Tk = Rk(kk);
-           Tk < Yk && (Qk[jk] = rk, wk.decrease(jk, Tk))
-         }
-       }
-       if (0 === kk.nodeCount()) return Yk;
-       kk.nodes().forEach((function(kk) {
-         wk.add(kk, Number.POSITIVE_INFINITY), Yk.setNode(kk)
-       }));
-       let yk = kk.nodes()[0];
-       void 0 !== yk && wk.decrease(yk, 0);
-       let Uk = !1;
-       for (; wk.size() > 0;) {
- ... (6 more removed lines; see GitHub link above)
+     function wm() {
+       for (const mE of [...Nm]) try {
+         mE()
+       } catch (EE) {
+         console.warn("A player report listener threw", EE)
```

#### 31. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L681-L702` → after: `L333-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L333-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L333-L336) · [Before (L681-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L681-L702)

```diff
-     function fk(kk, Rk, jk, rk) {
-       return function(kk, Rk, jk, rk) {
-         if (void 0 === jk) return qk(kk, Rk, jk, rk);
-         let Yk = !1,
-           Qk = kk.nodes();
-         for (let wk = 0; wk < Qk.length; wk++) {
-           let Tk = Qk[wk];
-           if (void 0 === Tk) continue;
-           let ck = rk(Tk);
-           for (let kk = 0; kk < ck.length; kk++) {
-             let Rk = ck[kk];
-             if (!Rk) continue;
-             let rk = Rk.v === Tk ? Rk.v : Rk.w;
-             jk({
-               v: rk,
-               w: rk === Rk.v ? Rk.w : Rk.v
- ... (6 more removed lines; see GitHub link above)
+     function Gm() {
+       return null !== Wm || null !== fm || performance.now() < xm || (Wm = (0, Bm.j)(Rm.L).catch((EE => (console.warn("The player reports flag couldn't be read", EE), null))).then((EE => {
+         Wm = null;
+         const mE = Fm();
```

#### 32. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L704-L705` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L338-L339) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L704-L705)

```diff
-         return null != (jk = kk.outEdges(Rk)) ? jk : []
-       })
+         null === EE || EE.II ? (xm = performance.now() + 6e4, Km = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.on) && void 0 !== XE ? XE : null) : fm = EE.on, Fm() !== mE && wm()
+       }))), Fm()
```

#### 33. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L709-L712` → after: `L342-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L342-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L342-L361) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L709-L712)

```diff
-     function Vk(kk, Rk, jk, rk) {
-       let Yk = rk;
-       for (; kk.hasNode(Yk);) Yk = kR(rk);
-       return jk.dummy = Rk, kk.setNode(Yk, jk), Yk
+     function nm(EE) {
+       const {
+         maxAttachments: mE,
+         contentTypes: XE
+       } = function(EE) {
+         return EE ? {
+           maxAttachments: 2,
+           contentTypes: aE
+         } : {
+           maxAttachments: 5,
+           contentTypes: tE
+         }
+       }(EE);
+       return {
+         maxFiles: mE,
+         contentTypes: XE,
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L715-L723` → after: `L364-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L364-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L364-L369) · [Before (L715-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L715-L723)

```diff
-     function sk(kk) {
-       let Rk = new ik({
-         multigraph: kk.isMultigraph()
-       }).setGraph(kk.graph());
-       return kk.nodes().forEach((jk => {
-         kk.children(jk).length || Rk.setNode(jk, kk.node(jk))
-       })), kk.edges().forEach((jk => {
-         Rk.setEdge(jk, kk.edge(jk))
-       })), Rk
+     function Vm() {
+       return nm(function() {
+         var EE;
+         const mE = null === (EE = lm.userContextManager.peekCurrentUserContext()) || void 0 === EE ? void 0 : EE.signedInAccountId();
+         return void 0 === mE || null === mE
+       }())
```

#### 35. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L727-L736` → after: `L373-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L373-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L373-L391) · [Before (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L727-L736)

```diff
-       let jk, rk, Yk = kk.x,
-         Qk = kk.y,
-         wk = Rk.x - Yk,
-         Tk = Rk.y - Qk,
-         ck = kk.width / 2,
-         yk = kk.height / 2;
-       if (!wk && !Tk) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(Tk) * ck > Math.abs(wk) * yk ? (Tk < 0 && (yk = -yk), jk = yk * wk / Tk, rk = yk) : (wk < 0 && (ck = -ck), jk = ck, rk = ck * Tk / wk), {
-         x: Yk + jk,
-         y: Qk + rk
+       let {
+         kind: XE,
+         category: uE,
+         severity: OE,
+         text: pE,
+         files: lE
+       } = EE;
+       if (!(XE in ZE)) return "invalid";
+       if (!ZE[XE].includes(uE)) return "badCategory";
+       if (! function(EE, mE) {
+           return void 0 === mE || null === mE ? "bug" !== EE : dE.includes(mE)
+         }(XE, OE)) return "badSeverity";
+       if (pE.length < mE.minTextLength) return "textTooShort";
+       if (pE.length > mE.maxTextLength) return "textTooLong";
+       if (lE.length > mE.maxFiles) return "tooManyAttachments";
+       for (const UE of lE) {
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L739-L746` → after: `L395-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L395-L416) · [Before (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L739-L746)

```diff
- 
-     function Pk(kk) {
-       let Rk = RR(ek(kk) + 1).map((() => []));
-       return kk.nodes().forEach((jk => {
-         let rk = kk.node(jk),
-           Yk = rk.rank;
-         void 0 !== Yk && (Rk[Yk] || (Rk[Yk] = []), Rk[Yk][rk.order] = jk)
-       })), Rk
+     async function km(EE, mE) {
+       const XE = new Set,
+         uE = new Set;
+       return await Promise.all(EE.map((async EE => {
+         const OE = mE[EE.index];
+         void 0 === OE || uE.has(EE.index) || (uE.add(EE.index), await async function(EE, mE) {
+           try {
+             const XE = await fetch(EE.uploadUrl, {
+                 method: "PUT",
+                 headers: EE.headers,
+                 body: mE,
+                 credentials: "omit",
+                 referrerPolicy: "no-referrer",
+                 signal: (0, Om.y)(Xm.u + (0, Xm.y)(mE.size))
+               }),
+               uE = XE.ok || 412 === XE.status;
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L749-L752` → after: `L419-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L419-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L419-L422) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L749-L752)

```diff
-     function mk(kk, Rk, jk, rk) {
-       let Yk = {
-         width: 0,
-         height: 0
+     function rm(EE) {
+       if (!(EE instanceof um.d)) return {
+         ok: !1,
+         reason: "failed"
```

#### 38. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L754-L769` → after: `L424-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L424-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L424-L453) · [Before (L754-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L754-L769)

```diff
-       return arguments.length >= 4 && (Yk.rank = jk, Yk.order = rk), Vk(kk, "border", Yk, Rk)
-     }
-     var hk = 65535;
- 
-     function gk(kk, Rk) {
-       if (Rk.length > hk) {
-         let jk = function(kk) {
-           let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk,
-             jk = [];
-           for (let rk = 0; rk < kk.length; rk += Rk) {
-             let Yk = kk.slice(rk, rk + Rk);
-             jk.push(Yk)
-           }
-           return jk
-         }(Rk);
-         return kk(...jk.map((Rk => kk(...Rk))))
+       if (435 === EE.httpCode) {
+         const mE = EE.responseBody,
+           XE = function(EE) {
+             return "string" === typeof EE && mm.includes(EE)
+           }(null === mE || void 0 === mE ? void 0 : mE.reason) ? mE.reason : "invalid";
+         return "disabled" === XE ? (function() {
+           const EE = Fm();
+           gm = !0, EE && wm()
+         }(), {
+           ok: !1,
+           reason: XE
+         }) : "rateLimited" === XE ? {
+           ok: !1,
+           reason: XE
+         } : {
+           ok: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L775-L779` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L458-L460) · [Before (L775-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L775-L779)

```diff
-       let Rk = kk.nodes().map((Rk => {
-         let jk = kk.node(Rk).rank;
-         return void 0 === jk ? Number.MIN_VALUE : jk
-       }));
-       return gk(Math.max, Rk)
+       return (0, lm.postJsonWithMetricsCookiesAndJsonResponse)(`${pm.clientSideServerUrls.indexUrl}/index/player-report/submit`, EE, {
+         retries: 0
+       })
```

#### 40. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L781-L783` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L462) · [Before (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L781-L783)

```diff
- 
-     function Wk(kk, Rk) {
-       let jk = Date.now();
+     async function dm(EE) {
```

#### 41. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L785-L787` → after: `L464-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L464-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L464-L519) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L785-L787)

```diff
-         return Rk()
-       } finally {
-         console.log(kk + " time: " + (Date.now() - jk) + "ms")
+         if (!1 === fm || gm) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const XE = {
+             ...EE,
+             text: EE.text.trim(),
+             files: [...EE.files]
+           },
+           uE = Ym(XE, Vm());
+         if (null !== uE) return {
+           ok: !1,
+           reason: "refused",
+           refusal: uE
+         };
+         const OE = XE.files.map((EE => ({
+ ... (40 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L791-L792` → after: `L523-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L523-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L523-L533) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L791-L792)

```diff
-     function Ok(kk, Rk) {
-       return Rk()
+     function am() {
+       const [EE, mE] = (0, uE.useState)(Gm);
+       return (0, uE.useEffect)((() => {
+         const EE = () => {
+           mE(Gm())
+         };
+         return EE(), XE = EE, Nm.add(XE), () => {
+           Nm.delete(XE)
+         };
+         var XE
+       }), []), EE
```

#### 43. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L794` → after: `L535-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L535-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L535-L544) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L794)

```diff
-     var Mk = 0;
+     var tm = XE(38587),
+       EX = XE(38592),
+       mX = XE(1991),
+       XX = XE(1897),
+       uX = XE(2001),
+       OX = XE(2306),
+       pX = XE(10156),
+       lX = XE(38621),
+       UX = XE(4464),
+       DX = XE(1412);
```

#### 44. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L797-L798` → after: `L547-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L547-L552) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L797-L798)

```diff
-       return kk + "" + ++Mk
-     }
+       let {
+         setApplySettingsCallback: mE
+       } = EE;
+       const {
+         clientEscMenuOptions: XE
+       } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(6400), [CE, IE] = (0, uE.useState)(3600), [cE, ME] = (0, uE.useState)(!1), [eE, AE] = (0, uE.useState)(!1);
```

#### 45. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L800-L821` → after: `L554-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L554-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L554-L684) · [Before (L800-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L800-L821)

```diff
-     function RR(kk, Rk) {
-       let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Rk && (Rk = kk, kk = 0);
-       let rk = kk => kk < Rk;
-       jk < 0 && (rk = kk => Rk < kk);
-       let Yk = [];
-       for (let Qk = kk; rk(Qk); Qk += jk) Yk.push(Qk);
-       return Yk
-     }
- 
-     function jR(kk, Rk) {
-       let jk = {};
-       for (let rk of Rk) void 0 !== kk[rk] && (jk[rk] = kk[rk]);
-       return jk
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       function PE(EE) {
+         const mE = "screenshot" === EE ? UE : pE;
+         mE(!0);
+         const XE = cE ? "normals" : eE ? "depth" : null;
+         lX.devTools.downloadScene(EE, {
+           width: DE,
+           height: CE,
+           colouring: XE
+         }).catch((EE => {
+           console.error("Couldn't download the scene", EE)
+         })).finally((() => {
+           mE(!1)
+         }))
+       }
+       return (0, DX.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+ ... (115 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L823` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L686-L694) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L823)

```diff
-     var YR = "\0";
+     var CX = XE(3951),
+       IX = XE(5683),
+       cX = XE(38382),
+       LX = XE(4887),
+       MX = XE(4904),
+       eX = XE(1595),
+       AX = XE(780);
+     var PX = XE(2050),
+       oX = XE(38355);
```

#### 47. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L825-L842` → after: `L696-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L696-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L696-L735) · [Before (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L825-L842)

```diff
-     function QR(kk, Rk, jk) {
-       var rk, Yk, Qk, wk, Tk, ck;
-       if (!(kk && Rk && jk && "edge" === Rk.dummy && "edge" === jk.dummy && Rk.edgeObj && jk.edgeObj && kk[Rk.edgeObj.v] && kk[jk.edgeObj.v] && kk[Rk.edgeObj.w] && kk[jk.edgeObj.w])) return 0;
-       let yk = !0;
-       Rk.edgeObj.w === jk.edgeObj.w && (yk = !1);
-       let Uk = yk ? null != (Yk = null == (rk = kk[Rk.edgeObj.v]) ? void 0 : rk.rank) ? Yk : NaN : null != (wk = null == (Qk = kk[Rk.edgeObj.w]) ? void 0 : Qk.rank) ? wk : NaN,
-         Ak = Object.entries(kk).find((kk => {
-           var jk, rk;
-           return (null == (jk = kk[1].edgeObj) ? void 0 : jk.v) === Rk.edgeObj.v && (null == (rk = kk[1].edgeObj) ? void 0 : rk.w) === Rk.edgeObj.w && kk[1].rank === Uk
-         })),
-         Ck = Object.entries(kk).find((kk => {
-           var Rk, rk;
-           return (null == (Rk = kk[1].edgeObj) ? void 0 : Rk.v) === jk.edgeObj.v && (null == (rk = kk[1].edgeObj) ? void 0 : rk.w) === jk.edgeObj.w && kk[1].rank === Uk
-         }));
-       if (!Ak || !Ck) return 0;
-       let Ek = null != (Tk = Ak[1].order) ? Tk : NaN,
- ... (2 more removed lines; see GitHub link above)
+     function JX() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         userContext: mE
+       } = (0, pE.d)(), XE = (0, PX.useNavigatePreserveSearch)();
+       return (0, DX.jsxs)("div", {
+         className: "AccountSettingsInGameNameRow",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsInGameName",
+           children: (0, eX.e)(mE.getPlayerName(), !DE.featureFlags.canSeeRealPlayerNames)
+         }), (0, DX.jsxs)(mX.V, {
+           className: "AccountSettingsEditName",
+           title: EE("playerProfile:changeName"),
+           onClick: () => {
+             (0, DE.isMobile)() && DE.featureFlags.canChangeName && function() {
+ ... (24 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L844` → after: `L737-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L737-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L737-L751) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L844)

```diff
-     var wR = "3.1.1";
+     var TX = XE(4485),
+       yX = XE(2823),
+       bX = XE(2930),
+       HX = XE(38364),
+       hX = XE(2032),
+       jX = XE(460),
+       zX = XE(728),
+       QX = XE(4155),
+       SX = XE(2752),
+       iX = XE(6792),
+       sX = XE(1565),
+       RX = XE(4705),
+       BX = XE(1850),
+       fX = XE(4636),
+       KX = XE(5117);
```

#### 49. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L847` → after: `L754-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L754-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L754-L767) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L847)

```diff
-       kk._prev._next = kk._next, kk._next._prev = kk._prev, delete kk._next, delete kk._prev
+       let {
+         preview: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)(), uE = (0, KX.k)(mE, "store:retiredRankRefundText"), OE = mE.premiumCurrency.toLocaleString();
+       return (0, DX.jsx)(DX.Fragment, {
+         children: XE("store:retiredRankRefundText", {
+           time: uE,
+           amount: OE,
+           superFriendLimit: (0, sX.b)([zX.r.rank]),
+           friendLimit: (0, sX.b)([])
+         })
+       })
```

#### 50. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L851-L929` → after: `L771-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L771-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L771-L776) · [Before (L851-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L851-L929)

```diff
-       if ("_next" !== kk && "_prev" !== kk) return Rk
-     }
-     var yR = class {
-         constructor() {
-           Yk(this, "_sentinel");
-           let kk = {};
-           kk._next = kk._prev = kk, this._sentinel = kk
-         }
-         dequeue() {
-           let kk = this._sentinel,
-             Rk = kk._prev;
-           if (Rk !== kk) return TR(Rk), Rk
-         }
-         enqueue(kk) {
-           let Rk = this._sentinel;
-           kk._prev && kk._next && TR(kk), kk._next = Rk._next, Rk._next._prev = kk, Rk._next = kk, kk._prev = Rk
- ... (63 more removed lines; see GitHub link above)
+       BX.NotificationProvider.showAlertPopup({
+         title: EE,
+         textOpts: mE,
+         confirmText: "general:ok",
+         unlockPointerKey: "retiredRankRefund"
+       })
```

#### 51. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L932-L947` → after: `L779-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L779-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L779-L781) · [Before (L932-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L932-L947)

```diff
-     function CR(kk, Rk, jk, rk, Yk) {
-       let Qk = [],
-         wk = Yk ? Qk : void 0;
-       return (kk.inEdges(rk.v) || []).forEach((rk => {
-         let wk = kk.edge(rk),
-           Tk = kk.node(rk.v);
-         Yk && Qk.push({
-           v: rk.v,
-           w: rk.w
-         }), Tk.out -= wk, ER(Rk, jk, Tk)
-       })), (kk.outEdges(rk.v) || []).forEach((rk => {
-         let Yk = kk.edge(rk),
-           Qk = rk.w,
-           wk = kk.node(Qk);
-         wk.in -= Yk, ER(Rk, jk, wk)
-       })), kk.removeNode(rk.v), wk
+     function xX(EE, mE, XE) {
+       const uE = mE instanceof um.d ? mE.errorMessageForUser : null;
+       null === uE && console.error(`Retired rank refund: ${EE} failed:`, mE), WX(null !== uE && void 0 !== uE ? uE : XE)
```

#### 52. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L950-L952` → after: `L784-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L784-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L784-L828) · [Before (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L950-L952)

```diff
-     function ER(kk, Rk, jk) {
-       var rk, Yk, Qk;
-       jk.out ? jk.in ? null == (Qk = kk[jk.out - jk.in + Rk]) || Qk.enqueue(jk) : null == (Yk = kk[kk.length - 1]) || Yk.enqueue(jk) : null == (rk = kk[0]) || rk.enqueue(jk)
+     function NX(EE) {
+       let {
+         className: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)(), [OE, pE] = (0, uE.useState)(!1);
+       return (0, DX.jsx)(mX.j, {
+         className: mE,
+         loading: OE,
+         analyticsClick: {
+           id: "store.retired_rank_refund"
+         },
+         onClick: () => {
+           pE(!0), async function() {
+             let EE;
+ ... (29 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L955` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L840) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L955)

```diff
-     function GR(kk, Rk) {
+     function ZX(EE) {
```

#### 54. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L957-L965` → after: `L842-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L842-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L842-L861) · [Before (L957-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L957-L965)

```diff
-       ("greedy" === kk.graph().acyclicer ? AR(kk, (jk = kk, kk => jk.edge(kk).weight)) : function(kk, Rk) {
-         let jk = [],
-           rk = {},
-           Yk = {};
- 
-         function Qk(Rk) {
-           Object.hasOwn(Yk, Rk) || (Yk[Rk] = !0, rk[Rk] = !0, kk.outEdges(Rk).forEach((kk => {
-             Object.hasOwn(rk, kk.w) ? jk.push(kk) : Qk(kk.w)
-           })), delete rk[Rk])
+       let {
+         className: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)(), OE = function() {
+         const {
+           userContext: EE
+         } = (0, pE.d)(), {
+           superRankInfo: mE
+         } = EE, XE = (0, jX.fc)(mE) ? mE.tier : null, uE = null === XE ? null : (0, zX.k)(XE), OE = null === uE ? null : {
+           entitlementId: uE,
+           placementId: (0, QX.l)(zX.f.id).placementId,
+           renewalPlacementIdOf: EE => (0, VX.e)({
+             productId: EE
+           }) ? YX.u : null
+ ... (4 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L967-L992` → after: `L863-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L863-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L863-L873) · [Before (L967-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L967-L992)

```diff
- 
-         function wk(Qk) {
-           var Tk;
-           Object.hasOwn(Yk, Qk) || (Yk[Qk] = !0, rk[Qk] = !0, null == (Tk = kk.outEdges(Qk)) || Tk.forEach((Yk => {
-             var Tk, ck;
-             Object.hasOwn(rk, Yk.w) || (null == (Tk = Rk.node(Qk)) ? void 0 : Tk.rank) > (null == (ck = Rk.node(Yk.w)) ? void 0 : ck.rank) && function(kk, Rk, jk) {
-               let rk = new Set;
- 
-               function Yk(Rk) {
-                 var Qk;
-                 if (kk.sources().includes(Rk)) return !0;
-                 rk.add(Rk);
-                 for (let wk of null != (Qk = kk.inEdges(Rk)) ? Qk : [])
-                   if ((wk.v !== jk.v || wk.w !== jk.w) && !rk.has(wk.v) && Yk(wk.v)) return !0;
-                 return !1
-               }
- ... (10 more removed lines; see GitHub link above)
+       }(), lE = null === OE.tierId ? "" : uE((0, QX.l)(OE.tierId).nameKey), UE = null === (mE = OE.subscription) || void 0 === mE ? void 0 : mE.info, DE = void 0 !== UE && (0, VX.e)({
+         productId: (0, kX.e)(UE)
+       });
+       return (0, DX.jsx)(rX.e, {
+         management: OE,
+         name: lE,
+         weeklyName: DE ? uE("store:weeklyPlan", {
+           rank: lE
+         }) : null,
+         className: XE
+       })
```

#### 56. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L996-L1017` → after: `L887-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L887-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L887-L917) · [Before (L996-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L996-L1017)

```diff
-       kk.graph().dummyChains = [], kk.edges().forEach((Rk => function(kk, Rk) {
-         let jk, rk, Yk, Qk = Rk.v,
-           wk = kk.node(Qk).rank,
-           Tk = Rk.w,
-           ck = kk.node(Tk).rank,
-           yk = Rk.name,
-           Uk = kk.edge(Rk),
-           Ak = Uk.labelRank;
-         if (ck === wk + 1) return;
-         for (kk.removeEdge(Rk), Yk = 0, ++wk; wk < ck; ++Yk, ++wk) Uk.points = [], rk = {
-           width: 0,
-           height: 0,
-           edgeLabel: Uk,
-           edgeObj: Rk,
-           rank: wk
-         }, jk = Vk(kk, "edge", rk, "_d"), wk === Ak && (rk.width = Uk.width, rk.height = Uk.height, rk.dummy = "edge-label", rk.labelpos = Uk.labelpos), kk.setEdge(Qk, jk, {
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: mE,
+         selectedLanguage: XE
+       } = (0, qE.F)(), {
+         userContext: OE
+       } = (0, pE.d)(), {
+         superRankInfo: lE
+       } = OE, UE = (0, Eu.usePurchasesAllowed)(), DE = EE && ((0, jX.fc)(lE) || OE.ranksMayChange) && UE, {
+         accountId: CE,
+         data: IE
+       } = (0, Xu.h)(Ou.d, DE);
+       if ((0, uE.useEffect)((() => {
+           if (DE) return Ou.d.watchAccount(), Ou.d.refreshOnPush(uu.e, "billing")
+         }), [DE]), !DE || !(0, jX.fc)(lE) || null === IE || CE !== OE.whamm) return null;
+       const cE = (0, zX.k)(lE.tier),
+         LE = null === cE ? null : (0, lu.e)(IE, cE, Date.now());
+ ... (15 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1021-L1030` → after: `L925-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L925-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L925-L958) · [Before (L1021-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1021-L1030)

```diff
-       let Rk = {};
-       kk.sources().forEach((function jk(rk) {
-         let Yk = kk.node(rk);
-         if (Object.hasOwn(Rk, rk)) return Yk.rank;
-         Rk[rk] = !0;
-         let Qk = kk.outEdges(rk),
-           wk = Qk ? Qk.map((Rk => null == Rk ? Number.POSITIVE_INFINITY : jk(Rk.w) - kk.edge(Rk).minlen)) : [],
-           Tk = gk(Math.min, wk);
-         return Tk === Number.POSITIVE_INFINITY && (Tk = 0), Yk.rank = Tk
-       }))
+       let {
+         subscribable: mE,
+         days: XE,
+         price: OE,
+         buying: pE,
+         onBuyDays: lE
+       } = EE;
+       const {
+         t: UE
+       } = (0, qE.F)(), [DE, CE] = (0, uE.useState)(Eu.subscriptionsSold), IE = (0, Du.h)(mE && DE), cE = mE && DE && !IE;
+       return (0, DX.jsxs)(DX.Fragment, {
+         children: [mE && (0, DX.jsx)("div", {
+           className: "AccountSettingsHyperRankSubscribe",
+           children: (0, DX.jsx)(qu.d, {
+             onOfferedChange: CE,
+             source: "accountSettings"
+ ... (18 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1033-L1034` → after: `L965-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L965-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L965-L997) · [Before (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1033-L1034)

```diff
-     function bR(kk, Rk) {
-       return kk.node(Rk.w).rank - kk.node(Rk.v).rank - kk.edge(Rk).minlen
+     function Pu() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         data: mE,
+         failed: XE
+       } = (0, Xu.h)(eu.i, !0);
+       return 0 === (null === mE || void 0 === mE ? void 0 : mE.length) || null === mE && !XE ? null : (0, DX.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: EE("paymentHistory:title")
+         }), null === mE && XE && (0, DX.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: EE("paymentHistory:loadFailed")
+         }), null !== mE && (0, DX.jsx)("ul", {
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1036-L1046` → after: `L999-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L999-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L999-L1007) · [Before (L1036-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1036-L1046)

```diff
-     var BR = function(kk) {
-       let Rk = new ik({
-           directed: !1
-         }),
-         jk = kk.nodes();
-       if (0 === jk.length) throw new Error("Graph must have at least one node");
-       let rk, Yk, Qk = jk[0],
-         wk = kk.nodeCount();
-       for (Rk.setNode(Qk, {}); IR(Rk, kk) < wk && (rk = dR(Rk, kk), rk);) Yk = Rk.hasNode(rk.v) ? bR(kk, rk) : -bR(kk, rk), lR(Rk, kk, Yk);
-       return Rk
-     };
+     var ou = XE(2739),
+       Ju = XE(9945),
+       Tu = XE(9950),
+       yu = XE(9977),
+       bu = XE(3162),
+       Hu = XE(9963),
+       hu = XE(4998),
+       ju = XE(4216),
+       zu = XE(9968);
```

#### 60. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1048-L1056` → after: `L1009-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1009-L1010) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1048-L1056)

```diff
-     function IR(kk, Rk) {
-       return kk.nodes().forEach((function jk(rk) {
-         let Yk = Rk.nodeEdges(rk);
-         Yk && Yk.forEach((Yk => {
-           let Qk = Yk.v,
-             wk = rk === Qk ? Yk.w : Qk;
-           !kk.hasNode(wk) && !bR(Rk, Yk) && (kk.setNode(wk, {}), kk.setEdge(rk, wk, {}), jk(wk))
-         }))
-       })), kk.nodeCount()
+     function Qu() {
+       return ou.e ? (0, DX.jsx)(Su, {}) : null
```

#### 61. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1059-L1063` → after: `L1013-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1013-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1013-L1081) · [Before (L1059-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1059-L1063)

```diff
-     function dR(kk, Rk) {
-       return Rk.edges().reduce(((jk, rk) => {
-         let Yk = Number.POSITIVE_INFINITY;
-         return kk.hasNode(rk.v) !== kk.hasNode(rk.w) && (Yk = bR(Rk, rk)), Yk < jk[0] ? [Yk, rk] : jk
-       }), [Number.POSITIVE_INFINITY, null])[1]
+     function Su() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), {
+         data: XE,
+         failed: uE
+       } = (0, Ju.j)(), OE = (0, kX.f)(Tu.m, !0), pE = null !== (EE = null === XE || void 0 === XE ? void 0 : XE.active) && void 0 !== EE ? EE : [], lE = null !== XE && (XE.ownedCores > 0 || pE.length > 0) || null !== OE.subscription && (null !== XE || uE), UE = null !== XE && OE. … [truncated]
+       return lE || null !== DE ? (0, DX.jsxs)("div", {
+         className: "SettingBox AccountSettingsMemberCores",
+         children: [(0, DX.jsxs)("div", {
+           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
+           children: [(0, DX.jsx)(ju.d, {}), mE("memberCores:planName"), null !== XE && XE.ownedCores > 0 && (0, DX.jsxs)("div", {
+             className: "AccountSettingsMemberCoresFree",
+             children: ["(", mE("memberCores:freeCount", {
+               free: String(XE.freeCores),
+ ... (53 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1066-L1067` → after: `L1087-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1087-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1087-L1101) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1066-L1067)

```diff
-     function lR(kk, Rk, jk) {
-       kk.nodes().forEach((kk => Rk.node(kk).rank += jk))
+     function Bu() {
+       BX.NotificationProvider.showCustomPopup({
+         body: EE => (0, DX.jsx)(Ru.d, {
+           initialCode: null,
+           onSpend: () => {
+             EE(), (0, aX.i)({
+               mode: "self",
+               source: "giftCardRedeem"
+             })
+           }
+         }),
+         middleScreenPopupClassName: "GiftCardRedeemPopup",
+         ignoreBackgroundPress: !0,
+         unlockPointerKey: "GiftCardRedeemPopup"
+       })
```

#### 63. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1074-L1090` → after: `L1104-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1104-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1104-L1117) · [Before (L1074-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1074-L1090)

```diff
-     function KR(kk) {
-       kk = function(kk) {
-         let Rk = (new ik).setGraph(kk.graph());
-         return kk.nodes().forEach((jk => Rk.setNode(jk, kk.node(jk)))), kk.edges().forEach((jk => {
-           let rk = Rk.edge(jk.v, jk.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             Yk = kk.edge(jk);
-           Rk.setEdge(jk.v, jk.w, {
-             weight: rk.weight + Yk.weight,
-             minlen: Math.max(rk.minlen, Yk.minlen)
-           })
-         })), Rk
-       }(kk), DR(kk);
-       let Rk, jk, rk = BR(kk);
- ... (1 more removed lines; see GitHub link above)
+     function fu() {
+       const {
+         t: EE
+       } = (0, qE.F)();
+       return (0, su.d)() ? (0, DX.jsxs)("div", {
+         className: "SettingBox",
+         children: [(0, DX.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: EE("giftCardRedeem:settingsLabel")
+         }), (0, DX.jsx)(iu.e, {
+           onClick: Bu,
+           children: EE("giftCardRedeem:link")
+         })]
+       }) : null
```

#### 64. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1093-L1099` → after: `L1141-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1141-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1141-L1175) · [Before (L1093-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1093-L1099)

```diff
-     function aR(kk, Rk) {
-       let jk = qR(kk, kk.nodes());
-       jk = jk.slice(0, jk.length - 1), jk.forEach((jk => function(kk, Rk, jk) {
-         let rk = kk.node(jk).parent,
-           Yk = kk.edge(jk, rk);
-         Yk.cutvalue = pR(kk, Rk, jk)
-       }(kk, Rk, jk)))
+     function vu(EE) {
+       let {
+         warnings: mE,
+         subscriptions: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)();
+       return (0, DX.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [mE.map((EE => (0, DX.jsx)("div", {
+           className: "DeleteAccountSubtitleWarning",
+           children: uE(EE)
+         }, EE))), null === XE && (0, DX.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: uE("auth:deleteAccountSubscriptionsLoadFailed")
+ ... (19 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1102-L1122` → after: `L1178-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1178-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1178-L1198) · [Before (L1102-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1102-L1122)

```diff
-     function pR(kk, Rk, jk) {
-       let rk = kk.node(jk).parent,
-         Yk = !0,
-         Qk = Rk.edge(jk, rk),
-         wk = 0;
-       Qk || (Yk = !1, Qk = Rk.edge(rk, jk)), wk = Qk.weight;
-       let Tk = Rk.nodeEdges(jk);
-       return Tk && Tk.forEach((Qk => {
-         let Tk = Qk.v === jk,
-           ck = Tk ? Qk.w : Qk.v;
-         if (ck !== rk) {
-           let rk = Tk === Yk,
-             yk = Rk.edge(Qk).weight;
-           if (wk += rk ? yk : -yk, function(kk, Rk, jk) {
-               return kk.hasEdge(Rk, jk)
-             }(kk, jk, ck)) {
- ... (5 more removed lines; see GitHub link above)
+     function nu(EE) {
+       let {
+         deletion: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)(), OE = EE => null === EE ? "" : (0, qE.e)(uE.code, mE.message, EE, {
+         dateStyle: "medium"
+       });
+       return (0, DX.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [XE(mE.message, {
+           date: OE(mE.erasesAt),
+           until: OE(mE.keptUntil),
+           reviewDate: OE(mE.reviewAt)
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1125-L1126` → after: `L1202-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1202-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1202-L1282) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1125-L1126)

```diff
-     function zR(kk, Rk) {
-       arguments.length < 2 && (Rk = kk.nodes()[0]), FR(kk, {}, 1, Rk)
+     function Yu() {
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, pE.d)(), {
+         t: XE
+       } = (0, qE.F)(), [OE, lE] = (0, uE.useState)(!1), [UE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(null), ME = (0, Fu.c)(), eE = mE || OE, AE = OE || mE && (null === IE || void 0 === IE ? void 0 : IE.account) === EE.whamm;
+       return (0, DX.jsxs)("div", {
+         className: "AccountSettingsDeleteAccount",
+         children: [(0, DX.jsxs)(iu.e, {
+           onClick: async function() {
+             if (!OE) {
+               lE(!0);
+               try {
+                 const mE = await async function() {
+                   const [mE, uE] = await Promise.all([(0, pu.c)(), ru(EE)]);
+ ... (65 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1129-L1136` → after: `L1285-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1285-L1287) · [Before (L1129-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1129-L1136)

```diff
-     function FR(kk, Rk, jk, rk, Yk) {
-       let Qk = jk,
-         wk = kk.node(rk);
-       Rk[rk] = !0;
-       let Tk = kk.neighbors(rk);
-       return Tk && Tk.forEach((Yk => {
-         Object.hasOwn(Rk, Yk) || (jk = FR(kk, Rk, jk, Yk, rk))
-       })), wk.low = Qk, wk.lim = jk++, Yk ? wk.parent = Yk : delete wk.parent, jk
+     function ku(EE, mE) {
+       const XE = EE ? ["auth:deleteAccountPromptWarning"] : [mE ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
+       return (0, JE.isDiscordClient)() ? [...XE, "auth:discordActivityKickWarning"] : XE
```

#### 68. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1138-L1140` → after: `L1289-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1289-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1289-L1299) · [Before (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1138-L1140)

```diff
- 
-     function HR(kk) {
-       return kk.edges().find((Rk => kk.edge(Rk).cutvalue < 0))
+     async function ru(EE) {
+       try {
+         const {
+           accountCreatedAt: mE
+         } = await (0, xu.j)(hX.b.getPlayerProfile(EE, {
+           lowerCaseName: EE.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== mE && Date.now() - mE >= 7 * jX.f
+       } catch (mE) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", mE), !0
+       }
```

#### 69. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1143-L1151` → after: `L1305-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1305-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1305-L1333) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1143-L1151)

```diff
-     function ZR(kk, Rk, jk) {
-       let rk = jk.v,
-         Yk = jk.w;
-       Rk.hasEdge(rk, Yk) || (rk = jk.w, Yk = jk.v);
-       let Qk = kk.node(rk),
-         wk = kk.node(Yk),
-         Tk = Qk,
-         ck = !1;
-       return Qk.lim > wk.lim && (Tk = wk, ck = !0), Rk.edges().filter((Rk => ck === tR(kk, kk.node(Rk.v), Tk) && ck !== tR(kk, kk.node(Rk.w), Tk))).reduce(((kk, jk) => bR(Rk, jk) < bR(Rk, kk) ? jk : kk))
+     function tu() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         blockNonFriends: mE
+       } = (0, LE.m)(["blockNonFriends"]), {
+         userContext: XE
+       } = (0, pE.d)(), [OE, lE] = (0, uE.useState)(!1), [UE, DE] = (0, uE.useState)(!1);
+       return (0, DX.jsx)(pX.d, {
+         label: EE("settingsMenu:blockNonFriends"),
+         circleInfoText: EE("settingsMenu:blockNonFriendsInfo"),
+         note: UE ? EE("settingsMenu:blockNonFriendsFailed") : void 0,
+         checked: mE,
+         disabled: OE,
+         onClick: EE => {
+           (0, KE.reportAnalyticsClick)({
+ ... (13 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1154-L1168` → after: `L1336-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1336-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1336-L1387) · [Before (L1154-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1154-L1168)

```diff
-     function oR(kk, Rk, jk, rk) {
-       let Yk = jk.v,
-         Qk = jk.w;
-       kk.removeEdge(Yk, Qk), kk.setEdge(rk.v, rk.w, {}), zR(kk), aR(kk, Rk),
-         function(kk, Rk) {
-           let jk = kk.nodes().find((Rk => !kk.node(Rk).parent));
-           if (!jk) return;
-           let rk = SR(kk, [jk]);
-           rk = rk.slice(1), rk.forEach((jk => {
-             let rk = kk.node(jk).parent,
-               Yk = Rk.edge(jk, rk),
-               Qk = !1;
-             Yk || (Yk = Rk.edge(rk, jk), Qk = !0), Rk.node(jk).rank = Rk.node(rk).rank + (Qk ? Yk.minlen : -Yk.minlen)
-           }))
-         }(kk, Rk)
+     function EO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         data: mE,
+         failed: XE
+       } = (0, Xu.h)(Zu.c, !0), uE = null === mE ? null : (0, Zu.f)(mE);
+       return (0, DX.jsxs)(DX.Fragment, {
+         children: [(0, DX.jsx)(tu, {}), (0, DX.jsxs)("div", {
+           className: "SettingBox BlockedAndIgnoredPlayers",
+           children: [(0, DX.jsx)("div", {
+             className: "AccountSettingsLabel",
+             children: EE("settingsMenu:blockedAndIgnoredPlayers")
+           }), null === uE && !XE && (0, DX.jsx)(uX.b, {}), null === uE && XE && (0, DX.jsxs)("div", {
+             className: "BlockedAndIgnoredPlayersError",
+             children: [EE("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, DX.jsx)(mX.f, {
+ ... (36 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1171-L1172` → after: `L1643-L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1643-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1643-L1652) · [Before (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1171-L1172)

```diff
-     function tR(kk, Rk, jk) {
-       return jk.low <= Rk.lim && Rk.lim <= jk.lim
+     function DO() {
+       const {
+         t: EE
+       } = (0, qE.F)();
+       return (0, pO.k)("localPlayerAlive") ? (0, DX.jsx)(lO.c, {
+         icon: "camera-alt",
+         title: EE("screenshotMode:title"),
+         sub: EE("screenshotMode:entrySub"),
+         onClick: UO.f
+       }) : null
```

#### 72. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1174-L1193` → after: `L1654-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1654-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1654-L1656) · [Before (L1174-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1174-L1193)

```diff
-     KR.initLowLimValues = zR, KR.initCutValues = aR, KR.calcCutValue = pR, KR.leaveEdge = HR, KR.enterEdge = ZR, KR.exchangeEdges = oR;
-     var XR = function(kk) {
-       let Rk = kk.graph().ranker;
-       if ("function" == typeof Rk) return Rk(kk);
-       switch (Rk) {
-         case "network-simplex":
-         default:
-           JR(kk);
-           break;
-         case "tight-tree":
-           ! function(kk) {
-             DR(kk), BR(kk)
-           }(kk);
-           break;
-         case "longest-path":
-           xR(kk);
- ... (4 more removed lines; see GitHub link above)
+     var qO = XE(38705),
+       CO = XE(38714);
+     const IO = [.8, .9, 1, 1.1, 1.25];
```

#### 73. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1195-L1196` → after: `L1658-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1658-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1658-L1659) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1195-L1196)

```diff
-     function JR(kk) {
-       nR(kk)
+     function cO(EE, mE) {
+       if (null !== EE && "site" !== EE) return mE("disableChat" === EE ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
```

#### 74. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1198-L1201` → after: `L1661-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1661-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1661-L1674) · [Before (L1198-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1198-L1201)

```diff
-     var NR = function(kk) {
-       let Rk = function(kk) {
-           let Rk = {},
-             jk = 0;
+     const LO = (0, uE.memo)((function(EE) {
+       let {
+         inGame: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: OE,
+         showDebugOverlay: pE,
+         isTouchScreen: lE
+       } = (0, LE.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), CE = (0, UE.l)("hideCoordinates"), IE = (0, OO.h)(), cE = (0, CO.f)(OE, lE);
+       let ME = "settingsMenu:showCoordinates",
+         eE = "settingsMenu:showChunkCoordinates";
```

#### 75. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1203-L1207` → after: `L1676-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1676-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1676-L1716) · [Before (L1203-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1203-L1207)

```diff
-           function rk(Yk) {
-             let Qk = jk;
-             kk.children(Yk).forEach(rk), Rk[Yk] = {
-               low: Qk,
-               lim: jk++
+       function AE(EE) {
+         const mE = new Intl.DisplayNames([EE], {
+           type: "language"
+         }).of(EE);
+         return mE.charAt(0).toUpperCase() + mE.slice(1)
+       }
+       return CE && (ME = "settingsMenu:showCoordinatesHidden", eE = "settingsMenu:showChunkCoordinatesHidden"), (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [mE && DE.featureFlags.canUseInviteLinks && (0, DX.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, DX.jsx)("div", {
+             className: "SettingsMenuInviteHeader",
+             children: XE("settingsMenu:inviteLink")
+           }), (0, DX.jsx)(XO.d, {})]
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBox",
+ ... (25 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1210-L1232` → after: `L1740-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1740-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1740-L1766) · [Before (L1210-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1210-L1232)

```diff
-           return kk.children(YR).forEach(rk), Rk
-         }(kk),
-         jk = kk.graph();
-       if (!Array.isArray(jk.dummyChains)) return;
-       jk.dummyChains.forEach((jk => {
-         let rk = kk.node(jk),
-           Yk = rk.edgeObj,
-           Qk = function(kk, Rk, jk, rk) {
-             let Yk, Qk = [],
-               wk = [],
-               Tk = Math.min(Rk[jk].low, Rk[rk].low),
-               ck = Math.max(Rk[jk].lim, Rk[rk].lim);
-             Yk = jk;
-             do {
-               Yk = kk.parent(Yk), Qk.push(Yk)
-             } while (Yk && (Rk[Yk].low > Tk || ck > Rk[Yk].lim));
- ... (7 more removed lines; see GitHub link above)
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, DX.jsx)(pX.d, {
+             label: XE(ME),
+             checked: OE.showCoordinates,
+             onClick: EE => {
+               LE.e.setClientEscMenuOptions({
+                 showCoordinates: EE
+               })
+             },
+             disabled: CE
+           }), (0, DX.jsx)(pX.d, {
+             label: XE(eE),
+             checked: OE.showChunkCoordinates,
+             onClick: EE => {
+               LE.e.setClientEscMenuOptions({
+ ... (11 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1234-L1253` → after: `L1768-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1768-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1768-L1852) · [Before (L1234-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1234-L1253)

```diff
-           }(kk, Rk, Yk.v, Yk.w),
-           wk = Qk.path,
-           Tk = Qk.lca,
-           ck = 0,
-           yk = wk[ck],
-           Uk = !0;
-         for (; jk !== Yk.w;) {
-           if (rk = kk.node(jk), Uk) {
-             for (;
-               (yk = wk[ck]) !== Tk && kk.node(yk).maxRank < rk.rank;) ck++;
-             yk === Tk && (Uk = !1)
-           }
-           if (!Uk) {
-             for (; ck < wk.length - 1 && kk.node(wk[ck + 1]).minRank <= rk.rank;) ck++;
-             yk = wk[ck]
-           }
- ... (4 more removed lines; see GitHub link above)
+           }), OE.experimentalNewHud && (0, DX.jsx)(pX.f, {
+             label: XE("hudInfo:position"),
+             options: PE.Pb.filter((EE => (0, CO.c)(EE, lE))).map((EE => ({
+               value: EE,
+               label: XE(`hudInfo:${EE}`)
+             }))),
+             value: cE,
+             onChange: EE => {
+               !async function(EE) {
+                 if ("topRight" === EE) {
+                   const EE = BX.NotificationProvider.showPromptPopup({
+                     title: "hudInfo:topRightPopupTitle",
+                     subtitle: "hudInfo:topRightNote",
+                     confirmText: "hudInfo:topRightPopupConfirm",
+                     confirmTooltip: "",
+                     cancelText: "general:cancel",
+ ... (69 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1256-L1318` → after: `L1855-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1855-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1855-L1912) · [Before (L1256-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1256-L1318)

```diff
-       let Rk = Vk(kk, "root", {}, "_root"),
-         jk = function(kk) {
-           let Rk = {};
- 
-           function jk(rk, Yk) {
-             let Qk = kk.children(rk);
-             Qk && Qk.length && Qk.forEach((kk => jk(kk, Yk + 1))), Rk[rk] = Yk
-           }
-           return kk.children(YR).forEach((kk => jk(kk, 1))), Rk
-         }(kk),
-         rk = Object.values(jk),
-         Yk = gk(Math.max, rk) - 1,
-         Qk = 2 * Yk + 1;
-       kk.graph().nestingRoot = Rk, kk.edges().forEach((Rk => kk.edge(Rk).minlen *= Qk));
-       let wk = function(kk) {
-         return kk.edges().reduce(((Rk, jk) => Rk + kk.edge(jk).weight), 0)
- ... (47 more removed lines; see GitHub link above)
+       return `${Math.round(100*EE)}%`
+     }
+     const eO = (0, uE.memo)((function() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         soundVolume: mE,
+         musicVolume: XE,
+         clientEscMenuOptions: uE
+       } = (0, LE.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [(0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, DX.jsx)(pX.j, {
+             name: EE("settingsMenu:musicVolume"),
+ ... (42 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1321-L1331` → after: `L1915-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1915-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1915-L1969) · [Before (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1321-L1331)

```diff
-     function VR(kk, Rk, jk, rk, Yk, Qk) {
-       let wk = {
-           width: 0,
-           height: 0,
-           rank: Qk,
-           borderType: Rk
-         },
-         Tk = Yk[Rk][Qk - 1],
-         ck = Vk(kk, "border", wk, jk);
-       Yk[Rk][Qk] = ck, kk.setParent(ck, rk), Tk && kk.setEdge(Tk, ck, {
-         weight: 1
+     function TO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), mE = (0, Fu.c)(), {
+         mobilePushNotificationsCanAsk: XE
+       } = (0, LE.m)(["mobilePushNotificationsCanAsk"]), [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(!1), [DE, CE] = (0, uE.useState)(null), [IE, cE] = (0, uE.useState)(!1), ME = (0, uE.useCallback)((() => {
+         (0, PO.d)().then((EE => {
+           mE.current && (pE(EE), UE(!1))
+         })).catch((EE => {
+           console.error("Failed to load push notification targets:", EE), mE.current && UE(!0)
+         }))
+       }), [mE]), eE = (0, uE.useCallback)((() => {
+         (0, oO.g)().then((EE => {
+           mE.current && CE((() => EE))
+         }))
+       }), [mE]);
+ ... (39 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1336-L1350` → after: `L1980-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1980-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1980-L1991) · [Before (L1336-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1336-L1350)

```diff
-       var Rk;
-       let jk = null == (Rk = kk.graph().rankdir) ? void 0 : Rk.toLowerCase();
-       ("bt" === jk || "rl" === jk) && function(kk) {
-         kk.nodes().forEach((Rk => mR(kk.node(Rk)))), kk.edges().forEach((Rk => {
-           var jk;
-           let rk = kk.edge(Rk);
-           null == (jk = rk.points) || jk.forEach(mR), Object.hasOwn(rk, "y") && mR(rk)
-         }))
-       }(kk), ("lr" === jk || "rl" === jk) && (function(kk) {
-         kk.nodes().forEach((Rk => hR(kk.node(Rk)))), kk.edges().forEach((Rk => {
-           var jk;
-           let rk = kk.edge(Rk);
-           null == (jk = rk.points) || jk.forEach(hR), Object.hasOwn(rk, "x") && hR(rk)
-         }))
-       }(kk), uR(kk))
+       return async function(EE) {
+         if (EE.remindersOn || (0, LE.h)(LE.e.get("gameState"))) return null;
+         const mE = await hO();
+         if (null !== hE.f.getItem(mE)) return null;
+         const [XE, uE] = await Promise.all([(0, oO.g)().catch((EE => (console.error("Couldn't tell whether this device can take push notifications:", EE), null))), zO()]);
+         if (null === XE && !uE) return null;
+         if (null !== XE && ((0, bO.e)() || (0, oO.h)())) return null;
+         return {
+           askedKey: mE,
+           requester: XE
+         }
+       }(EE).catch((EE => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", EE), null)))
```

#### 81. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1353-L1354` → after: `L1994-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L1994-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L1994-L1995) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1353-L1354)

```diff
-     function uR(kk) {
-       kk.nodes().forEach((Rk => PR(kk.node(Rk)))), kk.edges().forEach((Rk => PR(kk.edge(Rk))))
+     function zO() {
+       return (0, PO.d)().then((EE => EE.app + EE.browser + EE.msnPlay > 0), (EE => (console.error("Couldn't tell where push notifications reach this account:", EE), !0)))
```

#### 82. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1358-L1359` → after: `L2033-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2033-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2033-L2070) · [Before (L1358-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1358-L1359)

```diff
-       let Rk = kk.width;
-       kk.width = kk.height, kk.height = Rk
+       let {
+         setting: mE,
+         value: XE
+       } = EE;
+       const {
+         t: OE
+       } = (0, qE.F)(), pE = (0, Fu.c)(), [lE, UE] = (0, uE.useState)(null), [DE, CE] = (0, uE.useState)(!1), [IE, cE] = (0, uE.useState)(null);
+       return (0, uE.useEffect)((() => {
+         "remindersOn" === mE && (0, oO.g)().then((EE => {
+           pE.current && cE((() => EE))
+         }), (EE => {
+           console.error("Couldn't tell whether this device can take push notifications:", EE)
+         }))
+       }), [mE, pE]), (0, DX.jsx)(pX.d, {
+         className: Iu()({
+           DailyDropSettingFailed: DE
+ ... (22 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1362-L1363` → after: `L2131-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2131-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2131-L2166) · [Before (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1362-L1363)

```diff
-     function mR(kk) {
-       kk.y = -kk.y
+     function GO() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: mE
+       } = (0, LE.m)(["clientEscMenuOptions"]), XE = (0, wO.q)(NO.l), OE = (0, uE.useRef)({
+         landscape: !1,
+         portrait: !1
+       });
+       OE.current.landscape ||= (0, FO.b)(), OE.current.portrait ||= (0, FO.c)();
+       const pE = function(EE, mE, XE) {
+         return EE ? mE ? ["portrait", "landscape"] : ["portrait"] : XE ? ["landscape", "portrait"] : ["landscape"]
+       }(XE, OE.current.landscape, OE.current.portrait);
+       return (0, DX.jsx)(DX.Fragment, {
+         children: pE.map((XE => {
+           const uE = function(EE) {
+ ... (20 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1366-L1368` → after: `L2172-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2172-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2172-L2201) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1366-L1368)

```diff
-     function hR(kk) {
-       let Rk = kk.x;
-       kk.x = kk.y, kk.y = Rk
+     function YO() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: XE
+       } = (0, LE.m)(["clientEscMenuOptions"]), [OE, pE] = (0, uE.useState)(!1), [lE, UE] = (0, uE.useState)(!1), DE = () => {
+         pE((0, VO.u)()), UE((0, nO.e)("pixelScale"))
+       };
+       (0, uE.useEffect)((() => (DE(), (0, VO.B)(DE))), []), (0, AE.c)("appManagerUpdated|clientEscMenuOptions", DE);
+       const CE = XE.pixelSmoothing && (lE || OE) ? (0, DX.jsx)(kO, {
+         on: !lE
+       }) : null;
+       return (0, DX.jsx)(pX.j, {
+         name: mE("settingsMenu:pixelScale"),
+         min: 1,
+ ... (14 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1372-L1388` → after: `L2205-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2205-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2205-L2221) · [Before (L1372-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1372-L1388)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         jk = {},
-         rk = kk.nodes().filter((Rk => !kk.children(Rk).length)),
-         Yk = rk.map((Rk => kk.node(Rk).rank)),
-         Qk = RR(gk(Math.max, Yk) + 1).map((() => []));
-       return rk.sort(((Rk, jk) => kk.node(Rk).rank - kk.node(jk).rank)).forEach((function rk(Yk) {
-         if (jk[Yk]) return;
-         jk[Yk] = !0;
-         let wk = kk.node(Yk);
-         Qk[wk.rank].push(Yk);
-         let Tk = kk.successors(Yk);
-         Tk && [...Tk].sort(((jk, rk) => function(jk, rk) {
-           let Yk = kk.node(jk),
-             Qk = kk.node(rk);
-           return QR(Rk, Yk, Qk)
-         }(jk, rk))).forEach(rk)
- ... (1 more removed lines; see GitHub link above)
+       let {
+         on: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, qE.F)();
+       return (0, DX.jsx)(mX.V, {
+         ariaLabel: XE("settingsMenu:pixelScaleAutoLabel"),
+         active: mE,
+         pressed: mE,
+         onClick: () => {
+           mE ? (0, nO.h)("pixelScale") : ((0, nO.b)("pixelScale"), LE.e.setClientEscMenuOptions({
+             pixelScale: (0, DE.getDeviceDefaultPixelScale)()
+           })), (0, VO.g)()
+         },
+         children: XE("settingsMenu:pixelScaleAuto")
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1391-L1394` → after: `L2227-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2227-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2227-L2458) · [Before (L1391-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1391-L1394)

```diff
-     function eR(kk, Rk) {
-       let jk = 0;
-       for (let rk = 1; rk < Rk.length; ++rk) jk += WR(kk, Rk[rk - 1], Rk[rk]);
-       return jk
+     function aO(EE) {
+       var mE, OE, pE;
+       let {
+         minChunkAddDist: lE,
+         getValue: CE,
+         onChange: IE,
+         setApplySettingsCallback: cE
+       } = EE;
+       const {
+         t: ME
+       } = (0, qE.F)(), {
+         clientEscMenuOptions: eE
+       } = (0, LE.m)(["clientEscMenuOptions", "showDistantNametags"]), [, JE] = (0, uE.useReducer)((EE => EE + 1), 0);
+       (0, AE.c)("updatedChunkLoadDist", JE);
+       const yE = (0, uE.useRef)(eE.antiAliasing),
+         bE = (0, uE.useRef)(eE.useWebGpu),
+ ... (216 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1397-L1420` → after: `L2491-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2491-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2491-L2492) · [Before (L1397-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1397-L1420)

```diff
-     function WR(kk, Rk, jk) {
-       let rk = function(kk, Rk) {
-           return kk.reduce(((kk, jk, rk) => (kk[jk] = Rk[rk], kk)), {})
-         }(jk, jk.map(((kk, Rk) => Rk))),
-         Yk = Rk.flatMap((Rk => {
-           let jk = kk.outEdges(Rk);
-           return jk ? jk.map((Rk => ({
-             pos: rk[Rk.w],
-             weight: kk.edge(Rk).weight
-           }))).sort(((kk, Rk) => kk.pos - Rk.pos)) : []
-         })),
-         Qk = 1;
-       for (; Qk < jk.length;) Qk <<= 1;
-       let wk = 2 * Qk - 1;
-       Qk -= 1;
-       let Tk = new Array(wk).fill(0),
- ... (8 more removed lines; see GitHub link above)
+     function qp(EE) {
+       return `${EE} px`
```

#### 88. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1423-L1450` → after: `L2495-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2495-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2495-L2497) · [Before (L1423-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1423-L1450)

```diff
-     function OR(kk, Rk) {
-       let jk = {};
-       return kk.forEach(((kk, Rk) => {
-           let rk = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [kk.v],
-             i: Rk
-           };
-           void 0 !== kk.barycenter && (rk.barycenter = kk.barycenter, rk.weight = kk.weight), jk[kk.v] = rk
-         })), Rk.edges().forEach((kk => {
-           let Rk = jk[kk.v],
-             rk = jk[kk.w];
-           void 0 !== Rk && void 0 !== rk && (rk.indegree++, Rk.out.push(rk))
-         })),
- ... (12 more removed lines; see GitHub link above)
+     function Cp(EE) {
+       return `${EE}%`
+     }
```

#### 89. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1452-L1455` → after: `L2499-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2499-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2499-L2536) · [Before (L1452-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1452-L1455)

```diff
-           function rk(Rk) {
-             return jk => {
-               jk.in.push(Rk), 0 === --jk.indegree && kk.push(jk)
-             }
+     function Ip(EE) {
+       let {
+         settings: mE,
+         onChange: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)(), OE = (EE, uE) => {
+         XE((0, Op.q)(mE, EE, uE))
+       }, pE = function(EE, XE) {
+         let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qp;
+         const {
+           min: pE,
+           max: lE,
+           step: UE
+         } = Op.b[EE];
+ ... (22 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1457-L1459` → after: `L2538-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2538-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2538-L2565) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1457-L1459)

```diff
-           for (; kk.length;) {
-             let Yk = kk.pop();
-             Rk.push(Yk), Yk.in.reverse().forEach(jk(Yk)), Yk.out.forEach(rk(Yk))
+         })),
+         customLabel: uE("crosshairSettings:customColor"),
+         onChange: EE => {
+           const mE = (0, Op.l)(EE);
+           null !== mE && OE(XE, mE)
+         }
+       }), UE = ["lines", "dot", "circle"].filter((EE => mE[EE])), DE = (EE, XE, uE) => (0, DX.jsx)(pX.d, {
+         label: XE,
+         checked: mE[EE],
+         disabled: 1 === UE.length && UE[0] === EE,
+         circleInfoText: uE,
+         onClick: mE => {
+           OE(EE, mE)
+         }
+       }, EE), CE = "shapes" === mE.style;
+       return (0, DX.jsxs)(DX.Fragment, {
+ ... (12 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1461-L1509` → after: `L2567-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2567-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2567-L2580) · [Before (L1461-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1461-L1509)

```diff
-           return Rk.filter((kk => !kk.merged)).map((kk => jR(kk, ["vs", "i", "barycenter", "weight"])))
-         }(Object.values(jk).filter((kk => !kk.indegree)))
-     }
- 
-     function MR(kk, Rk, jk, rk, Yk) {
-       let Qk = {},
-         wk = null,
-         Tk = null,
-         ck = Yk;
-       "boolean" == typeof Rk ? (ck = Rk, Qk = {}) : Rk && (Qk = Rk, wk = null != jk ? jk : null, Tk = null != rk ? rk : null);
-       let yk = function(kk, Rk) {
-           let jk = {
-             lhs: [],
-             rhs: []
-           };
-           return kk.forEach((kk => {
- ... (33 more removed lines; see GitHub link above)
+         }), lE(uE("crosshairSettings:color"), "color", Up), pE("opacity", uE("crosshairSettings:opacity"), Cp), !CE && pE("size", uE("crosshairSettings:size"), Cp), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("lines", uE("crosshairSettings:lines")), mE.lines && pE("lineLength", uE("crosshairSettings:lineLength")), mE.lines && pE("lineThickness", uE("crosshairSettings:lineThickness")), mE.lines && pE("gap", uE("crosshairSettings:gap")), mE.lines && DE("tStyle",  … [truncated]
+         }), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("dot", uE("crosshairSettings:dot")), mE.dot && pE("dotSize", uE("crosshairSettings:dotSize"))]
+         }), CE && (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [DE("circle", uE("crosshairSettings:circle")), mE.circle && pE("circleRadius", uE("crosshairSettings:circleRadius")), mE.circle && pE("circleThickness", uE("crosshairSettings:circleThickness"))]
+         }), (0, DX.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [pE("outline", uE("crosshairSettings:outline"), (EE => EE > 0 ? qp(EE) : uE("crosshairSettings:off"))), mE.outline > 0 && lE(uE("crosshairSettings:outlineColor"), "outlineColor", Dp)]
+         }), DE("growOnClick", uE("crosshairSettings:growOnClick")), CE && DE("forGuns", uE("crosshairSettings:forGuns"), uE("crosshairSettings:forGunsInfo"))]
+       })
```

#### 92. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1512-L1515` → after: `L2590-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2590-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2590-L2596) · [Before (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1512-L1515)

```diff
-     function kj(kk, Rk, jk) {
-       let rk;
-       for (; Rk.length && (rk = Rk[Rk.length - 1]).i <= jk;) Rk.pop(), kk.push(rk.vs), jk++;
-       return jk
+     function Jp(EE) {
+       return {
+         backgroundImage: `url(${EE})`,
+         backgroundSize: `${op} ${op}`,
+         backgroundRepeat: "repeat",
+         imageRendering: "pixelated"
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1518-L1538` → after: `L2599-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2599-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2599-L2615) · [Before (L1518-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1518-L1538)

```diff
-     function Rj(kk, Rk, jk, rk, Yk) {
-       var Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk;
-       let Dk = null,
-         bk = Yk;
-       "boolean" == typeof rk ? (bk = rk, Dk = null) : void 0 !== rk && (Dk = rk);
-       let Bk = kk.children(Rk),
-         Ik = kk.node(Rk),
-         dk = Ik ? Ik.borderLeft : void 0,
-         lk = Ik ? Ik.borderRight : void 0,
-         Sk = {};
-       dk && (Bk = Bk.filter((kk => kk !== dk && kk !== lk)));
-       let qk = function(kk) {
-         return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Rk => {
-           let jk = kk.inEdges(Rk);
-           if (!jk || !jk.length) return {
-             v: Rk
- ... (5 more removed lines; see GitHub link above)
+     function Tp(EE) {
+       return {
+         ...(() => {
+           switch (EE) {
+             case "sky":
+               return {
+                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+               };
+             case "grass":
+               return Jp(Lp);
+             case "stone":
+               return Jp(Mp);
+             case "sand":
+               return Jp(ep);
+             case "snow":
+               return Jp(Ap);
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1540-L1541` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2617) · [Before (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1540-L1541)

```diff
-                 sum: Rk.sum + rk.weight * Yk.order,
-                 weight: Rk.weight + rk.weight
+                 backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
```

#### 95. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1553-L1608` → after: `L2620-L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2620-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2620-L2622) · [Before (L1553-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1553-L1608)

```diff
-         }))
-       }(kk, Bk);
-       qk.forEach((Rk => {
-         if (kk.children(Rk.v).length) {
-           let {
-             result: rk
-           } = Rj(kk, Rk.v, jk, Dk, bk);
-           Sk[Rk.v] = rk, Object.hasOwn(rk, "barycenter") && function(kk, Rk) {
-             void 0 !== kk.barycenter ? (kk.barycenter = (kk.barycenter * kk.weight + Rk.barycenter * Rk.weight) / (kk.weight + Rk.weight), kk.weight += Rk.weight) : (kk.barycenter = Rk.barycenter, kk.weight = Rk.weight)
-           }(Rk, rk)
-         }
-       }));
-       let nk = OR(qk, jk);
-       ! function(kk, Rk) {
-         kk.forEach((kk => {
-           kk.vs = kk.vs.flatMap((kk => Rk[kk] ? Rk[kk].vs : kk))
- ... (40 more removed lines; see GitHub link above)
+         })(),
+         backgroundPosition: "center"
+       }
```

#### 96. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1611-L1641` → after: `L2625-L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2625-L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2625-L2632) · [Before (L1611-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1611-L1641)

```diff
-     function jj(kk, Rk, jk, rk) {
-       rk || (rk = kk.nodes());
-       let Yk = function(kk) {
-           let Rk;
-           for (; kk.hasNode(Rk = kR("_root")););
-           return Rk
-         }(kk),
-         Qk = new ik({
-           compound: !0
-         }).setGraph({
-           root: Yk
-         }).setDefaultNodeLabel((Rk => kk.node(Rk)));
-       return rk.forEach((rk => {
-         let wk = kk.node(rk),
-           Tk = kk.parent(rk);
-         if (wk.rank === Rk || wk.minRank <= Rk && Rk <= wk.maxRank) {
- ... (15 more removed lines; see GitHub link above)
+     function yp(EE) {
+       return Object.freeze({
+         ...Op.c,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...EE
+       })
```

#### 97. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1645-L1660` → after: `L2705-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2705-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2705-L2726) · [Before (L1645-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1645-L1660)

```diff
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof Rk.customOrder) return void Rk.customOrder(kk, rj);
-       let rk = ek(kk),
-         Yk = Yj(kk, RR(1, rk + 1), "inEdges"),
-         Qk = Yj(kk, RR(rk - 1, -1, -1), "outEdges"),
-         wk = gR(kk, jk);
-       if (wj(kk, wk), Rk.disableOptimalOrderHeuristic) return;
-       let Tk, ck = Number.POSITIVE_INFINITY,
-         yk = Rk.constraints || [];
-       for (let Uk = 0, Ak = 0; Ak < 4; ++Uk, ++Ak) {
-         Qj(Uk % 2 ? Yk : Qk, Uk % 4 >= 2, yk, jk), wk = Pk(kk);
-         let Rk = eR(kk, wk);
-         Rk < ck ? (Ak = 0, Tk = Object.assign({}, wk), ck = Rk) : Rk === ck && (Tk = structuredClone(wk))
-       }
-       wj(kk, Tk)
+       let {
+         label: mE,
+         selected: XE,
+         onClick: uE,
+         className: OE,
+         style: pE,
+         children: lE
+       } = EE;
+       return (0, DX.jsx)("button", {
+         type: "button",
+         role: "radio",
+         "aria-checked": XE,
+         title: mE,
+         "aria-label": mE,
+         "data-pad-focusable": !0,
+         className: Iu()("CrosshairBackdropSwatch", OE, {
+ ... (6 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1663-L1675` → after: `L2729-L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2729-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2729-L2758) · [Before (L1663-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1663-L1675)

```diff
-     function Yj(kk, Rk, jk) {
-       let rk = new Map,
-         Yk = (kk, Rk) => {
-           rk.has(kk) || rk.set(kk, []), rk.get(kk).push(Rk)
-         };
-       for (let Qk of kk.nodes()) {
-         let Rk = kk.node(Qk);
-         if ("number" == typeof Rk.rank && Yk(Rk.rank, Qk), "number" == typeof Rk.minRank && "number" == typeof Rk.maxRank)
-           for (let kk = Rk.minRank; kk <= Rk.maxRank; kk++) kk !== Rk.rank && Yk(kk, Qk)
-       }
-       return Rk.map((function(Rk) {
-         return jj(kk, Rk, jk, rk.get(Rk) || [])
-       }))
+     function zp(EE) {
+       let {
+         backdrop: mE,
+         onChange: XE,
+         game: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, qE.F)();
+       return (0, DX.jsxs)("div", {
+         className: "CrosshairBackdrops",
+         role: "radiogroup",
+         "aria-label": OE("crosshairSettings:background"),
+         children: [uE && (0, DX.jsx)(jp, {
+           label: OE("crosshairSettings:bg_game"),
+           selected: uE.selected,
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1678-L1699` → after: `L2761-L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2761-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2761-L2811) · [Before (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1678-L1699)

```diff
-     function Qj(kk, Rk, jk, rk) {
-       let Yk = !0,
-         Qk = new ik;
-       kk.forEach((function(kk) {
-         jk.forEach((kk => Qk.setEdge(kk.left, kk.right)));
-         let wk = kk.graph().root,
-           {
-             result: Tk,
-             usedBias: ck
-           } = Rj(kk, wk, Qk, rk, Yk);
-         Rk && ck && (Yk = !Yk), Tk.vs.forEach(((Rk, jk) => kk.node(Rk).order = jk)),
-           function(kk, Rk, jk) {
-             let rk, Yk = {};
-             jk.forEach((jk => {
-               let Qk, wk, Tk = kk.parent(jk);
-               for (; Tk;) {
- ... (6 more removed lines; see GitHub link above)
+     function Qp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: uE,
+         onChange: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, qE.F)(), lE = function(EE) {
+         var mE;
+         return null !== (mE = bp.find((mE => (0, Op.m)(mE.settings, EE, Hp)))) && void 0 !== mE ? mE : null
+       }(mE);
+       return (0, DX.jsx)("div", {
+         className: "CrosshairPresets",
+         role: "radiogroup",
+ ... (35 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1703-L1709` → after: `L2816-L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2816-L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2816-L2850) · [Before (L1703-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1703-L1709)

```diff
-       Object.values(Rk).forEach((Rk => Rk.forEach(((Rk, jk) => kk.node(Rk).order = jk))))
-     }
- 
-     function Tj(kk, Rk, jk) {
-       if (Rk > jk) {
-         let kk = Rk;
-         Rk = jk, jk = kk
+       const [XE, OE] = (0, uE.useState)(!1), pE = () => {
+         OE(!1)
+       }, [lE, UE] = (0, uE.useState)(!1), DE = (0, uE.useRef)({
+         growOnClick: EE.growOnClick,
+         forGuns: EE.forGuns
+       });
+       (0, uE.useEffect)((() => {
+         const mE = DE.current;
+         DE.current = {
+           growOnClick: EE.growOnClick,
+           forGuns: EE.forGuns
+         }, (EE.growOnClick && !mE.growOnClick || EE.forGuns && !mE.forGuns) && UE(!0)
+       }), [EE.growOnClick, EE.forGuns]), (0, uE.useEffect)((() => {
+         if (!lE) return;
+         const EE = setTimeout((() => {
+           UE(!1)
+ ... (19 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1715-L1721` → after: `L2854-L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2854-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2854-L2880) · [Before (L1715-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1715-L1721)

```diff
-     function cj(kk, Rk, jk) {
-       if (Rk > jk) {
-         let kk = Rk;
-         Rk = jk, jk = kk
-       }
-       let rk = kk[Rk];
-       return void 0 !== rk && Object.hasOwn(rk, jk)
+     function sp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: uE,
+         className: OE,
+         children: pE,
+         label: lE
+       } = EE;
+       const UE = ip(mE, ".CrosshairStageControls");
+       return (0, DX.jsxs)(Lu.e, {
+         level: 2,
+         className: Iu()("CrosshairStage", OE),
+         style: Tp(uE),
+         ...UE.handlers,
+         children: [(0, DX.jsx)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1724-L1747` → after: `L2884-L2962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2884-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2884-L2962) · [Before (L1724-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1724-L1747)

```diff
-     function yj(kk, Rk, jk, rk) {
-       let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Qk = {},
-         wk = function(kk, Rk, jk, rk) {
-           let Yk = new ik,
-             Qk = kk.graph(),
-             wk = function(kk, Rk, jk) {
-               return (rk, Yk, Qk) => {
-                 let wk, Tk = rk.node(Yk),
-                   ck = rk.node(Qk),
-                   yk = 0;
-                 if (yk += Tk.width / 2, Object.hasOwn(Tk, "labelpos")) switch (Tk.labelpos.toLowerCase()) {
-                   case "l":
-                     wk = -Tk.width / 2;
-                     break;
-                   case "r":
- ... (8 more removed lines; see GitHub link above)
+     function Bp(EE) {
+       let {
+         settings: mE,
+         touch: XE,
+         backdrop: pE,
+         onBackdrop: lE,
+         inGame: UE,
+         onChange: DE,
+         onClose: CE
+       } = EE;
+       const {
+         t: IE
+       } = (0, qE.F)(), cE = (0, uE.useRef)(null);
+       (0, cp.q)("popup", cE, CE),
+       function(EE) {
+         const mE = (0, uE.useRef)(EE);
+ ... (63 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1749-L1762` → after: `L2964-L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2964-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L2964-L3018) · [Before (L1749-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1749-L1762)

```diff
-                 return wk && (yk += jk ? wk : -wk), yk
-               }
-             }(Qk.nodesep, Qk.edgesep, rk);
-           return Rk.forEach((Rk => {
-             let rk;
-             Rk.forEach((Rk => {
-               let Qk = jk[Rk];
-               if (void 0 !== Qk) {
-                 if (Yk.setNode(Qk), void 0 !== rk) {
-                   let Tk = jk[rk];
-                   if (void 0 !== Tk) {
-                     let jk = Yk.edge(Tk, Qk);
-                     Yk.setEdge(Tk, Qk, Math.max(wk(kk, Rk, rk), jk || 0))
-                   }
+               } : void 0
+             }), (0, DX.jsx)(mX.V, {
+               className: "CrosshairPanelToggle",
+               ariaLabel: IE(JE ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
+               onClick: () => {
+                 TE(!JE)
+               },
+               children: (0, DX.jsx)(XX.d, {
+                 name: JE ? "caret-up" : "pen"
+               })
+             }), (0, DX.jsx)(mX.f, {
+               className: "CrosshairFullScreenDone",
+               onClick: CE,
+               padDefaultFocus: !0,
+               children: IE("crosshairSettings:done")
+             })]
+ ... (39 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1764-L1769` → after: `L3020-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3020-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3020-L3056) · [Before (L1764-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1764-L1769)

```diff
-                 rk = Rk
-               }
-             }))
-           })), Yk
-         }(kk, Rk, jk, Yk),
-         Tk = Yk ? "borderLeft" : "borderRight";
+               })
+             },
+             children: [(0, DX.jsx)(XX.d, {
+               name: lE ? "check" : "copy"
+             }), " ", OE(lE ? "general:copied" : "crosshairSettings:copy")]
+           }), (0, DX.jsx)(OX.e, {
+             className: "CrosshairPaste",
+             domRef: IE,
+             ariaLabel: OE("crosshairSettings:paste"),
+             placeholderText: OE("crosshairSettings:paste"),
+             onValueChange: EE => {
+               const mE = (0, Kp.h)(EE);
+               eE(!mE && EE.trim().length >= Kp.d), mE && (XE(mE), IE.current.value = "", LE())
+             }
+           })]
+         }), DE && (0, DX.jsx)("input", {
+ ... (21 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1771-L1779` → after: `L3058-L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3058-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3058-L3118) · [Before (L1771-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1771-L1779)

```diff
-       function ck(kk, Rk) {
-         let jk = wk.nodes().slice(),
-           rk = {},
-           Yk = jk.pop();
-         for (; Yk;) {
-           if (rk[Yk]) kk(Yk);
-           else {
-             rk[Yk] = !0, jk.push(Yk);
-             for (let kk of Rk(Yk)) jk.push(kk)
+     function Np() {
+       const {
+         t: EE
+       } = (0, qE.F)(), {
+         isTouchScreen: mE,
+         gameState: XE,
+         clientEscMenuOptions: OE
+       } = (0, LE.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), pE = (0, Wp.k)(), [lE, UE] = (0, uE.useState)(xp), DE = EE => {
+         xp = EE, UE(EE)
+       }, [CE, IE] = (0, uE.useState)(!1);
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner CrosshairCategory",
+         children: [(0, DX.jsx)("div", {
+           className: "CrosshairPreviewSticky",
+           children: (0, DX.jsx)(sp, {
+             className: "CrosshairPreviewStage",
+ ... (45 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1781-L1782` → after: `L3120-L3152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3120-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3120-L3152) · [Before (L1781-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1781-L1782)

```diff
-           Yk = jk.pop()
-         }
+         })]
+       })
+     }
+     var Fp = XE(12757),
+       wp = XE(8077),
+       Gp = XE(38798),
+       vp = XE(6635),
+       np = XE(2603),
+       Vp = XE(38801),
+       Yp = XE(12875),
+       kp = XE(1151);
+     const rp = (0, uE.memo)((function() {
+       const {
+         clientEscMenuOptions: EE
+       } = (0, LE.m)(["clientEscMenuOptions"]), {
+         recording: mE,
+ ... (17 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1784-L1810` → after: `L3154-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3154-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3154-L3295) · [Before (L1784-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1784-L1810)

```diff
-       return ck((function(kk) {
-         let Rk = wk.inEdges(kk);
-         Qk[kk] = Rk ? Rk.reduce(((kk, Rk) => {
-           var jk;
-           let rk = null != (jk = Qk[Rk.v]) ? jk : 0,
-             Yk = wk.edge(Rk);
-           return Math.max(kk, rk + (void 0 !== Yk ? Yk : 0))
-         }), 0) : 0
-       }), (function(kk) {
-         return wk.predecessors(kk) || []
-       })), ck((function(Rk) {
-         let jk = wk.outEdges(Rk),
-           rk = Number.POSITIVE_INFINITY;
-         jk && (rk = jk.reduce(((kk, Rk) => {
-           let jk = Qk[Rk.w],
-             rk = wk.edge(Rk);
- ... (11 more removed lines; see GitHub link above)
+       return (0, DX.jsxs)("div", {
+         className: "SettingsMenuRightInner ReplayViewerCategory",
+         children: [(0, DX.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, DX.jsx)("div", {
+             className: "ReplayViewerCategoryRecordingRow",
+             children: mE ? (0, DX.jsxs)(DX.Fragment, {
+               children: [(0, DX.jsxs)(mX.P, {
+                 className: "ReplayViewerCategoryButton",
+                 onClick: oE,
+                 disabled: !eE,
+                 children: [(0, DX.jsx)("span", {
+                   children: "Stop Recording"
+                 }), (0, DX.jsx)(np.c, {
+                   noaAction: "recordGame"
+                 })]
+ ... (126 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1814-L1967` → after: `L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3299) · [Before (L1814-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1814-L1967)

```diff
-       let jk, rk = Pk(kk),
-         Yk = Object.assign(function(kk, Rk) {
-           let jk = {};
-           return Rk.length && Rk.reduce((function(Rk, rk) {
-             let Yk = 0,
-               Qk = 0,
-               wk = Rk.length,
-               Tk = rk[rk.length - 1];
-             return rk.forEach(((Rk, ck) => {
-               let yk = function(kk, Rk) {
-                   if (kk.node(Rk).dummy) {
-                     let jk = kk.predecessors(Rk);
-                     if (jk) return jk.find((Rk => kk.node(Rk).dummy))
-                   }
-                 }(kk, Rk),
-                 Uk = yk ? kk.node(yk).order : wk;
- ... (138 more removed lines; see GitHub link above)
+       return EE.kind === mE.kind && EE.categories.bug === mE.categories.bug && EE.categories.feedback === mE.categories.feedback && EE.severities.bug === mE.severities.bug && EE.severities.feedback === mE.severities.feedback && EE.text === mE.text && EE.game === mE.game
```

#### 109. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1970-L1977` → after: `L3302-L3308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3302-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3302-L3308) · [Before (L1970-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1970-L1977)

```diff
-     function Aj(kk, Rk, jk) {
-       var rk;
-       if (!jk) return !1;
-       let Yk = null == (rk = Rk.node(kk)) ? void 0 : rk.edgeObj;
-       if (!Yk || Rk.node(kk).edgeLabel.reversed) return !1;
-       let Qk = jk.indexOf(null == Yk ? void 0 : Yk.v),
-         wk = jk.indexOf(null == Yk ? void 0 : Yk.w);
-       return -1 !== Qk && -1 !== wk && Qk === (wk + 1) % jk.length || Qk === (wk - 1) % jk.length
+     function ul() {
+       const EE = ml();
+       return null !== EE && null !== tp && EE !== tp && pl(), {
+         opened: ap,
+         owner: null !== EE && void 0 !== EE ? EE : tp,
+         confirmedSends: El
+       }
```

#### 110. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1981-L2001` → after: `L3312-L3323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3312-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3312-L3323) · [Before (L1981-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L1981-L2001)

```diff
-       (function(kk) {
-         let Rk = Pk(kk),
-           jk = kk.graph(),
-           rk = jk.ranksep,
-           Yk = jk.rankalign,
-           Qk = 0;
-         Rk.forEach((Rk => {
-           let jk = Rk.reduce(((Rk, jk) => {
-             var rk;
-             let Yk = null != (rk = kk.node(jk).height) ? rk : 0;
-             return Rk > Yk ? Rk : Yk
-           }), 0);
-           Rk.forEach((Rk => {
-             let rk = kk.node(Rk);
-             rk.y = "top" === Yk ? Qk + rk.height / 2 : "bottom" === Yk ? Qk + jk - rk.height / 2 : Qk + jk / 2
-           })), Qk += jk + rk
- ... (5 more removed lines; see GitHub link above)
+       ap = function(EE) {
+         let {
+           categories: mE,
+           text: XE,
+           game: uE
+         } = EE;
+         return null === mE.bug && null === mE.feedback && "" === XE && "" === uE
+       }(EE) ? dp : EE, tp = null !== mE && void 0 !== mE ? mE : ml()
+     }
+ 
+     function pl() {
+       ap = dp, tp = null
```

#### 111. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2003` → after: `L3325-L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3325-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3325-L3374) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2003)

```diff
-     var Ej = new WeakMap;
+     const ll = {
+         bug: "feedback:kindBug",
+         feedback: "feedback:kindFeedback"
+       },
+       Ul = {
+         performance: "feedback:bugPerformance",
+         connection: "feedback:bugConnection",
+         gameplay: "feedback:bugGameplay",
+         controls: "feedback:bugControls",
+         graphics: "feedback:bugGraphics",
+         ui: "feedback:bugUi",
+         audio: "feedback:bugAudio",
+         account: "feedback:bugAccount",
+         shop: "feedback:bugShop",
+         worlds: "feedback:bugWorlds",
+         social: "feedback:bugSocial",
+ ... (34 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2006` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3377) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2006)

```diff
-       return Dj(kk, Ok, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), kk
+       return EE.contentTypes.some((EE => EE.startsWith("video/")))
```

#### 113. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2009-L2014` → after: `L3380-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3380-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3380-L3384) · [Before (L2009-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2009-L2014)

```diff
-     function Lj(kk, Rk, jk) {
-       let rk = Rk;
-       for (; void 0 !== rk;) {
-         let Rk = kk.parent(rk);
-         if (Rk === jk) return rk;
-         rk = Rk
+     function el(EE) {
+       return {
+         min: String(EE.minTextLength),
+         max: String(EE.maxFiles),
+         size: String(Math.floor(EE.maxFileBytes / Ll))
```

#### 114. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2018` → after: `L3398-L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3398-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3398-L3411) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2018)

```diff
-     function Dj(kk, Rk, jk) {
+     function Pl(EE, mE) {
+       return "attachmentTypeNotAllowed" !== EE || Ml(mE) ? Al[EE] : "feedback:fileTypeImages"
+     }
+     var ol = XE(6125);
+     const Jl = {
+       png: "image/png",
+       jpg: "image/jpeg",
+       jpeg: "image/jpeg",
+       webp: "image/webp",
+       mp4: "video/mp4",
+       webm: "video/webm"
+     };
+ 
+     function Tl(EE) {
```

#### 115. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2020-L2039` → after: `L3413-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3413-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3413-L3976) · [Before (L2020-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2020-L2039)

```diff
-       let Yk = kk.nodes().filter((Rk => kk.children(Rk).length)),
-         Qk = {};
-       Yk.forEach((rk => {
-         let Yk = kk.node(rk);
-         if (Yk && Yk.rankdir) {
-           let wk = new ik({
-             multigraph: !0,
-             compound: !0
-           });
-           wk.setGraph({
-             rankdir: Yk.rankdir
-           });
-           let Tk = kk.children(rk);
-           Tk.forEach((Rk => {
-             let jk = {
-               ...kk.node(Rk)
- ... (4 more removed lines; see GitHub link above)
+       const XE = null === (mE = /\.([a-z0-9]+)$/i.exec(EE.name)) || void 0 === mE ? void 0 : mE[1].toLowerCase(),
+         uE = "" === EE.type && void 0 !== XE ? Jl[XE] : void 0;
+       return void 0 === uE ? EE : new File([EE], EE.name, {
+         type: uE,
+         lastModified: EE.lastModified
+       })
+     }
+ 
+     function yl(EE, mE) {
+       return EE.contentTypes.some((EE => EE === mE))
+     }
+ 
+     function bl(EE) {
+       let {
+         files: mE,
+         onChange: XE,
+ ... (548 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2041-L2048` → after: `L3978-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L3978-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L3978-L3998) · [Before (L2041-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2041-L2048)

```diff
-           let ck = new Set;
-           kk.edges().forEach((Rk => {
-             let jk = Lj(kk, Rk.v, rk),
-               Yk = Lj(kk, Rk.w, rk);
-             if (jk && Yk && jk !== Yk) {
-               let rk = `${jk}\0${Yk}`;
-               ck.has(rk) || (ck.add(rk), wk.setEdge(jk, Yk, {
-                 ...kk.edge(Rk)
+         const lm = null !== iE && void 0 !== iE ? iE : QE;
+         (0, uE.useEffect)((() => {
+           if (mE && null !== lm) return function(EE) {
+             if (WE) return () => {};
+             let mE = null,
+               XE = null;
+             const uE = () => {
+                 var EE;
+                 null !== XE && (clearTimeout(XE), XE = null), null === (EE = mE) || void 0 === EE || EE.disconnect(), mE = null
+               },
+               OE = () => {
+                 const mE = wE(EE);
+                 null !== mE && (WE = !0, uE(), (0, KE.reportAnalyticsClick)({
+                   id: "settings.unknown_tab_seen",
+                   value: VE(window.location.hostname, nE(mE))
+                 }))
+ ... (5 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2051-L2069` → after: `L4029-L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4029-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4029-L4206) · [Before (L2051-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2051-L2069)

```diff
-           })), Dj(wk, Rk, jk);
-           let yk = pj(wk);
-           bj(yk, Rk, jk, null), Bj(wk, yk);
-           let Uk = 1 / 0,
-             Ak = 1 / 0,
-             Ck = -1 / 0,
-             Ek = -1 / 0;
-           wk.nodes().forEach((kk => {
-             if (kk === rk) return;
-             let Rk = wk.node(kk);
-             Rk && "number" == typeof Rk.x && "number" == typeof Rk.y && "number" == typeof Rk.width && "number" == typeof Rk.height && (Uk = Math.min(Uk, Rk.x - Rk.width / 2), Ck = Math.max(Ck, Rk.x + Rk.width / 2), Ak = Math.min(Ak, Rk.y - Rk.height / 2), Ek = Math.max(Ek, Rk.y  … [truncated]
-           })), (!isFinite(Uk) || !isFinite(Ak) || !isFinite(Ck) || !isFinite(Ek)) && (Uk = Ak = 0, Ck = Ek = 0);
-           let Gk = Ck - Uk,
-             Lk = Ek - Ak;
-           Qk[rk] = {
-             minX: Uk,
- ... (3 more removed lines; see GitHub link above)
+           }), []),
+           Im = (0, uE.useCallback)((async EE => {
+             Nl.set(gE, EE);
+             const mE = ++FE.current;
+             EE !== mm && await Cm(), mE === FE.current && NE((mE => ({
+               tab: EE,
+               seq: mE.seq + 1
+             })))
+           }), [gE, mm, Cm]);
+         return (0, uE.useEffect)((() => {
+           if (null !== OE) {
+             if (LE.e.set({
+                 openSettingsCategory: null
+               }), ZE.current === OE) return ZE.current = null, void Nl.set(gE, OE);
+             Im(OE)
+           }
+ ... (162 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2071-L2074` → after: `L4208-L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4208-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4208-L4241) · [Before (L2071-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2071-L2074)

```diff
-             height: Lk,
-             offsetX: Uk,
-             offsetY: Ak
-           }, Yk._dagreClusterSubgraph = wk
+             height: EE
+           },
+           alt: uE,
+           draggable: !1
+         })
+       }
+       var lE, UE, DE;
+       if ((0, lU.f)(uE)) return XE ? (0, DX.jsx)("div", {
+         className: "ShopBlock",
+         style: {
+           minWidth: `${XE.width}rem`,
+           height: "0",
+           minHeight: `${XE.height}rem`
+         },
+         children: (0, DX.jsx)(lU.e, {
+           itemName: uE,
+ ... (18 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2077-L2091` → after: `L4324-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4324-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4324-L4538) · [Before (L2077-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2077-L2091)

```diff
-       let wk = [],
-         Tk = new Map;
-       Yk.forEach((Rk => {
-         let jk = kk.node(Rk);
-         jk && jk.rankdir && Qk[Rk] && Tk.set(Rk, (kk.children(Rk) || []).filter((kk => kk !== Rk)))
-       }));
-       let ck = new Set([...Tk.values()].flat()),
-         yk = new Map;
-       Tk.forEach(((Rk, jk) => {
-         ck.has(jk) || yk.set(jk, (Rk => {
-           let jk = [],
-             rk = (kk.children(Rk) || []).filter((kk => kk !== Rk));
-           for (; rk.length > 0;) {
-             let Rk = rk.shift();
-             jk.push(Rk), (kk.children(Rk) || []).filter((kk => kk !== Rk)).forEach((kk => rk.push(kk)))
+ 
+     function hU(EE) {
+       let {
+         enchant: mE
+       } = EE;
+       const XE = mE ? (0, uU.j)(mE.enchantments) : [];
+       return 0 === XE.length ? null : (0, DX.jsx)("small", {
+         className: "SmpEnchantments",
+         children: XE.map((EE => {
+           let [XE, uE] = EE;
+           return (0, DX.jsxs)("span", {
+             children: [(0, DX.jsx)(cU.c, {
+               text: [{
+                 icon: (0, uU.d)(XE, null === mE || void 0 === mE ? void 0 : mE.enchantmentData)
+               }]
+             }), (0, uU.g)(XE, uE)]
+ ... (199 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2093-L2100` → after: `L4540-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4540-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4540-L4628) · [Before (L2093-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2093-L2100)

```diff
-           return jk
-         })(jk))
-       }));
-       let Uk = new Set([...yk.values()].flat()),
-         Ak = kk => {
-           for (let [Rk, jk] of yk)
-             if (jk.includes(kk)) return Rk;
-           return kk
+         }), ME(1)]
+       })
+     }
+ 
+     function KU(EE) {
+       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, EE))) - 1))
+     }
+     var gU = XE(38848),
+       WU = XE(787);
+     const xU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
+     WU.z, jX.oc.length;
+     new Map;
+     var NU = XE(6334);
+ 
+     function FU(EE, mE) {
+       var XE;
+ ... (73 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2103-L2106` → after: `L4631-L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4631-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4631-L4635) · [Before (L2103-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2103-L2106)

```diff
-       kk.edges().forEach((Rk => {
-         (Uk.has(Rk.v) || Uk.has(Rk.w)) && Ck.push({
-           edge: Rk,
-           label: kk.edge(Rk)
+       for (const UE of EE) {
+         const EE = [uE(UE.lowerLabel), uE(UE.lowerName)].filter((EE => -1 !== EE));
+         EE.length && OE.push({
+           item: UE,
+           rank: Math.min(...EE)
```

#### 122. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2108-L2141` → after: `L4637-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4637-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4637-L4675) · [Before (L2108-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2108-L2141)

```diff
-       }));
-       let Ek = new Map;
-       Uk.forEach((Rk => {
-         let jk = kk.parent(Rk);
-         Ek.set(Rk, "string" == typeof jk ? jk : void 0)
-       })), yk.forEach(((Rk, jk) => {
-         let rk = kk.node(jk),
-           Yk = [];
-         Rk.forEach((Rk => {
-           let jk = kk.node(Rk);
-           jk && (Yk.push({
-             id: Rk,
-             node: jk,
-             parent: Ek.get(Rk)
-           }), kk.removeNode(Rk))
-         }));
- ... (18 more removed lines; see GitHub link above)
+       }
+       if (OE.length > 0) return OE.sort(((EE, mE) => EE.rank - mE.rank)).map((EE => EE.item));
+       const pE = [...XE],
+         lE = EE => {
+           let mE = 0;
+           for (const XE of pE) {
+             if (mE = EE.indexOf(XE, mE), -1 === mE) return !1;
+             mE++
+           }
+           return !0
+         };
+       return EE.filter((EE => lE(EE.lowerLabel) || lE(EE.lowerName)))
+     }
+ 
+     function ZU(EE, mE) {
+       var XE;
+ ... (23 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2143-L2162` → after: `L4677-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4677-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4677-L4695) · [Before (L2143-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2143-L2162)

```diff
-           edge: jk,
-           label: rk
-         } = Rk, Yk = Ak(jk.v), Qk = Ak(jk.w);
-         if (Yk !== Qk && kk.hasNode(Yk) && kk.hasNode(Qk)) {
-           let Rk = `${Yk}\0${Qk}`;
-           Gk.has(Rk) || (Gk.add(Rk), kk.setEdge(Yk, Qk, {
-             ...rk,
-             width: 0,
-             height: 0
-           }))
-         }
-       }));
-       let Lk = pj(kk),
-         Dk = bj(Lk, Rk, jk, null != (rk = Ej.get(kk)) ? rk : null);
-       Ej.set(kk, Dk), Bj(kk, Lk), Gk.forEach((Rk => {
-         let jk = Rk.indexOf("\0"),
- ... (4 more removed lines; see GitHub link above)
+           name: mE,
+           label: XE,
+           onPick: uE
+         } = EE;
+         return (0, DX.jsxs)(QU, {
+           className: "SmpCatalogueTile",
+           title: XE,
+           onClick: () => {
+             uE(mE)
+           },
+           children: [(0, DX.jsx)(HU, {
+             item: mE,
+             size: "big"
+           }), (0, DX.jsx)("span", {
+             children: XE
+           })]
+ ... (3 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2164-L2168` → after: `L4697-L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4697-L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4697-L4699) · [Before (L2164-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2164-L2168)

```diff
-           clusterId: jk,
-           subgraph: rk,
-           bounds: Yk,
-           removedNodes: Qk,
-           removedEdges: wk
+           items: mE,
+           query: XE,
+           onPick: OE
```

#### 125. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2170-L2176` → after: `L4701-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4701-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L4701-L5384) · [Before (L2170-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2170-L2176)

```diff
-         var Tk, ck;
-         let yk = kk.node(jk),
-           Uk = null != (Tk = null == yk ? void 0 : yk.x) ? Tk : 0,
-           Ak = null != (ck = null == yk ? void 0 : yk.y) ? ck : 0,
-           Ck = (Yk.minX + Yk.maxX) / 2,
-           Ek = (Yk.XR + Yk.xR) / 2;
-         Qk.forEach((Rk => {
+         const {
+           t: pE
+         } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(new Set), DE = (0, uE.useMemo)((() => function(EE) {
+           const mE = new Map;
+           for (const XE of EE) {
+             let EE = mE.get(XE.category);
+             EE || (EE = [], mE.set(XE.category, EE)), EE.push(XE)
+           }
+           return [...xU, "other"].filter((EE => mE.has(EE))).map((EE => ({
+             category: EE,
+             items: mE.get(EE)
+           })))
+         }(mE)), [mE]), CE = (0, uE.useMemo)((() => rU(mE, XE).slice(0, 60)), [mE, XE]);
+         return XE.trim() ? 0 === CE.length ? (0, DX.jsx)(iU, {
+           title: pE("smpShop:noItemsFound", {
+             query: XE.trim()
+ ... (668 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2178-L2180` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L5386) · [Before (L2178-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2178-L2180)

```diff
-             id: jk,
-             node: rk,
-             parent: Yk
+             item: XE
```

#### 127. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2182-L2183` → after: `L5388-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5388-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L5388-L5453) · [Before (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2182-L2183)

```diff
-           kk.setNode(jk, rk), void 0 !== Yk && kk.setParent(jk, Yk)
-         })), wk.forEach((Rk => {
+           return EE.has(XE)
+         }))
+       }), [XE.shopInfo, IE.catalogue]);
+       return (0, DX.jsx)(DD, {
+         browser: IE,
+         className: "SmpMarketTab",
+         recentLabel: mE("smpShop:recentlyListed"),
+         action: (0, DX.jsx)(mX.r, {
+           className: "SmpSellButton",
+           onClick: () => {
+             AE((EE => !EE))
+           },
+           children: mE("smpShop:sell")
+         }),
+         above: eE && (0, DX.jsxs)(DX.Fragment, {
+           children: [(0, DX.jsx)(AD, {
+ ... (50 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2185-L2186` → after: `L5455-L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5455-L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L5455-L5457) · [Before (L2185-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2185-L2186)

```diff
-             edge: jk,
-             label: rk
+             key: DE,
+             item: qE,
+             meta: CE
```

#### 129. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2188-L2212` → after: `L5459-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5459-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L5459-L5917) · [Before (L2188-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2188-L2212)

```diff
-           kk.setEdge(jk, rk)
-         })), rk.nodes().forEach((Rk => {
-           if (Rk === jk) return;
-           let Yk = rk.node(Rk),
-             Qk = kk.node(Rk);
-           Qk && Yk && "number" == typeof Yk.x && "number" == typeof Yk.y && (Qk.x = Uk + (Yk.x - Ck), Qk.y = Ak + (Yk.y - Ek))
-         })), delete yk._dagreClusterSubgraph
-       })), Yk.forEach((Rk => {
-         var jk, rk;
-         let Yk = kk.node(Rk),
-           wk = Qk[Rk];
-         if (Yk && Yk.rankdir && Yk._dagreClusterSubgraph && wk) {
-           let Qk = Yk._dagreClusterSubgraph,
-             Tk = null != (jk = Yk.x) ? jk : 0,
-             ck = null != (rk = Yk.y) ? rk : 0,
-             yk = (wk.minX + wk.maxX) / 2,
- ... (9 more removed lines; see GitHub link above)
+           const IE = null !== (mE = pE[DE]) && void 0 !== mE ? mE : 1;
+           return (0, DX.jsxs)(zU, {
+             className: "SmpRow",
+             children: [(0, DX.jsx)(HU, {
+               item: CE.item,
+               amount: CE.quantity,
+               tier: null !== (uE = null === (UE = qE.enchant) || void 0 === UE ? void 0 : UE.tier) && void 0 !== uE ? uE : null
+             }), (0, DX.jsxs)("div", {
+               className: "SmpRowText",
+               children: [(0, DX.jsx)("b", {
+                 children: (0, DX.jsx)(cU.c, {
+                   text: qE.customTitle
+                 })
+               }), (0, DX.jsx)(hU, {
+                 enchant: qE.enchant
+               })]
+ ... (443 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2214` → after: `L5919-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5919-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L5919-L6084) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2214)

```diff
-           })), delete Yk._dagreClusterSubgraph
+           }, EE.key)))
+         }) : DE ? (0, DX.jsx)(sU, {
+           entry: DE
+         }) : (0, DX.jsx)(SU, {
+           count: 3
+         })
+       })
+     }
+ 
+     function RD() {
+       var EE;
+       const {
+         t: mE
+       } = (0, qE.F)(), XE = ED(), uE = wU(null === (EE = XE.shopInfo[XE.categoryKey]) || void 0 === EE ? void 0 : EE.items, "myOrder");
+       return 0 === uE.length ? (0, DX.jsx)("div", {
+         className: "SmpScreen",
+ ... (150 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2220-L2282` → after: `L15620-L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15620-L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15620-L15626) · [Before (L2220-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2220-L2282)

```diff
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var Yk, Qk;
-       let wk = !1 !== (null == jk ? void 0 : jk.useDynamic),
-         Tk = wk && null != (Yk = null == rk ? void 0 : rk.graph) ? Yk : null,
-         ck = wk && null != (Qk = null == rk ? void 0 : rk.rawNodes) ? Qk : null;
-       Rk("    makeSpaceForEdgeLabels", (() => function(kk) {
-         let Rk = kk.graph();
-         Rk.ranksep /= 2, kk.edges().forEach((jk => {
-           var rk;
-           let Yk = kk.edge(jk);
-           Yk.minlen *= 2, "c" !== (null != (rk = Yk.labelpos) ? rk : "r").toLowerCase() && ("TB" === Rk.rankdir || "BT" === Rk.rankdir ? Yk.width += Yk.labeloffset : Yk.height += Yk.labeloffset)
-         }))
-       }(kk))), Rk("    removeSelfEdges", (() => function(kk) {
-         kk.edges().forEach((Rk => {
-           if (Rk.v === Rk.w) {
-             let jk = kk.node(Rk.v);
- ... (47 more removed lines; see GitHub link above)
+       return ME.has(mE) ? EE(`${OE}upgrade_${mE}`, {
+         level: (0, uE.v)(XE)
+       }) : EE("alarm" === mE && XE >= 2 ? `${OE}upgrade_recallAlarm` : `${OE}upgrade_${mE}`)
+     }
+ 
+     function AE(EE) {
+       return EE.chest ? null : pE.map((mE => {
```

#### 132. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2284-L2334` → after: `L15628-L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15628-L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15628-L15642) · [Before (L2284-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2284-L2334)

```diff
-         kk.nodes().forEach((jk => {
-           let rk = kk.node(jk);
-           rk.borderTop && (rk.minRank = kk.node(rk.borderTop).rank, rk.maxRank = kk.node(rk.borderBottom).rank, Rk = Math.max(Rk, rk.maxRank))
-         })), kk.graph().maxRank = Rk
-       }(kk))), Rk("    removeEdgeLabelProxies", (() => function(kk) {
-         kk.nodes().forEach((Rk => {
-           let jk = kk.node(Rk);
-           if ("edge-proxy" === jk.dummy) {
-             let rk = jk;
-             kk.edge(rk.e).labelRank = jk.rank, kk.removeNode(Rk)
-           }
-         }))
-       }(kk))), Rk("    normalize.run", (() => LR(kk))), Rk("    parentDummyChains", (() => NR(kk))), Rk("    addBorderSegments", (() => iR(kk))), Rk("    order", (() => rj(kk, jk, ck))), Rk("    insertSelfEdges", (() => function(kk) {
-         Pk(kk).forEach((Rk => {
-           let jk = 0;
-           Rk.forEach(((Rk, rk) => {
- ... (35 more removed lines; see GitHub link above)
+         for (const OE of EE.player) {
+           var uE;
+           if ((null === OE || void 0 === OE ? void 0 : OE.name) === mE) XE += null !== (uE = OE.amount) && void 0 !== uE ? uE : 1
+         }
+         return XE
+       })).join(",")
+     }
+ 
+     function PE(EE) {
+       return EE.split(",").map(Number)
+     }
+ 
+     function oE(EE, mE) {
+       const XE = null === mE ? void 0 : PE(mE);
+       return Object.fromEntries(pE.map(((mE, uE) => {
```

#### 133. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2336-L2448` → after: `L15644-L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15644-L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15644-L15649) · [Before (L2336-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2336-L2448)

```diff
-         let jk = null == (Rk = kk.graph().rankdir) ? void 0 : Rk.toLowerCase();
-         ("lr" === jk || "rl" === jk) && uR(kk)
-       }(kk))), Rk("    position", (() => Cj(kk, jk.corePath))), Rk("    positionSelfEdges", (() => function(kk) {
-         kk.nodes().forEach((Rk => {
-           let jk = kk.node(Rk),
-             rk = kk => "number" == typeof kk && isFinite(kk);
-           if ("selfedge" === jk.dummy) {
-             let Yk = jk,
-               Qk = kk.node(Yk.e.v),
-               wk = rk(null == Qk ? void 0 : Qk.x) ? Qk.x : 0,
-               Tk = rk(null == Qk ? void 0 : Qk.y) ? Qk.y : 0,
-               ck = rk(null == Qk ? void 0 : Qk.width) ? Qk.width : 0,
-               yk = rk(null == Qk ? void 0 : Qk.height) ? Qk.height : 0,
-               Uk = rk(jk.x) ? jk.x : wk,
-               Ak = rk(jk.y) ? jk.y : Tk,
-               Ck = ck / 2,
- ... (97 more removed lines; see GitHub link above)
+         const pE = EE[mE],
+           lE = null !== (OE = null === pE || void 0 === pE ? void 0 : pE.amount) && void 0 !== OE ? OE : 0,
+           UE = null === pE || void 0 === pE ? void 0 : pE.inventoryAmount;
+         return [mE, XE && void 0 !== UE ? Math.max(0, lE + XE[uE] - UE) : lE]
+       })))
+     }
```

#### 134. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2450-L2493` → after: `L15651-L15710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15651-L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15651-L15710) · [Before (L2450-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2450-L2493)

```diff
-         function ck(kk) {
-           let Qk = kk.x,
-             wk = kk.y,
-             Tk = kk.width,
-             ck = kk.height;
-           Rk = Math.min(Rk, Qk - Tk / 2), jk = Math.max(jk, Qk + Tk / 2), rk = Math.min(rk, wk - ck / 2), Yk = Math.max(Yk, wk + ck / 2)
-         }
-         kk.nodes().forEach((Rk => ck(kk.node(Rk)))), kk.edges().forEach((Rk => {
-           let jk = kk.edge(Rk);
-           Object.hasOwn(jk, "x") && ck(jk)
-         })), Rk -= wk, rk -= Tk, kk.nodes().forEach((jk => {
-           let Yk = kk.node(jk);
-           Yk.x -= Rk, Yk.y -= rk
-         })), kk.edges().forEach((jk => {
-           let Yk = kk.edge(jk);
-           Yk.points.forEach((kk => {
- ... (28 more removed lines; see GitHub link above)
+     function JE(EE, mE) {
+       const XE = PE(mE);
+       return pE.every(((mE, uE) => {
+         var OE;
+         return (null === (OE = EE[mE]) || void 0 === OE ? void 0 : OE.inventoryAmount) === XE[uE]
+       }))
+     }
+   },
+   38722: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       return EE && !mE
+     }
+     XE.d(mE, {
+       e: () => uE
+     })
+   },
+ ... (44 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2498-L2514` → after: `L15733-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15733-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15733-L15877) · [Before (L2498-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2498-L2514)

```diff
-       kk.nodes().forEach((jk => {
-         let rk = kk.node(jk),
-           Yk = Rk.node(jk);
-         rk && (rk.x = Yk.x, rk.y = Yk.y, rk.order = Yk.order, rk.rank = Yk.rank, Rk.children(jk).length && (rk.width = Yk.width, rk.height = Yk.height))
-       })), kk.edges().forEach((jk => {
-         let rk = kk.edge(jk),
-           Yk = Rk.edge(jk);
-         rk.points = Yk.points, Object.hasOwn(Yk, "x") && (rk.x = Yk.x, rk.y = Yk.y)
-       })), kk.graph().width = Rk.graph().width, kk.graph().height = Rk.graph().height
-     }
-     var Ij = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       dj = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
-         rankdir: "TB",
- ... (1 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const uE = 1 === mE ? 1 : 10 ** (mE - 1),
+         pE = String(uE + Math.floor(XE() * (10 ** mE - uE)));
+       return `${EE.slice(0,OE.j-mE)}${pE}`
+     }
+     const PE = [1, 2, 3, 4];
+     async function oE(EE, mE) {
+       const XE = await eE(EE, mE);
+       if ("taken" !== XE.outcome) return XE;
+       for (const uE of PE) {
+         const XE = AE(mE, uE),
+           OE = await eE(EE, XE);
+         if ("taken" !== OE.outcome) return OE
+       }
+       return {
+         outcome: "taken"
+ ... (129 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2519-L2520` → after: `L15880-L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15880-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15880-L15897) · [Before (L2519-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2519-L2520)

```diff
-         width: 0,
-         height: 0
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
+       }
+   },
+   9835: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+ ... (2 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2522-L2529` → after: `L15899-L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15899-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L15899-L16040) · [Before (L2522-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2522-L2529)

```diff
-       nj = ["minlen", "weight", "width", "height", "labeloffset"],
-       Kj = {
-         minlen: 1,
-         weight: 1,
-         width: 0,
-         height: 0,
-         labeloffset: 10,
-         labelpos: "r"
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+ ... (126 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2531` → after: `L16042-L16236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16042-L16236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16042-L16236) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2531)

```diff
-       aj = ["labelpos"];
+       "skyblock:forged:wood-wood-wood": {
+         name: "Lorenzo's Lesson",
+         lore: "Courage matters more than the blade. This one is mostly courage.",
+         damageMultiplier: 1.06,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       }
+     }
+   },
+   38871: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       e: () => lE
+     });
+     const uE = [{
+       threshold: 10n ** 180n,
+ ... (179 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2534-L2549` → after: `L16239-L16265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16239-L16265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16239-L16265) · [Before (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2534-L2549)

```diff
-       let Rk = new ik({
-           multigraph: !0,
-           compound: !0
-         }),
-         jk = Fj(kk.graph());
-       return Rk.setGraph(Object.assign({}, dj, zj(jk, Ij), jR(jk, lj))), kk.nodes().forEach((jk => {
-         let rk = zj(Fj(kk.node(jk)), Sj);
-         Object.keys(qj).forEach((kk => {
-           void 0 === rk[kk] && (rk[kk] = qj[kk])
-         })), Rk.setNode(jk, rk);
-         let Yk = kk.parent(jk);
-         void 0 !== Yk && Rk.setParent(jk, Yk)
-       })), kk.edges().forEach((jk => {
-         let rk = Fj(kk.edge(jk));
-         Rk.setEdge(jk, Object.assign({}, Kj, zj(rk, nj), jR(rk, aj)))
-       })), Rk
+       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof EE) {
+         if (!Number.isFinite(EE)) return "0";
+         if (Math.abs(EE) < 100) {
+           const mE = EE < 0 ? "-" : "",
+             XE = Math.abs(EE);
+           return XE >= 10 ? `${mE}${XE.toFixed(1).replace(/\.0$/,"")}` : `${mE}${XE.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         mE = BigInt(Math.floor(EE))
+       } else mE = EE;
+       const OE = mE < 0n ? -mE : mE,
+         pE = mE < 0n ? "-" : "",
+         lE = OE.toString();
+       if (lE.length <= XE) return `${pE}${lE}`;
+       const UE = 3 * Math.floor((lE.length - 1) / 3);
+       if (UE < 3) return `${pE}${lE}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2552-L2553` → after: `L16283-L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16283-L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16283-L16296) · [Before (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2552-L2553)

```diff
-     function zj(kk, Rk) {
-       return rR(jR(kk, Rk), Number)
+     function lE(EE) {
+       const mE = Math.abs(EE),
+         XE = EE < 0 ? "-" : "";
+       for (const {
+           threshold: uE,
+           suffix: OE
+         }
+         of pE)
+         if (mE >= uE) {
+           const EE = mE / uE;
+           if (EE >= 1e3) return `${XE}${mE.toExponential(2).replace("e+","e")}`;
+           let pE;
+           return pE = EE >= 100 ? Math.floor(EE).toString() : EE >= 10 ? EE.toFixed(1).replace(/\.0$/, "") : EE.toFixed(2).replace(/\.?0+$/, ""), `${XE}${pE}${OE}`
+         } return `${XE}${mE}`
```

#### 141. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2557-L2561` → after: `L16306-L16327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16306-L16327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16306-L16327) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2557-L2561)

```diff
-       let Rk = {};
-       return kk && Object.entries(kk).forEach((kk => {
-         let [jk, rk] = kk;
-         "string" == typeof jk && (jk = jk.toLowerCase()), Rk[jk] = rk
-       })), Rk
+       return [Math.max(uE.f.maxChunkHorizAddDistance, EE[0]), Math.max(uE.f.maxChunkVertAddDistance, EE[1])]
+     }
+   },
+   9682: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => AE,
+       f: () => PE,
+       h: () => ME,
+       k: () => IE,
+       l: () => cE
+     });
+     var uE = XE(9691),
+       OE = XE(9701),
+       pE = XE(9696),
+       lE = XE(170);
+     const UE = new Set(["Air", "Unloaded", "temp"]),
+ ... (6 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2565-L2581` → after: `L16331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16331) · [Before (L2565-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2565-L2581)

```diff
-       let Rk = Pk(kk),
-         jk = new ik({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return kk.nodes().forEach((Rk => {
-         jk.setNode(Rk, {
-           label: Rk
-         }), jk.setParent(Rk, "layer" + kk.node(Rk).rank)
-       })), kk.edges().forEach((kk => jk.setEdge(kk.v, kk.w, {}, kk.name))), Rk.forEach(((kk, Rk) => {
-         let rk = "layer" + Rk;
-         jk.setNode(rk, {
-           rank: "same"
-         }), kk.reduce(((kk, Rk) => (jk.setEdge(kk, Rk, {
-           style: "invis"
-         }), Rk)))
- ... (1 more removed lines; see GitHub link above)
+       return qE.has(EE)
```

#### 143. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2583-L2586` → after: `L16333-L16361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16333-L16361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16333-L16361) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2583-L2586)

```diff
-     var Zj = {
-         time: Wk,
-         notime: Ok
-       },
+ 
+     function cE(EE) {
+       return CE(EE) || IE(EE)
+     }
+     const LE = ["SuperGem", "MemberCore"];
+ 
+     function ME(EE) {
+       return LE.includes(EE)
+     }
+     let eE = null;
+ 
+     function AE() {
+       return eE ??= Object.keys(OE.f).filter(CE).sort(((EE, mE) => Number(void 0 === OE.f[EE].type) - Number(void 0 === OE.f[mE].type))), eE
+     }
+ 
+     function PE(EE) {
+ ... (13 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2588-L2594` → after: `L16363-L16433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16363-L16433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16363-L16433) · [Before (L2588-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2588-L2594)

```diff
-         graphlib: Qk,
-         version: wR,
-         layout: Gj,
-         debug: Hj,
-         util: {
-           time: Wk,
-           notime: Ok
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+ ... (55 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2597` → after: `L16544-L16607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16544-L16607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/166.js#L16544-L16607) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/166.js#L2597)

```diff
-   }
+     }
+   },
+   9691: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => uE,
+       f: () => OE
+     });
+     const uE = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       OE = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   9813: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => OE,
+       g: () => pE
+     });
+     var uE = XE(9741);
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L28` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L4-L24) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L4-L28)

```diff
-     9522: (kk, Rk, jk) => {
-       jk.d(Rk, {
-         c: () => xk,
-         e: () => yk,
-         i: () => Ck,
-         m: () => ak,
-         n: () => ik,
-         o: () => bk,
-         q: () => Ak,
-         r: () => ck,
-         s: () => Lk,
-         v: () => Hk
-       });
-       var rk = jk(9469),
-         Yk = jk(9527);
-       const Qk = {
- ... (9 more removed lines; see GitHub link above)
+   54377: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       onCreatorPurchaseGameMessage: () => Bm
+     });
+     var uE = XE(2630),
+       OE = XE(3406),
+       pE = XE(1850),
+       lE = XE(2018),
+       UE = XE(4904),
+       DE = XE(3223),
+       qE = XE(5605),
+       CE = (XE(4690), XE(1530)),
+       IE = XE(4636),
+       cE = XE(4216),
+       LE = XE(86),
+       ME = XE(1392),
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L30-L46` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L26-L27) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L30-L46)

```diff
- 
-       function ck(kk, Rk) {
-         const jk = [];
-         let rk = 0,
-           Yk = null,
-           Qk = Rk;
-         for (let wk = Rk; wk < kk.length; wk++) {
-           const Rk = kk[wk];
-           if (null !== Yk) "\\" === Rk ? wk++ : Rk === Yk && (Yk = null);
-           else if ('"' === Rk || "'" === Rk || "`" === Rk) Yk = Rk;
-           else if ("([{".includes(Rk)) rk++;
-           else if (")]}".includes(Rk)) {
-             if (0 === rk) return jk.push(kk.slice(Qk, wk).trim()), jk;
-             rk--
-           } else "," === Rk && 0 === rk && (jk.push(kk.slice(Qk, wk).trim()), Qk = wk + 1)
-         }
- ... (1 more removed lines; see GitHub link above)
+       open() {
+         this.readyAt = this.now() + this.delayMs
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L48-L53` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L29-L30) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L48-L53)

```diff
- 
-       function yk(kk, Rk) {
-         var jk, rk, Yk, Qk;
-         const wk = null !== (jk = null !== (rk = null === (Yk = /^\[\s*(.*?)\s*\]$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === Yk ? void 0 : Yk[1]) && void 0 !== rk ? rk : kk) && void 0 !== jk ? jk : "",
-           Tk = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(wk);
-         return null !== Tk ? Tk[2] : null !== (Qk = Rk.get(wk)) && void 0 !== Qk ? Qk : null
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L55-L58` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L32-L33) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L55-L58)

```diff
- 
-       function Uk(kk) {
-         const Rk = /\bapi\.\w+\s*\(/.exec(kk);
-         return null === Rk ? null : ck(kk, Rk.index + Rk[0].length)
+       pressStarted() {
+         this.pressStartedAt = this.now()
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L60-L73` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L35-L37) · [Before (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L60-L73)

```diff
- 
-       function Ak(kk, Rk, jk, rk) {
-         var Yk, Qk;
-         const wk = null === (Yk = Uk(Rk)) || void 0 === Yk ? void 0 : Yk[0];
-         if (void 0 === kk || void 0 === wk) return !1;
-         if (kk.replace(/\s+/g, "") === wk.replace(/\s+/g, "")) return !0;
-         const Tk = null === (Qk = rk.callbacks.find((kk => {
-             let {
-               name: Rk
-             } = kk;
-             return Rk === jk
-           }))) || void 0 === Qk ? void 0 : Qk.params,
-           ck = (null !== Tk && void 0 !== Tk ? Tk : []).filter((kk => null !== kk && /player|id$|^p$/i.test(kk)));
-         return void 0 !== Tk && 1 === ck.length
+       takeClick() {
+         const EE = this.pressStartedAt;
+         return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === EE || EE >= this.readyAt)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L75-L124` → after: `L39-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L39-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L39-L59) · [Before (L75-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L75-L124)

```diff
- 
-       function Ck(kk, Rk, jk) {
-         let Uk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (null === kk || null === Rk || null === jk || void 0 === jk || kk.length > rk.s || /\breplace\b/i.test(Rk)) return null;
-         const Ck = new Set(jk.callbacks.map((kk => {
-             let {
-               name: Rk
-             } = kk;
-             return Rk
-           }))),
-           Ek = [...Rk.matchAll(Yk.c)].map((kk => {
-             let [Rk] = kk;
-             return Rk
-           })).filter((kk => Ck.has(kk)));
-         if (1 !== new Set(Ek).size) return null;
-         const Gk = Ek[0],
- ... (34 more removed lines; see GitHub link above)
+     }
+ 
+     function oE(EE) {
+       const [mE, XE] = (0, LE.useState)(!1);
+       return (0, LE.useEffect)((() => {
+         EE.open();
+         const mE = setTimeout((() => {
+           XE(!0)
+         }), EE.delayMs);
+         return () => {
+           clearTimeout(mE)
+         }
+       }), [EE]), {
+         ready: mE,
+         wrapperProps: {
+           "data-pad-arming": mE ? void 0 : "",
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L129-L143` → after: `L63-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L63-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L63-L424) · [Before (L129-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L129-L143)

```diff
-       const Ek = /^\s*api\.\w+\s*\(/,
-         Gk = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function Lk(kk, Rk, jk) {
-         if (null === kk || kk.length > rk.s) return null;
-         const Yk = kk.split("\n"),
-           Qk = [],
-           wk = [];
-         let Tk = "";
-         for (const rk of Yk) {
-           const kk = Dk(rk) && !Bk(Tk) ? Ck(rk, Rk, jk) : null;
-           null !== kk && Ik(rk, kk, jk) ? Qk.push({
-             line: rk.trim(),
-             done: kk
-           }) : wk.push(rk), "" === rk.trim() || /^\s*\/\//.test(rk) || (Tk = rk)
+     }
+     var JE = XE(1412);
+     const TE = 3e3;
+ 
+     function yE(EE) {
+       let {
+         disabled: mE = !1,
+         loading: XE = !1,
+         onBuy: uE,
+         analyticsClick: OE,
+         children: pE
+       } = EE;
+       const [UE] = (0, LE.useState)((() => new PE(TE, (() => performance.now())))), {
+         ready: DE,
+         wrapperProps: qE
+       } = oE(UE);
+ ... (346 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L145-L151` → after: `L426-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L426-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L426-L435) · [Before (L145-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L145-L151)

```diff
-         const ck = wk.join("\n").trim(),
-           yk = ck.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           Uk = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(yk);
-         return 0 !== Qk.length && Uk ? {
-           code: ck,
-           leftOut: Qk
-         } : null
+       });
+       const eE = (0, LE.useCallback)((() => {
+         cE((EE => "choose" === EE.kind ? {
+           kind: "awaiting"
+         } : EE))
+       }), []);
+       return {
+         step: IE,
+         purchase: ME,
+         onPaid: eE
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L153-L158` → after: `L437-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L437-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L437-L453) · [Before (L153-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L153-L158)

```diff
- 
-       function Dk(kk) {
-         const Rk = Ek.exec(kk);
-         if (null === Rk) return !1;
-         const jk = bk(kk, Rk[0].length);
-         return null !== jk && /^\s*;?\s*(?:\/\/.*)?$/.test(kk.slice(jk + 1))
+     }
+ 
+     function YE(EE) {
+       let {
+         skip: mE = !1,
+         watch: XE
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const uE = (0, GE.c)(),
+         [OE, pE] = (0, LE.useState)(!mE),
+         lE = (0, LE.useCallback)((async () => {
+           pE(!0), await EE.refresh(), uE.current && pE(!1)
+         }), [uE, EE]);
+       return (0, LE.useEffect)((() => {
+         mE || lE()
+       }), [lE, mE]), (0, LE.useEffect)((() => mE || null === XE || void 0 === XE ? void 0 : XE()), [mE, XE]), {
+         reading: OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L160-L171` → after: `L455-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L455-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L455-L527) · [Before (L160-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L160-L171)

```diff
- 
-       function bk(kk, Rk) {
-         let jk = 0,
-           rk = null;
-         for (let Yk = Rk; Yk < kk.length; Yk++) {
-           const Rk = kk[Yk];
-           if (null !== rk) "\\" === Rk ? Yk++ : Rk === rk && (rk = null);
-           else if ('"' === Rk || "'" === Rk || "`" === Rk) rk = Rk;
-           else if ("([{".includes(Rk)) jk++;
-           else if (")]}".includes(Rk)) {
-             if (0 === jk) return Yk;
-             jk--
+     }
+     const kE = {
+         priceChanged: {
+           messageKey: "creatorPurchase:priceChanged",
+           tone: "failed"
+         },
+         unavailable: {
+           messageKey: "creatorPurchase:notForSale",
+           tone: "failed"
+         },
+         failed: {
+           messageKey: "creatorPurchase:failed",
+           tone: "failed"
+         }
+       },
+       rE = {
+ ... (57 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L174` → after: `L667-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L667-L680) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L174)

```diff
-         return null
+       })
+     }
+     const Cm = {
+       more: {
+         one: "creatorPurchase:shortByCores_one",
+         other: "creatorPurchase:shortByCores_other"
+       },
+       free: {
+         one: "creatorPurchase:shortByFreeCores_one",
+         other: "creatorPurchase:shortByFreeCores_other"
+       },
+       freeHint: {
+         one: "creatorPurchase:freeCoresHint_one",
+         other: "creatorPurchase:freeCoresHint_other"
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L178-L187` → after: `L1185-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1185-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1185-L1193) · [Before (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L178-L187)

```diff
-         const Rk = kk.replace(/\/\/.*$/, "").trim();
-         return Gk.test(Rk) && !/[{;]$/.test(Rk)
-       }
- 
-       function Ik(kk, Rk, jk) {
-         var rk, Yk;
-         if (!wk.has(null !== (rk = Jk(kk)) && void 0 !== rk ? rk : "") || null === Rk.line) return !0;
-         const Qk = Uk(kk),
-           Tk = Vk(null !== (Yk = null === jk || void 0 === jk ? void 0 : jk.constants) && void 0 !== Yk ? Yk : []);
-         return null !== Qk && dk(Qk, Rk.line, Tk)
+         return async mE => {
+           uE = !0;
+           try {
+             const uE = await EE(mE);
+             return "purchased" === uE && (XE = !0, IE(), OE()), uE
+           } finally {
+             uE = !1
+           }
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L189-L198` → after: `L1195-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1195-L1199) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L189-L198)

```diff
- 
-       function dk(kk, Rk, jk) {
-         var rk, Yk;
-         let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const wk = Uk(Rk);
-         if (null === wk) return !1;
-         const Tk = null !== (rk = lk[null !== (Yk = Jk(Rk)) && void 0 !== Yk ? Yk : ""]) && void 0 !== rk ? rk : [],
-           ck = kk => {
-             var Rk;
-             return null !== (Rk = yk(kk, jk)) && void 0 !== Rk ? Rk : kk.replace(/\s+/g, "").replace(/'/g, '"')
+       const ME = pE.NotificationProvider.showCustomPopup({
+         body: mE => {
+           OE = mE;
+           const XE = () => {
+             mE(), (0, UE.b)()
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L200-L205` → after: `L1201-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1201-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1201-L1233) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L200-L205)

```diff
-         for (let Uk = 1; Uk < Math.max(kk.length, wk.length); Uk++) {
-           var Ak, Ck;
-           const Rk = null !== (Ak = kk[Uk]) && void 0 !== Ak ? Ak : Tk[Uk],
-             rk = null !== (Ck = wk[Uk]) && void 0 !== Ck ? Ck : Tk[Uk];
-           if (void 0 === Rk || void 0 === rk) return !1;
-           if ((!Qk || null === yk(Rk, jk)) && ck(Rk) !== ck(rk)) return !1
+           return "membership" === EE.kind ? (0, JE.jsx)(Pm, {
+             prompt: EE.prompt,
+             buy: LE(EE.buy),
+             onOpenMemberCores: () => {
+               mE(), (0, qE.b)(EE.prompt)
+             },
+             onLogIn: XE
+           }) : (0, JE.jsx)(dE, {
+             prompt: EE.prompt,
+             buy: LE(EE.buy),
+             onLogIn: XE,
+             onOpenStore: () => {
+               mE(), (0, DE.i)({
+                 mode: "self",
+                 source: "creatorPurchase"
+               })
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L210-L214` → after: `L1271-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1271-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1271-L1277) · [Before (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L210-L214)

```diff
-           giveItem: [void 0, void 0, "1"]
-         },
-         Sk = {
-           giveItem: 1,
-           applyEffect: 1
+           sku: EE.cpSku,
+           name: EE.cpName,
+           description: EE.cpDescription,
+           icon: EE.cpIcon,
+           price: EE.cpPrice,
+           gameName: EE.cpGameName,
+           isTest: EE.cpIsTest
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L216-L278` → after: `L1279-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1279-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1279-L1299) · [Before (L216-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L216-L278)

```diff
-         qk = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         nk = /`([^`\n]+)`/g,
-         Kk = 1e3;
- 
-       function ak(kk, Rk) {
-         if (null === Rk || void 0 === Rk || kk.length > Kk || !kk.includes("api.")) return null;
-         const jk = new Set([...kk.matchAll(Yk.c)].map((kk => {
-           let [Rk] = kk;
-           return Rk
-         })));
-         if (jk.size > 1 || 0 === jk.size && !qk.test(kk)) return null;
-         const rk = 1 === jk.size ? [...jk][0] : "onPlayerJoin",
-           Qk = Vk(Rk.constants);
-         for (const [, Uk] of kk.matchAll(nk))
-           for (const kk of Uk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var wk;
- ... (47 more removed lines; see GitHub link above)
+         uE = EE => XE => function(EE, mE, XE) {
+           return new Promise((uE => {
+             const OE = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${EE.mC}`), zm(EE, "failed")
+             }), hm);
+             EE.waitingBuy = {
+               XC: mE,
+               settle: EE => {
+                 clearTimeout(OE), uE(XE(EE))
+               }
+             }, Qm(EE.mC, mE)
+           }))
+         }(mE, XE, EE);
+       return "product" === EE.cpProductKind ? {
+         kind: "product",
+         prompt: XE,
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L281` → after: `L1303-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1303-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1303-L1305) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L281)

```diff
-       function Zk(kk) {
+     function Bm(EE) {
+       const mE = EE;
+       "prompt" === mE.cpMsg ? function(EE) {
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L283-L288` → after: `L1307-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1307-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1307-L1363) · [Before (L283-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L283-L288)

```diff
-         return kk.length <= 1 ? null !== (Rk = kk[0]) && void 0 !== Rk ? Rk : "" : `${kk.slice(0,-1).join(", ")} and ${kk[kk.length-1]}`
-       }
-       const tk = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
- 
-       function Xk(kk) {
-         return new Set(kk.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((kk => "" === kk || tk.has(kk) ? [] : /^(?:minutes?|mins?)$/.test(kk) ? ["min"] : /^(?:seconds?|secs?)$/.test(kk) ? ["sec"] : [kk.length > 3 && kk … [truncated]
+         if ((null === (mE = jm) || void 0 === mE ? void 0 : mE.mC) === EE.cpPromptId) return void(jm.declined ? Sm(jm.mC) : null !== jm.waitingBuy && Qm(jm.mC, jm.waitingBuy.XC));
+         const XE = {
+             mC: EE.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           uE = Hm(Rm(EE, XE));
+         XE.close = uE.close, XE.showSuccess = uE.showSuccess, jm = XE, (0, OE.e)((() => {
+           XE.ended = !0, uE.close(), zm(XE, "failed"), jm === XE && (jm = null)
+         })), uE.result.then((EE => {
+           "declined" !== EE || XE.ended || (XE.declined = !0, Sm(XE.mC))
+         }))
+       }(mE) : "state" === mE.cpMsg ? function(EE) {
+ ... (41 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L290-L295` → after: `L1365-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1365-L1366) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L290-L295)

```diff
- 
-       function xk(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const rk = Xk(kk),
-           Yk = Xk(Rk);
-         return rk.size >= 2 && rk.size >= jk * Yk.size && [...rk].every((kk => Yk.has(kk)))
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(lE.e, "memberships")
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L297-L300` → after: `L1368-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1368-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1368-L1373) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L297-L300)

```diff
- 
-       function Jk(kk) {
-         var Rk, jk;
-         return void 0 === kk ? null : null !== (Rk = null === (jk = /\bapi\.(\w+)/.exec(kk)) || void 0 === jk ? void 0 : jk[1]) && void 0 !== Rk ? Rk : null
+       async end(EE) {
+         const mE = {
+             delegationId: EE
+           },
+           XE = await this.send("/social/membercores/end", mE);
+         return "ended" === XE.outcome && this.refresh(), XE
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L302-L372` → after: `L1375-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1375-L1377) · [Before (L302-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L302-L372)

```diff
-       const Nk = .7,
-         vk = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         fk = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function ik(kk, Rk, jk, wk, Uk) {
-         var Ak, Ek;
-         if (null === kk || null === Rk || null === Uk || void 0 === Uk || kk.length > rk.s) return null;
-         const Gk = (null !== (Ak = Uk.messages) && void 0 !== Ak ? Ak : []).filter((kk => !kk.text.includes("\u2026"))),
-           Lk = Vk(Uk.constants),
-           Dk = [];
-         for (const rk of kk.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const Rk = rk[1],
-             jk = Object.hasOwn(Qk, Rk) ? Qk[Rk] : void 0,
-             Yk = void 0 === jk ? null : ck(kk, rk.index + rk[0].length),
-             wk = null === Yk || void 0 === jk ? null : yk(Yk[jk], Lk);
-           null !== wk && Dk.push({
- ... (55 more removed lines; see GitHub link above)
+       async endLockNow(EE) {
+         const mE = {
+           delegationId: EE
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L374-L379` → after: `L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1379) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L374-L379)

```diff
-         const zk = (null !== (Ek = Uk.calls) && void 0 !== Ek ? Ek : []).filter((kk => "giveItem" === kk.name && (0, Yk.e)(kk.where) === Sk && void 0 !== kk.strings[0]));
-         return fk.test(null !== jk && void 0 !== jk ? jk : "") && kk.split("\n").some((kk => /\bapi\.giveItem\s*\(/.test(kk) && null !== Ck(kk, Rk, Uk, !0))) && zk.length > 0 ? {
-           kind: "gives",
-           where: Sk,
-           items: [...new Set(zk.map((kk => kk.strings[0])))]
-         } : null
+         await this.send("/social/membercores/end-lock-now", mE), this.refresh()
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L381-L393` → after: `L1381-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1381-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1381-L1385) · [Before (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L381-L393)

```diff
- 
-       function Vk(kk) {
-         return new Map(kk.flatMap((kk => {
-           var Rk;
-           let {
-             name: jk,
-             value: rk
-           } = kk;
-           const Yk = null === (Rk = /^(["'`])(.*)\1$/.exec(rk)) || void 0 === Rk ? void 0 : Rk[2];
-           return void 0 === Yk ? [] : [
-             [jk, Yk]
-           ]
-         })))
+       async send(EE, mE) {
+         return await pE.b.makeSocialApiRequest(EE, await DE.userContextManager.getCurrentUserContext(), mE, {
+           retries: 0,
+           minTimeout: 3e3
+         })
```

#### 24. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L395-L408` → after: `L1387-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1387-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1387-L1398) · [Before (L395-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L395-L408)

```diff
-     },
-     9527: (kk, Rk, jk) => {
-       jk.d(Rk, {
-         b: () => Yk,
-         c: () => rk,
-         e: () => Qk,
-         f: () => wk,
-         h: () => Tk
-       });
-       const rk = /\b(?:on[A-Z]\w*|tick)\b/g,
-         Yk = /tick|loop|update/i;
- 
-       function Qk(kk) {
-         return kk.split(" > ")[0].trim()
+     }
+     const CE = new qE;
+ 
+     function IE() {
+       const {
+         userContext: EE
+       } = (0, UE.d)();
+       (0, uE.useEffect)((() => CE.refetchWhileShown()), []);
+       const mE = (0, OE.h)(CE, !0);
+       return mE.accountId === EE.whamm ? mE : {
+         ...mE,
+         data: null
```

#### 25. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L410-L412` → after: `L1400-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1400-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1400-L1475) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L410-L412)

```diff
- 
-       function wk(kk) {
-         return kk.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((kk => kk.split(">").map((kk => kk.trim()))))
+     }
+ 
+     function cE(EE, mE) {
+       return null !== EE && 0 === EE.ownedCores && mE.loaded && null === mE.subscription
+     }
+   },
+   9950: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE,
+       h: () => DE,
+       j: () => pE,
+       m: () => lE,
+       p: () => OE
+     });
+     var uE = XE(2742);
+ 
+ ... (60 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L414-L423` → after: `L1477-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1477-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1477-L1491) · [Before (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L414-L423)

```diff
- 
-       function Tk(kk) {
-         var Rk;
-         const jk = kk.trim(),
-           rk = null === (Rk = /^\((.*)\)$/.exec(jk)) || void 0 === Rk ? void 0 : Rk[1];
-         if (void 0 === rk) return jk;
-         let Yk = 0;
-         for (const Qk of rk)
-           if (Yk += "(" === Qk ? 1 : ")" === Qk ? -1 : 0, Yk < 0) return jk;
-         return rk.trim()
+     }
+ 
+     function IE(EE) {
+       var mE;
+       let {
+         subscription: XE
+       } = EE;
+       const uE = DE(XE),
+         pE = qE(uE ? XE.actions.changeAtRenewalTo : null),
+         lE = uE ? XE.info.pendingProductId : null,
+         UE = null === lE ? null : null !== (mE = (0, OE.K)(lE)) && void 0 !== mE ? mE : null;
+       return null === XE || 0 === pE.length && null === UE ? null : {
+         subscription: XE,
+         levels: pE,
+         movingTo: UE
```

#### 27. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L425-L467` → after: `L1493-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1493-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1493-L1521) · [Before (L425-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L425-L467)

```diff
-     },
-     9513: (kk, Rk, jk) => {
-       jk.d(Rk, {
-         c: () => Kk,
-         e: () => ak
-       });
-       var rk = jk(9469),
-         Yk = jk(7881);
-       const Qk = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
-         wk = /(<=|>=|<|>)\s*$/,
-         Tk = /^\s*(<=|>=|<|>)(?![<>=])/,
-         ck = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
-         yk = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
-         Uk = 50,
-         Ak = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
- 
- ... (27 more removed lines; see GitHub link above)
+     }
+     const cE = {
+       placementId: OE.N,
+       plan: {
+         item: OE.N
+       },
+       loadPreview: null
+     };
+ 
+     function LE(EE) {
+       const mE = (0, pE.useMemberCorePlansSold)(),
+         {
+           offer: XE,
+           purchaseUnderWay: uE,
+           notice: OE,
+           subscribeHeld: DE,
+ ... (13 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L469-L534` → after: `L1523-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1523-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1523-L1525) · [Before (L469-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L469-L534)

```diff
-         Lk = {
-           bigger: "bigger = waits longer",
-           smaller: "smaller = waits less"
-         },
-         Dk = {
-           bigger: "bigger = happens more often",
-           smaller: "smaller = happens less often"
-         },
-         bk = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
- 
-       function Bk(kk) {
-         return kk.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
- 
-       function Ik(kk) {
-         const Rk = Bk(kk);
- ... (50 more removed lines; see GitHub link above)
+         changePlan: async function(EE, mE, XE) {
+           const uE = await CE(mE.pkg, XE, EE.subscription.key);
+           return qE.current && "completed" === (null === uE || void 0 === uE ? void 0 : uE.kind) && EE.reload(), uE
```

#### 29. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L537-L563` → after: `L1528-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1528-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1528-L1589) · [Before (L537-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L537-L563)

```diff
- 
-       function nk(kk, Rk) {
-         const jk = (0, rk.e)(kk);
-         if (function(kk, Rk) {
-             const jk = new RegExp(`^\\s*${(0,rk.e)(kk)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...Rk.matchAll(/\bsetTimeout\s*\(/g)].some((kk => {
-               const rk = function(kk, Rk) {
-                 let jk = 0,
-                   rk = null,
-                   Yk = -1;
-                 for (let Qk = Rk; Qk < kk.length; Qk++) {
-                   const Rk = kk[Qk];
-                   if (null !== rk) "\\" === Rk ? Qk++ : Rk === rk && (rk = null);
-                   else if ('"' === Rk || "'" === Rk || "`" === Rk) rk = Rk;
-                   else if ("([{".includes(Rk)) jk++;
-                   else if (")]}".includes(Rk)) {
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   9958: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => PE,
+       f: () => oE
+     });
+     var uE = XE(86),
+       OE = XE(4753),
+       pE = XE(4745),
+       lE = XE(170),
+       UE = XE(1441),
+       DE = XE(2210),
+       qE = XE(2714),
+       CE = XE(4803),
+       IE = XE(5088),
+ ... (46 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L565-L586` → after: `L1591-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1591-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1591-L1635) · [Before (L565-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L565-L586)

```diff
-         const Yk = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${jk}(?![\\w$])(?!\\s*[/-])`);
-         return Ck(kk) && Yk.test(Rk) ? {
-           hint: `a bigger ${kk} makes it last longer`,
-           ...Gk
-         } : null
-       }
- 
-       function Kk(kk, Rk) {
-         var jk;
-         return null !== (jk = function(kk, Rk, jk) {
-           const Qk = `${(0,rk.e)(kk)}(?![\\w$])`,
-             Uk = kk => (0, Yk.e)(kk, new RegExp(Qk), Yk.k).length > 0;
-           for (const rk of (0, Yk.e)(Rk, new RegExp(Qk, "g"), Yk.k)) {
-             const Qk = Rk.slice(0, rk.index),
-               Gk = Rk.slice(rk.index + kk.length),
-               Lk = (0, Yk.e)(Qk, wk, (0, Yk.i)("<>=!"))[0];
- ... (6 more removed lines; see GitHub link above)
+         mE();
+         const XE = DE.e.addRefetchListener("billing", mE);
+         return () => {
+           EE = !0, XE()
+         }
+       }), [JE, OE, TE, sE]);
+       const BE = JE && null !== EE && null !== bE && bE.for === OE,
+         fE = BE ? function(EE, mE, XE, uE) {
+           var OE, UE;
+           const DE = (0, LE.e)(EE.customerInfo, mE, uE),
+             CE = null === DE ? void 0 : AE(EE, mE);
+           if (null === DE || void 0 === CE) return null;
+           const [cE, ME] = CE, eE = (0, qE.getBillingStore)(), oE = PE(ME), JE = ME.store === eE && null !== (OE = XE.find((EE => EE.productId === oE))) && void 0 !== OE ? OE : null;
+           return {
+             key: cE,
+             info: ME,
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L588-L593` → after: `L1637-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1637-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1637-L1657) · [Before (L588-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L588-L593)

```diff
-             }
-             const Dk = Tk.exec(Gk);
-             if (null !== Dk && yk.test(Qk)) {
-               const Yk = Dk[1],
-                 Qk = Ek(Rk, rk.index + kk.length + Dk[0].length, 1);
-               if (null !== Qk && !Uk(Qk)) return qk(kk, `${kk} ${Yk} ${Qk}`, Yk.startsWith(">"), !1, Qk, jk, dk.test(Gk))
+             }(fE.key, EE);
+             return HE((EE => null === EE ? null : {
+               ...EE,
+               for: OE,
+               answer: mE
+             })), (0, CE.h)(), !1
+           } catch (XE) {
+             return (0, cE.j)(XE, iE), !0
+           } finally {
+             QE(!1)
+           }
+         },
+         openManagePage: async function() {
+           if (null !== fE && !zE && !(0, cE.e)(OE)) {
+             QE(!0), iE(null);
+             try {
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L596-L597` → after: `L1660-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1660-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1660-L1663) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L596-L597)

```diff
-           return null
-         }(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== jk ? jk : nk(kk, Rk)
+         },
+         reload: function() {
+           jE(!1), RE((EE => EE + 1))
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L599-L602` → after: `L1665-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1665-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1665-L1674) · [Before (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L599-L602)

```diff
- 
-       function ak(kk, Rk) {
-         var jk, rk;
-         return null !== (jk = null === (rk = Kk(kk, Rk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === rk ? void 0 : rk.hint) && void 0 !== jk ? jk : null
+     }
+   },
+   9696: (EE, mE, XE) => {
+     function uE(EE) {
+       let mE = pE[EE];
+       const XE = EE.split(" ");
+       if (XE.splice(XE.length - 2, 2), XE.length > 0) {
+         const EE = XE.join(" "),
+           uE = OE[EE];
+         uE && (mE = uE)
```

#### 34. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L604-L655` → after: `L1676-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1676-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1676-L1811) · [Before (L604-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L604-L655)

```diff
-     },
-     9508: (kk, Rk, jk) => {
-         jk.d(Rk, {
-           C: () => xk,
-           D: () => Lk,
-           E: () => Dk,
-           H: () => uk,
-           L: () => Bk,
-           e: () => Gk,
-           i: () => Uk,
-           l: () => Vk,
-           m: () => Nk,
-           o: () => ck,
-           r: () => Fk,
-           t: () => Zk,
-           x: () => Sk,
- ... (36 more removed lines; see GitHub link above)
+       return mE
+     }
+     XE.d(mE, {
+       d: () => pE,
+       f: () => uE
+     });
+     const OE = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+ ... (120 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L657-L661` → after: `L1813-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1813-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1813-L1828) · [Before (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L657-L661)

```diff
- 
-         function Dk() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 36. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L663-L668` → after: `L1830-L1839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1830-L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1830-L1839) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L663-L668)

```diff
-         const bk = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function Bk(kk, Rk) {
-           let jk = Rk;
-           for (let rk = ""; jk !== rk;) rk = jk, jk = jk.replace(bk, "");
-           return `<${kk}>\n${jk}\n</${kk}>`
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 37. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L670-L1193` → after: `L1841-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L1841-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/167.js#L1841-L1926) · [Before (L670-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/167.js#L670-L1193)

```diff
-         const Ik = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           dk = .15,
-           lk = 100,
-           Sk = "Messages my game sends";
- 
-         function qk(kk) {
-           return kk.map((kk => {
-                 let {
- ... (508 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/168.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   9502: (kk, Rk, jk) => {
+   38503: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       FORMER_BLOCK_IMAGE_NAMES: () => uE,
+       textureAnimationData: () => OE.p,
+       textureNameToIndex: () => OE.t
+     });
+     const uE = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((EE => [EE, `${EE}_block`])));
+     var OE = XE(9704)
+   },
+   9813: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/168.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/168.js#L6)

```diff
-       e: () => rk
+       d: () => OE,
+       g: () => pE
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L213` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/168.js#L18-L20) · [Before (L8-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/168.js#L8-L213)

```diff
-     const rk = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (190 more removed lines; see GitHub link above)
+     var uE = XE(9741);
+     const OE = "Air",
+       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169, 278];
+ export const ids = [169];
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L4-L318) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   42264: (kk, Rk, jk) => {
+   42844: (EE, mE, XE) => {
+     var uE = XE(42849);
+ 
+     function OE(EE) {
+       for (var mE, XE, OE = 0, pE = EE.length, lE = 0; lE < EE.length;) {
+         for (mE = EE[lE], XE = 0; lE < pE && EE[lE] === mE;) ++lE, ++XE;
+         OE += uE.log2(XE) / 7 | 0, OE += uE.log2(mE >>> 0) / 7 | 0, OE += 2
+       }
+       return OE
+     }
+     mE.size = OE, mE.encode = function(EE, mE) {
+       mE || (mE = new Uint8Array(OE(EE)));
+       for (var XE, uE, pE = 0, lE = mE.length, UE = 0; UE < EE.length;) {
+         for (XE = EE[UE], uE = 0; UE < EE.length && EE[UE] === XE;) ++UE, ++uE;
+         for (; pE < lE && uE >= 128;) mE[pE++] = 128 + (127 & uE), uE >>>= 7;
+         if (pE >= lE) throw new Error("RLE buffer overflow");
+ ... (299 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L320-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L320-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L320-L332) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L6)

```diff
-       e: () => Dk,
+       d: () => OE
+     });
+     var uE = XE(42857);
+     async function OE() {
+       const {
+         averageColors: EE
+       } = await XE.e(9).then((() => XE(39106)));
+       return new uE.b(EE)
+     }
+   },
+   42857: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L105` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L335-L338) · [Before (L9-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L9-L105)

```diff
-     jk(39053);
-     var rk = jk(76),
-       Yk = jk(1963),
-       Qk = jk(2604),
-       wk = jk(2663),
-       Tk = jk(21),
-       ck = jk(4311),
-       yk = jk(42267),
-       Uk = jk(42272),
-       Ak = jk(39035),
-       Ck = jk(39044),
-       Ek = jk(39064),
-       Gk = jk(39059);
-     var Lk = jk(1413);
-     const Dk = (0, rk.memo)((function() {
-       var kk;
- ... (81 more removed lines; see GitHub link above)
+     var uE = XE(9704);
+     const OE = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L107-L231` → after: `L340-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L340-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L340-L371) · [Before (L107-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L107-L231)

```diff
-       dk = {
-         current: null
-       };
-     let lk = 0,
-       Sk = 0,
-       qk = !1;
- 
-     function nk(kk) {
-       Sk = kk, Bk[0].current || Ik.current || dk.current ? pk(Kk()) : lk = kk
-     }
- 
-     function Kk() {
-       return qk ? 0 : Sk
-     }
- 
-     function ak(kk) {
- ... (109 more removed lines; see GitHub link above)
+       pE = [150, 150, 150],
+       lE = -2147483648;
+     class UE {
+       constructor(EE) {
+         this.averages = EE, this.byId = new Map
+       }
+       get(EE) {
+         var mE, XE, lE, UE, DE;
+         const qE = this.byId.get(EE);
+         if (void 0 !== qE) return qE;
+         const CE = null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : "",
+           IE = CE.split("|")[0],
+           cE = null !== (lE = this.averages[CE]) && void 0 !== lE ? lE : this.averages[IE],
+           LE = null !== (UE = null !== (DE = null === cE || void 0 === cE ? void 0 : cE[0]) && void 0 !== DE ? DE : OE[IE]) && void 0 !== UE ? UE : 0 === (null === cE || void 0 === cE ? void 0 : cE.length) ? null : pE;
+         return this.byId.set(EE, LE), LE
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L234-L241` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L374) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L234-L241)

```diff
-       g: () => Yk,
-       j: () => rk
-     })
-   },
-   42272: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Tk,
-       d: () => wk
+       g: () => pE
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L243-L678` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/169.js#L376-L378) · [Before (L243-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/169.js#L243-L678)

```diff
-     let rk = null;
-     const Yk = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       Qk = {
-         crosshairAccuracy: kk => {
-           const Rk = Yk.crosshairAccuracy.at(-1);
-           Rk ? Rk.hook(kk) : rk = kk
-         },
-         turnDamageIndicators: kk => {
-           var Rk;
-           null === (Rk = Yk.turnDamageIndicators.at(-1)) || void 0 === Rk || Rk.hook(kk)
-         },
-         turnSoundCues: kk => {
- ... (420 more removed lines; see GitHub link above)
+     var uE = XE(9741);
+     const OE = "Air",
+       pE = Object.freeze(new uE.i(OE, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L161` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L4-L161)

```diff
-   42535: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => lk,
-       e: () => dk
-     });
-     var rk = jk(4031),
-       Yk = jk(1963),
-       Qk = jk(76),
-       wk = jk(9500),
-       Tk = jk(4e3),
-       ck = jk(1650),
-       yk = jk(2604),
-       Uk = jk(2571),
-       Ak = jk(1970),
-       Ck = jk(1528),
-       Ek = jk(42539),
- ... (142 more removed lines; see GitHub link above)
+   42588: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L163-L919` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L6-L11) · [Before (L163-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L163-L919)

```diff
-       startWasmPadGameplay: () => mR
-     });
-     var rk = jk(12767);
-     var Yk = jk(29),
-       Qk = jk(12669),
-       wk = jk(12678),
-       Tk = jk(11978),
-       ck = jk(12008),
-       yk = jk(11989),
-       Uk = jk(11950);
-     class Ak {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(kk, Rk, jk) {
-         const rk = (0, Uk.f)(kk, Rk.lookDeadzone);
- ... (741 more removed lines; see GitHub link above)
+       getBlockFaces: () => cE,
+       getBlockTextureUrl: () => LE,
+       getIngameIconUrl: () => AE,
+       getItemIconUrl: () => eE,
+       getItemTextureUrl: () => ME,
+       getParticleTextureUrl: () => PE
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L924-L928` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L22-L24) · [Before (L924-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L924-L928)

```diff
-       rk = kk
-     }
- 
-     function Qk(kk) {
-       rk === kk && (rk = null)
+       UE.has(EE) || (UE.add(EE), DE.add(EE), qE ??= setTimeout((() => {
+         console.warn(`Default textures: no default texture for ${DE.size} names`, [...DE]), DE.clear(), qE = null
+       }), 1e3))
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L998-L1005` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L28-L31) · [Before (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L998-L1005)

```diff
-       return !ArrayBuffer.isView(kk) || kk instanceof DataView ? Array.isArray(kk) ? kk.map((kk => Rk(kk))) : kk : Array.from(kk, (kk => Rk(kk)))
-     }
- 
-     function wk(kk) {
-       if ("string" !== typeof kk) return kk;
-       for (let Rk = 0; Rk < kk.length; Rk++) {
-         const jk = kk.charCodeAt(Rk);
-         if (jk >= 55296 && jk <= 57343) return ck.decode(Tk.encode(kk))
+       try {
+         return (0, pE.getDefaultTexture)(EE, mE).url
+       } catch {
+         return CE(EE), null
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1105-L1115` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L36-L43) · [Before (L1105-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1105-L1115)

```diff
-       return Ck(kk)
-     }
- 
-     function Zk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.pU)];
-       var Rk
-     }
- 
-     function tk(kk) {
-       return (Uk ??= (0, rk.e)().map((kk => kk.name)), Uk).map((Rk => {
-         return "string" === typeof(jk = kk[Rk]) ? wk(jk) : Qk(jk, yk);
+       var mE, XE;
+       const pE = OE.f[EE];
+       if (!pE || pE.itemTexture || !pE.textureInfo) return null;
+       const {
+         textureInfo: UE,
+         texturePerSide: DE
+       } = pE, qE = EE => {
+         return "string" === typeof(mE = DE && Array.isArray(UE) ? UE[DE[EE]] : UE) ? IE(mE, lE.f.BLOCK) : mE && "object" === typeof mE && "animTextures" in mE ? IE((0, uE.f)(mE), lE.f.BLOCK) : null;
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1117-L1121` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L45-L50) · [Before (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1117-L1121)

```diff
-       }))
-     }
- 
-     function Xk(kk) {
-       return wk(kk)
+       }, CE = qE(2);
+       return CE ? {
+         top: CE,
+         left: null !== (mE = qE(4)) && void 0 !== mE ? mE : CE,
+         right: null !== (XE = qE(0)) && void 0 !== XE ? XE : CE
+       } : null
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1125-L1126` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L54) · [Before (L1125-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1125-L1126)

```diff
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.Rc), wk(Rk.jc)];
-       var Rk
+       return IE(EE.replace(/\.png$/, ""), lE.f.BLOCK)
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1130-L1141` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L58-L60) · [Before (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1130-L1141)

```diff
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [wk(Rk.lU), Rk.accepted, Rk.SU];
-       var Rk
-     }
- 
-     function Nk(kk) {
-       return null === (Rk = kk) || "object" !== typeof Rk ? Rk : [Rk.eU, Rk.WU, Rk.OU];
-       var Rk
-     }
-   },
-   42545: (kk, Rk, jk) => {
-     function rk(kk) {
-       return kk.includes("Leaf Bed")
+       var mE;
+       const XE = OE.f[EE];
+       return IE(null !== (mE = null === XE || void 0 === XE ? void 0 : XE.itemTexture) && void 0 !== mE ? mE : "string" === typeof(null === XE || void 0 === XE ? void 0 : XE.textureInfo) ? XE.textureInfo : EE, lE.f.ITEM)
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1145` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L64-L65) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1145)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(kk) && !rk(kk)
+       var mE, XE;
+       return OE.f[EE] ? null !== (mE = null === (XE = cE(EE)) || void 0 === XE ? void 0 : XE.top) && void 0 !== mE ? mE : ME(EE) : null
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1149` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L69) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1149)

```diff
-       return kk.includes(" Strongbed")
+       return IE(EE, lE.f.ICON)
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1153` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L73-L80) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1153)

```diff
-       return rk(kk) || Yk(kk) || Qk(kk)
+       try {
+         return Object(function() {
+           var EE = new Error("Cannot find module 'undefined'");
+           throw EE.code = "MODULE_NOT_FOUND", EE
+         }())
+       } catch {
+         return CE(EE), null
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1162` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L83) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1162)

```diff
-   42539: (kk, Rk, jk) => {
+   9835: (EE, mE, XE) => {
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1164` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L85) · [Before (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1164)

```diff
-       b: () => Tk
+       c: () => uE
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1186-L1193` → after: `L88-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L88-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L88-L187) · [Before (L1186-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1186-L1193)

```diff
-       get leafBeds() {
-         return wk().leafBeds
-       },
-       get woolBeds() {
-         return wk().woolBeds
-       },
-       get strongBeds() {
-         return wk().strongBeds
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (84 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1195-L1196` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L189-L204) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1195-L1196)

```diff
-       get beds() {
-         return wk().beds
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+         }
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1198-L1199` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L206-L215) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1198-L1199)

```diff
-       get bedHeads() {
-         return wk().bedHeads
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1201` → after: `L217-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L217-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/170.js#L217-L244) · [Before (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/170.js#L1201)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+         name: "Quarryman's Cleaver",
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L23` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L4-L23)

```diff
-   10243: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => wk,
-       f: () => Tk
-     });
-     var rk = jk(117);
-     const Yk = "AW-16469618203",
-       Qk = !(0, rk.isMobileApp)();
- 
-     function wk() {
-       Qk && window.gtag("config", Yk)
-     }
- 
-     function Tk() {
-       Qk && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Yk}/ipUBCJKWoJUZEJvcqa09`
- ... (4 more removed lines; see GitHub link above)
+   9924: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L26-L27` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L7) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L26-L27)

```diff
-       d: () => wk,
-       g: () => Tk
+       e: () => DE
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L29-L34` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L9-L12) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L29-L34)

```diff
-     let rk = !1;
-     const Yk = [];
- 
-     function Qk() {
-       return rk
-     }
+     var uE = XE(4976),
+       OE = XE(4016),
+       pE = XE(5193),
+       lE = XE(1412);
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L37-L95` → after: `L15-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L15-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L15-L43) · [Before (L37-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L37-L95)

```diff
-       if (rk === kk) return !1;
-       rk = kk;
-       for (const Rk of Yk) Rk();
-       return !0
-     }
- 
-     function Tk(kk) {
-       Yk.push(kk)
-     }
-   },
-   41979: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Tk,
-       e: () => wk,
-       f: () => ck
-     });
- ... (43 more removed lines; see GitHub link above)
+       let {
+         item: mE
+       } = EE;
+       if ("giftVoucher" === mE.kind) {
+         const EE = (0, uE.c)(mE.pack);
+         return null === EE ? null : (0, lE.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: EE,
+           alt: "",
+           draggable: !1
+         })
+       }
+       const XE = function(EE) {
+         switch (EE.kind) {
+           case "xpBoost":
+             return {
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L98-L101` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L46-L66) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L98-L101)

```diff
-     function wk(kk) {
-       return function(kk, Rk, jk) {
-         return void 0 !== kk && Yk(kk) && "cellular" !== kk.type && (jk || void 0 !== Rk && Rk > 0 && Rk <= rk)
-       }(navigator.connection, navigator.hardwareConcurrency, kk)
+     function DE(EE, mE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: mE("metaInventory:xpBoostTitle", {
+               multiplier: EE.multiplier
+             }), detail: mE("metaInventory:xpBoostDetail", {
+               minutes: EE.minutes
+             })
+           };
+         case "gameGold":
+           return {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L104` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L69) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L104)

```diff
-   41966: (kk, Rk, jk) => {
+   9896: (EE, mE, XE) => {
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L106-L111` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L71) · [Before (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L106-L111)

```diff
-       loadCharacterCustomisationUI: () => xR,
-       loadCharacterPreview: () => JR,
-       loadGameAheadOfCode: () => XR,
-       matchmakeAndPlay: () => iR,
-       matchmakeForAhead: () => TR,
-       setUpGame: () => NR
+       default: () => fE
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L113-L180` → after: `L73-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L73-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L73-L94) · [Before (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L113-L180)

```diff
-     var rk = jk(1576),
-       Yk = jk(761),
-       Qk = jk(21),
-       wk = jk(7286),
-       Tk = jk(38665),
-       ck = jk(1026),
-       yk = jk(2186),
-       Uk = jk(5746),
-       Ak = jk(5769),
-       Ck = jk(5713),
-       Ek = jk(5784),
-       Gk = jk(5802);
-     var Lk = jk(117),
-       Dk = jk(39),
-       bk = jk(5775);
-     const Bk = "shaderPackListingCheckedAt",
- ... (52 more removed lines; see GitHub link above)
+     XE(9902);
+     var uE = XE(86),
+       OE = XE(780),
+       pE = XE(7593),
+       lE = XE(1530),
+       UE = XE(2219),
+       DE = XE(1897),
+       qE = XE(2001),
+       CE = XE(2050),
+       IE = XE(1991),
+       cE = XE(9908),
+       LE = XE(1441),
+       ME = XE(6682),
+       eE = XE(1595),
+       AE = XE(2210),
+       PE = XE(1850),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L182-L193` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L96-L99) · [Before (L182-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L182-L193)

```diff
-     function Mk(kk, Rk) {
-       if (!kk.isError() || Rk.direct || Rk.review) return null;
-       const {
-         code: jk,
-         debugResult: rk
-       } = kk.asError(), {
-         ij: Qk,
-         gameRefused: wk,
-         rematch: Tk,
-         gameServerUnreachable: ck,
-         joinFailure: yk,
-         error: Uk
+     function hE(EE) {
+       let {
+         item: mE,
+         close: XE
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L226` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L101-L115) · [Before (L195-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L195-L226)

```diff
-       return !0 === Qk || !0 === wk || !0 === Tk ? null : jk === Yk.k.REQUEST_TO_MATCHMAKING ? (0, ek.f)(Uk) && !Rk.updateRejoin && !0 !== rk.serverWaitEnded ? "matchmake" : null : jk !== Yk.k.CONNECT_TO_GAME_SERVER || void 0 === yk ? null : "refused" === yk.at ? yk.code === Pk.c … [truncated]
-     }
-     const kR = {
-       readFlag: () => (0, gk.m)(mk.d, {
-         timeoutMs: 2e3,
-         maxAgeMs: 3e4
-       }),
-       pageHidden: () => "hidden" === document.visibilityState,
-       route: Nk.g,
-       reportFailure: hk.g,
-       reportOutcome: pk.u,
-       now: () => performance.now()
-     };
-     async function RR(kk, Rk, jk) {
-       var rk;
-       let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kR;
- ... (16 more removed lines; see GitHub link above)
+       const {
+         t: OE
+       } = (0, lE.F)(), {
+         userContext: pE
+       } = (0, LE.d)(), {
+         friends: qE
+       } = (0, AE.n)(), CE = (0, uE.useMemo)((() => (0, AE.g)(qE).slice(0, 5)), [qE]), [cE, ME] = (0, uE.useState)(""), [PE, hE] = (0, uE.useState)(null), [jE, zE] = (0, uE.useState)(null), QE = (0, uE.useRef)(null), SE = async EE => {
+         const uE = EE.trim();
+         if ("" === uE || null !== PE) return;
+         hE(uE), zE(null);
+         const lE = await (0, bE.i)(pE, mE.id, uE);
+         if (hE(null), "gifted" === lE) return UE.g.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: uE
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L228-L247` → after: `L117-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L117-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L117-L181) · [Before (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L228-L247)

```diff
-           return !0 === Qk && !jk.pageHidden() && Yk.takeAutoRetry()
-         }(wk, jk, Yk, Tk)) return Qk;
-       console.log(`Joining again after a ${wk} failure`);
-       const ck = await kk(!0);
-       return jk.aborted ? ck.isError() ? Qk : ck : ck.isError() && !(0, hk.e)(ck.asError().debugResult) ? ck : (Yk.reportOutcome(ck.isError() ? Wk[wk].failed : Wk[wk].ok, Yk.now() - Tk), ck.isError() && function(kk, Rk) {
-         return null !== Mk(kk, {
-           ...Rk,
-           updateRejoin: !1
-         }) || !0 === kk.asError().debugResult.rematch
-       }(ck, Rk) ? Qk : ck)
-     }
- 
-     function jR(kk) {
-       null !== kk && Nk.g.afterAliasJoinLeft(performance.now() - kk)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+         }), void XE();
+         zE(OE(`metaInventory:giftError_${lE}`))
+       };
+       return (0, HE.jsxs)("div", {
+         className: "PromptGenericPopup MetaInventoryGiftPopup",
+         children: [(0, HE.jsxs)("div", {
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, HE.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, HE.jsx)(yE.b, {
+               item: mE
+             })
+           }), (0, HE.jsxs)("div", {
+             children: [(0, HE.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: OE("metaInventory:giftTitle", {
+ ... (49 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L251-L257` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L186-L194) · [Before (L251-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L251-L257)

```diff
-     function YR(kk, Rk, jk, rk, Yk) {
-       const Qk = QR(kk);
-       !(0, dk.B)(Qk) && (0, ik.h)() && Xk.d.getLobbyKnownPlayers(jk, Rk, Qk).then((kk => {
-         !0 !== (null === rk || void 0 === rk ? void 0 : rk.aborted) && (0, ik.k)(kk.knownPlayers, Yk)
-       })).catch((kk => {
-         console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === rk || void 0 === rk ? void 0 : rk.aborted) && (0, ik.k)([], Yk)
-       }))
+     function zE(EE, mE, XE) {
+       if (null === EE.expiresAt) return mE("metaInventory:noExpiry");
+       if (EE.expiresAt <= XE) return mE("metaInventory:expired");
+       const uE = (0, jE.e)(Math.ceil((EE.expiresAt - XE) / 6e4));
+       return "blockPass" === EE.source ? mE("metaInventory:expiresWithSeason", {
+         time: uE
+       }) : mE("metaInventory:expiresIn", {
+         time: uE
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L261-L305` → after: `L199-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L199-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L199-L223) · [Before (L261-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L261-L305)

```diff
-       return kk instanceof lk.f ? kk.getLobbyName() : kk
-     }
-     setTimeout((() => {
-       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
-     }), 3e3);
-     const wR = 1e4;
- 
-     function TR(kk, Rk, jk, Qk) {
-       let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wk,
-         ck = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         yk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, zk.e)();
-       const Uk = performance.now();
-       return (0, sk.e)(async function(kk, Rk, jk, Qk) {
-         let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (29 more removed lines; see GitHub link above)
+       let {
+         item: mE,
+         busy: XE,
+         onAct: uE
+       } = EE;
+       const {
+         t: OE
+       } = (0, lE.F)(), pE = () => {
+         uE(mE)
+       };
+       switch (mE.kind) {
+         case "xpBoost":
+           return (0, HE.jsx)(IE.o, {
+             className: "MetaInventoryItemAction",
+             disabled: XE,
+             onClick: pE,
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L349-L360` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L227) · [Before (L349-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L349-L360)

```diff
- 
-     function KR() {
-       return new Promise((kk => {
-         (0, bR.u)(kk)
-       }))
-     }
- 
-     function aR() {
-       (0, wk.c)() || (0, SR.loadWasmPlayAhead)().catch((kk => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
-       }))
-     }
+     const iE = new Set;
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L363-L365` → after: `L230-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L230-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L230-L286) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L363-L365)

```diff
-       qR || (0, dR.d)({
-         step: "skip",
-         reason: kk
+       let {
+         stack: mE,
+         busy: XE,
+         newIds: OE,
+         onAct: pE
+       } = EE;
+       const {
+         t: UE
+       } = (0, lE.F)(), [DE, qE] = (0, uE.useState)(!1), [CE] = mE.items, cE = mE.items.some((EE => OE.has(EE.id))), {
+         title: LE,
+         detail: ME
+       } = (0, yE.e)(CE, UE), eE = () => {
+         qE((EE => !EE))
+       };
+       return (0, HE.jsxs)("div", {
+         className: "MetaInventoryItem",
+ ... (41 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L369-L397` → after: `L290-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L290-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L290-L303) · [Before (L369-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L369-L397)

```diff
-     function zR() {
-       (0, wk.c)() ? pR("join_first"): (0, SR.importClientLoad)().then((async kk => {
-         if ((0, wk.c)()) return void pR("join_first");
-         qR = !0, (0, lR.o)("prefetch");
-         const Rk = kk.startLoadAheadOfJoin(nR());
-         (0, IR.d)((() => {
-           (0, wk.c)() || kk.probeWebgl2AheadOfJoin()
-         })), await Rk, (0, IR.d)(aR)
-       }), (kk => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), pR("chunk_failed")
-       }))
-     }
-     var FR = jk(2177),
-       HR = jk(1269),
-       ZR = jk(1463);
- 
- ... (13 more removed lines; see GitHub link above)
+     function RE(EE) {
+       let {
+         boost: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, lE.F)();
+       return (0, HE.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: XE("metaInventory:running", {
+           multiplier: mE.multiplier,
+           minutes: Math.max(1, Math.ceil(mE.endsInMs / 6e4))
+         })
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L400-L401` → after: `L306-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L306-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L306-L329) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L400-L401)

```diff
-     function xR() {
-       return Promise.all([jk.e(270), jk.e(298)]).then((() => jk(55234)))
+     function BE(EE) {
+       let {
+         title: mE,
+         stacks: XE,
+         busy: uE,
+         newIds: OE,
+         onAct: pE,
+         note: lE
+       } = EE;
+       return 0 === XE.length ? null : (0, HE.jsxs)("section", {
+         className: "MetaInventorySection",
+         children: [(0, HE.jsxs)("h2", {
+           className: "MetaInventorySectionTitle SmallTextBold",
+           children: [mE, lE]
+         }), (0, HE.jsx)("div", {
+           className: "MetaInventoryGrid",
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L405-L432` → after: `L333-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L333-L343) · [Before (L405-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L405-L432)

```diff
-       return jk.e(270).then((() => jk(55243)))
-     }
-     async function NR() {
-       return await async function() {
-         if ((0, bR.e)()) {
-           if ((0, Tk.g)()) try {
-             await (0, bR.q)("wasm loads ahead");
-             const kk = await (0, SR.importClientLoad)();
-             qR = !0, (0, lR.o)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(nR()), KR()]), await (0, bR.q)("wasm previews");
-             const {
-               pagePreviews: Rk
-             } = await Promise.all([jk.e(219), jk.e(110), jk.e(125), jk.e(296), jk.e(315), jk.e(200), jk.e(295), jk.e(132), jk.e(294), jk.e(116), jk.e(61), jk.e(199), jk.e(354), jk.e(353), jk.e(87)]).then((() => jk(55253)));
-             Rk().prefetch((0, bR.e)() ? bR.q : void 0)
-           } catch (kk) {
-             console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", kk)
-           }
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: EE
+       } = (0, lE.F)(), mE = (0, CE.useNavigatePreserveSearch)(), {
+         userContext: XE,
+         isUserContextUpdating: eE
+       } = (0, LE.d)(), AE = (0, bE.I)(XE), oE = (0, bE.s)(), [JE, TE] = (0, uE.useState)(!1), yE = (0, cE.b)(), jE = (0, bE.F)();
+       (0, uE.useEffect)((() => {
+         jE && mE((0, OE.i)({
+           name: XE.getPlayerName()
+         }), {
+           replace: !0
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L434-L543` → after: `L345-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L345-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L345-L361) · [Before (L434-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L434-L543)

```diff
-       }(kk, LR)
-     }))), (0, Tk.g)() ? (0, lR.g)((() => {
-       (0, yk.f)(zR)
-     })) : pR("save_data");
-     const vR = Qk.c.get("router");
-     null === vR ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function kk(Rk) {
-         if ((0, HR.c)(Rk.state.location.pathname)) return oR(), void(0, SR.loadWasmPlay)().catch((() => {}));
-         const jk = Rk.subscribe((rk => {
-           (0, HR.c)(rk.location.pathname) && (jk(), oR(), (0, FR.i)().then((() => {
-             kk(Rk)
-           })))
-         }))
-       }(vR),
-       function() {
-         const {
-           canUseShaderPacks: kk
- ... (94 more removed lines; see GitHub link above)
+       }), [jE, mE, XE]);
+       const [zE, SE] = (0, uE.useState)(null);
+       (0, uE.useEffect)((() => {
+         SE(null)
+       }), [XE]), (0, uE.useEffect)((() => {
+         if (null === AE || null !== zE) return;
+         const EE = AE.items.filter((EE => EE.isNew));
+         SE(EE.length < AE.items.length ? new Set(EE.map((EE => EE.id))) : iE), (0, bE.o)(XE, !0)
+       }), [AE, zE, XE]);
+       const sE = async EE => {
+         if ("giftVoucher" !== EE.kind) {
+           if (TE(!0), "xpBoost" === EE.kind) {
+             const mE = await (0, bE.B)(XE, EE.id);
+             UE.g.showMessage("used" === mE ? {
+               translationKey: "metaInventory:boostOn",
+               params: {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L545-L572` → after: `L363-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L363-L371) · [Before (L545-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L545-L572)

```diff
-               return Yk
-             }(((kk, Rk) => Dk(!1, !0, kk, Rk)), ck, Lk);
-             return kk.isError() || (Ek = kk.getValue(), Gk = performance.now()), kk
-           }, Bk = !(0, dk.B)(wk), Ik = Rk => kk({
-             place: Ek,
-             userContext: Tk,
-             direct: Bk,
-             matchedAt: Gk,
-             rematch: bk
-           }, Rk), qk = () => (0, Sk.n)(new URL(Ek.endpoint).hostname), nk = qk() ? performance.now() : null, zk = Bk ? {
-             result: await Ik(ck),
-             blockedAt: null,
-             failureChecked: !1
-           } : await async function(kk, Rk, jk) {
-             const rk = new ak.e(jk),
-               Yk = new AbortController;
- ... (12 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:useError_${mE}`
+             })
+           } else {
+             const mE = await (0, bE.e)(XE, EE.id);
+             UE.g.showMessage("claimed" === mE ? {
+               translationKey: `metaInventory:goldClaimed_${EE.currency}`,
+               params: {
+                 amount: String(EE.amount)
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L574-L604` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L373-L375) · [Before (L574-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L574-L604)

```diff
-             } finally {
-               Yk.abort(), rk.unfollow()
-             }
-           }(Ek.endpoint, Ik, ck);
-           let Xk = null !== nk && void 0 !== nk ? nk : zk.blockedAt,
-             xk = zk.result;
-           const Jk = () => null === Xk ? null : performance.now() - Xk,
-             sk = xk.isError() && !0 === xk.asError().debugResult.rematch,
-             Pk = sk && !Uk;
-           let mk = null;
-           if (!xk.isError() || Bk || ck.aborted || sk || null !== zk.blockedAt || zk.failureChecked || (mk = await Nk.g.afterJoinFailed(Ek.endpoint, xk.asError().debugResult, Jk())), xk.isError() && !Bk && ("reroute" === mk || !ck.aborted && (Pk || null !== zk.blockedAt))) {
-             if (sk || (Xk ??= performance.now(), Kk.l.EA("gameServerRouteSwitched")), ck.aborted) return jR(Xk), rR();
-             console.log("Matchmaking again"), Ak.matchmadeAgain = !0;
-             const kk = await bk();
-             if (kk.isError()) return kk.asError().forward();
-             if (ck.aborted) return jR(Xk), rR();
- ... (15 more removed lines; see GitHub link above)
+             } : {
+               translationKey: `metaInventory:claimError_${mE}`
+             })
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L606-L615` → after: `L377-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L377-L388) · [Before (L606-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L606-L615)

```diff
-           return xk.isError() ? (!0 === xk.asError().debugResult.ij && ck.aborted && jR(Xk), xk.asError().forward()) : (Nk.g.afterJoined(Ek.endpoint), Kk.l.EA("joinedGame", {
-             gameNameWithVariation: Ek.gameNameWithVariation,
-             lobbyName: Ek.lobbyName
-           }), (0, Zk.db)(), (0, fk.f)(), rk.b.value({
-             gameNameWithVariation: Ek.gameNameWithVariation,
-             lobbyName: Ek.lobbyName
-           }))
-         }
-       }(kk);
-       return function() {
+           TE(!1)
+         } else ! function(EE) {
+           PE.NotificationProvider.showCustomPopup({
+             body: mE => (0, HE.jsx)(hE, {
+               item: EE,
+               close: mE
+             })
+           })
+         }(EE)
+       }, fE = EE => {
+         sE(EE)
+       }, KE = null === AE ? [] : (0, QE.d)(AE.items), gE = function() {
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L617-L665` → after: `L390-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L390-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L390-L466) · [Before (L617-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L617-L665)

```diff
-         const [Yk, , Qk, , wk, Tk] = jk, ck = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new uk.c(wk, (kk => {
-             Kk.l.EA("waitingForServer", kk)
-           }))
-         };
-         return RR((kk => Rk({
-           retrying: kk,
-           state: ck
-         }, ...jk)), {
-           direct: !(0, dk.B)(Qk),
-           quickPlay: (0, dk.B)(Yk),
-           updateRejoin: Tk,
-           review: (0, tk.n)(),
-           matchmadeAgain: () => ck.matchmadeAgain
- ... (33 more removed lines; see GitHub link above)
+         return KE.filter((EE => mE.includes(EE.items[0].kind)))
+       }, WE = null === AE && (!oE || eE), xE = null !== zE && void 0 !== zE ? zE : iE;
+       return (0, HE.jsxs)("div", {
+         className: "MetaInventoryPage",
+         children: [(0, HE.jsx)("div", {
+           className: "MetaInventoryPageBackground",
+           children: (0, HE.jsx)("div", {
+             className: "MetaInventoryPageBackgroundTexture",
+             style: {
+               backgroundImage: `url(${pE})`
+             }
+           })
+         }), (0, HE.jsx)("div", {
+           className: "MetaInventoryPageHeader",
+           children: (0, HE.jsx)(IE.d, {
+             onClick: yE,
+ ... (61 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L668-L685` → after: `L469-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L469-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L469-L477) · [Before (L668-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L668-L685)

```diff
-   9554: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Uk,
-       g: () => Ek
-     });
-     var rk = jk(9565),
-       Yk = jk(39),
-       Qk = jk(835),
-       wk = jk(1556),
-       Tk = jk(2503),
-       ck = jk(9562),
-       yk = jk(2445);
-     const Uk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
-       Ak = "gameServerRoute";
-     async function Ck(kk) {
-       if (!kk.ok) {
- ... (2 more removed lines; see GitHub link above)
+   9931: (EE, mE, XE) => {
+     function uE(EE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return `voucher:${EE.pack}`;
+         case "xpBoost":
+           return `boost:${EE.multiplier}:${EE.minutes}`;
+         case "gameGold":
+           return `gold:${EE.currency}:${EE.amount}`
```

#### 25. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L690-L757` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L480-L483) · [Before (L690-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L690-L757)

```diff
-     const Ek = new class {
-       constructor(kk) {
-         this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null
-       }
-       hostFor(kk) {
-         return (0, rk.r)(kk) && this.holdsAlias() ? (0, rk.g)(kk) : kk
-       }
-       async afterJoinFailed(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const Yk = new URL(kk).hostname;
-         return (0, rk.n)(Yk) ? await this.afterAliasJoinFailed(Yk, Rk, jk) : void 0 !== Rk.gameServerUnreachable && this.checksJoinsTo(Yk) && this.settle(await this.check(Yk)) ? "reroute" : null
-       }
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
-       }
- ... (52 more removed lines; see GitHub link above)
+ 
+     function OE(EE) {
+       const mE = new Map;
+       for (const OE of EE) {
```

#### 26. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L759-L824` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L485-L486) · [Before (L759-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L759-L824)

```diff
-         let {
-           gameServerUnreachable: Yk,
-           joinFailure: Qk
-         } = Rk;
-         return void 0 === Qk ? null : "refused" === Qk.at ? (this.deps.lA("game_server_route", "cf_join_refused", Qk.code), null) : (this.deps.lA("game_server_route", `cf_join_failed:${Qk.at}`, Qk.code), null !== jk && this.deps.lA("game_server_route", "cf_failed_since_route", jk … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
-       }
-       checksJoinsTo(kk) {
-         return (0, rk.r)(kk) && "direct" !== this.heldRoute()
-       }
-       settle(kk) {
-         let {
-           outcome: Rk,
-           cfMs: jk
- ... (50 more removed lines; see GitHub link above)
+         const EE = uE(OE);
+         mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
```

#### 27. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L826-L844` → after: `L488-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L488-L495) · [Before (L826-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L826-L844)

```diff
-       store(kk) {
-         this.deps.storage.setItem(Ak, kk)
-       }
-     }({
-       storage: Yk.k,
-       probe: async function(kk, Rk) {
-         const jk = performance.now(),
-           rk = await (0, wk.p)(kk, {
-             cache: "no-store"
-           }, Rk, (async kk => {
-             const Rk = Math.round(performance.now() - jk);
-             return {
-               answer: await Ck(kk),
-               ms: Rk
-             }
-           }));
- ... (3 more removed lines; see GitHub link above)
+       return [...mE.entries()].map((EE => {
+         let [mE, XE] = EE;
+         return {
+           key: mE,
+           items: [...XE].sort(((EE, mE) => {
+             var XE, uE;
+             return (null !== (XE = EE.expiresAt) && void 0 !== XE ? XE : 1 / 0) - (null !== (uE = mE.expiresAt) && void 0 !== uE ? uE : 1 / 0) || EE.createdAt - mE.createdAt
+           }))
```

#### 28. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L846-L855` → after: `L497-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L497-L500) · [Before (L846-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L846-L855)

```diff
-       },
-       lA: yk.I,
-       enabled: !(0, Qk.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: kk => new Promise((Rk => {
-         setTimeout(Rk, kk)
-       })),
-       sleep: Tk.e,
-       seatLegs: ck.g
+       }))
+     }
+     XE.d(mE, {
+       d: () => OE
```

#### 29. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L858` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L503) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L858)

```diff
-   41976: (kk, Rk, jk) => {
+   9916: (EE, mE, XE) => {
```

#### 30. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L860-L863` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L505) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L860-L863)

```diff
-       d: () => Ck,
-       h: () => Uk,
-       i: () => Ek,
-       k: () => Ak
+       d: () => UE
```

#### 31. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L865-L875` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L507-L510) · [Before (L865-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L865-L875)

```diff
-     var rk = jk(472),
-       Yk = jk(1158),
-       Qk = jk(1247),
-       wk = jk(39);
-     const Tk = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       ck = "playSessionGameNameWithVariation",
-       yk = "wasMatchmakePlayer";
+     var uE = XE(86),
+       OE = XE(2059),
+       pE = XE(2630),
+       lE = XE(1394);
```

#### 32. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L878-L911` → after: `L513-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L513-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L513-L520) · [Before (L878-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L878-L911)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
-       (0, Qk.f)(kk, Tk)
-     }
- 
-     function Ak() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).setItem(yk, !0)
-     }
- 
-     function Ck() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
-       return (0, Qk.b)(kk, Tk)
-     }
- 
-     function Ek(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.m;
-       const jk = (0, Qk.b)(Rk, Tk),
- ... (18 more removed lines; see GitHub link above)
+       const EE = (0, OE.w)();
+       (0, uE.useEffect)((() => {
+         pE.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), lE.f.close({
+           gameState: "landingPage"
+         })
+       }), [EE.key])
```

#### 33. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L914` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L523) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L914)

```diff
-   41971: (kk, Rk, jk) => {
+   9908: (EE, mE, XE) => {
```

#### 34. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L916-L917` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L525) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L916-L917)

```diff
-       b: () => nk,
-       f: () => Kk
+       b: () => DE
```

#### 35. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L919-L939` → after: `L527-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L527-L531) · [Before (L919-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L919-L939)

```diff
-     var rk = jk(782),
-       Yk = jk(163),
-       Qk = jk(1047),
-       wk = jk(778),
-       Tk = jk(3969),
-       ck = jk(472),
-       yk = jk(784),
-       Uk = jk(2471),
-       Ak = jk(1675),
-       Ck = jk(6970),
-       Ek = jk(117),
-       Gk = jk(835),
-       Lk = jk(2375),
-       Dk = jk(796),
-       bk = jk(41976),
-       Bk = jk(39),
- ... (5 more removed lines; see GitHub link above)
+     var uE = XE(780),
+       OE = XE(2050),
+       pE = XE(7050),
+       lE = XE(9916),
+       UE = XE(1441);
```

#### 36. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L942-L948` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L534-L535) · [Before (L942-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L942-L948)

```diff
-       var kk, Rk;
-       return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (Rk = navigator.language) && void 0 !== Rk ? Rk : "none"], "en-Gb"]
-     }
- 
-     function Kk(kk, Rk, jk, Kk, ak) {
-       const pk = (0, rk.j)(Rk) ? (0, rk.t)(Rk) : null,
-         zk = kk.isLoggedIn() && void 0 !== (0, Yk.b)(Qk.o, Gk.siteUsed) ? (0, lk.h)() : null,
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+       const mE = (0, OE.useNavigatePreserveSearch)(),
```

#### 37. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L950-L1038` → after: `L537-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L537-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L537-L546) · [Before (L950-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L950-L1038)

```diff
-           review: Fk
-         } = (0, qk.e)(),
-         Hk = {
-           cookies: (0, Lk.getAllCookiesForGameNameWithVariation)(Rk),
-           isMobile: (0, Ek.isMobile)(),
-           isUsingCustomGameTexturePack: null !== pk && ak(pk),
-           generalCookies: {
-             joinDiscord: !!Bk.k.getItem("DiscordPressed"),
-             newGo: Ck.d,
-             ...(0, dk.d)(kk.getMetricsCookies()),
-             trafficCode: Kk,
-             compliance: Ek.compliance
-           },
-           browserInfo: {
-             ua: window.navigator.userAgent,
-             name: (0, Ek.getBrowserName)(),
- ... (73 more removed lines; see GitHub link above)
+           userContext: XE
+         } = (0, UE.d)();
+       (0, lE.d)();
+       const DE = () => {
+         const pE = (0, OE.getPreviousLocation)();
+         null !== EE ? mE(pE === EE ? -1 : EE) : null === pE || pE.startsWith("/play") ? mE((0, uE.i)({
+           name: XE.getPlayerName()
+         })) : mE(-1)
+       };
+       return (0, pE.d)(DE), DE
```

#### 38. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L1050-L1060` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/171.js#L549) · [Before (L1050-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/171.js#L1050-L1060)

```diff
-   41995: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Yk
-     });
-     var rk = jk(147);
- 
-     function Yk(kk) {
-       var Rk, jk;
-       return null !== (Rk = null === (jk = (0, rk.m)(kk)) || void 0 === jk ? void 0 : jk.defaultListedVariation) && void 0 !== Rk ? Rk : kk
-     }
-   }
+   9902: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   9562: (kk, Rk, jk) => {
+   9924: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L6-L8)

```diff
-       c: () => wk,
-       e: () => Yk,
-       g: () => Qk
+       b: () => UE,
+       e: () => DE
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L13` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L9-L25) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L10-L13)

```diff
-     var rk = jk(1163);
-     class Yk extends Error {
-       constructor(kk) {
-         super("The game server didn't answer in time"), this.leg = kk, this.name = "SeatRequestTimedOut"
+     var uE = XE(4976),
+       OE = XE(4016),
+       pE = XE(5193),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       let {
+         item: mE
+       } = EE;
+       if ("giftVoucher" === mE.kind) {
+         const EE = (0, uE.c)(mE.pack);
+         return null === EE ? null : (0, lE.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: EE,
+           alt: "",
+           draggable: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L16-L36` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L45-L50) · [Before (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L16-L36)

```diff
-     const Qk = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const kk of this.waiting) kk()
-       }
-       remove() {
-         this.count--
- ... (5 more removed lines; see GitHub link above)
+ 
+     function DE(EE, mE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, OE.e)(EE.pack), detail: mE("metaInventory:voucherDetail")
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L38-L57` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L52-L65) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L38-L57)

```diff
-           this.waiting.add(jk), kk.addEventListener("abort", jk, {
-             once: !0
-           })
-         }))
-       }
-     };
-     class wk {
-       constructor(kk) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new rk.d(45e3, kk), this.slow = new rk.d(8e3, (() => {
-           this.countedSlow = !0, Qk.add()
-         }))
-       }
-       restart() {
-         Qk.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
- ... (4 more removed lines; see GitHub link above)
+         case "xpBoost":
+           return {
+             title: mE("metaInventory:xpBoostTitle", {
+               multiplier: EE.multiplier
+             }), detail: mE("metaInventory:xpBoostDetail", {
+               minutes: EE.minutes
+             })
+           };
+         case "gameGold":
+           return {
+             title: mE(`metaInventory:goldTitle_${EE.currency}`, {
+               amount: EE.amount
+             }), detail: mE(`metaInventory:goldArrives_${EE.currency}`)
+           }
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L59-L60` → after: `L67-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L67-L77) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), Qk.answer()
+     }
+   },
+   9931: (EE, mE, XE) => {
+     function uE(EE) {
+       switch (EE.kind) {
+         case "giftVoucher":
+           return `voucher:${EE.pack}`;
+         case "xpBoost":
+           return `boost:${EE.multiplier}:${EE.minutes}`;
+         case "gameGold":
+           return `gold:${EE.currency}:${EE.amount}`
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L62-L63` → after: `L79-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L79-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L79-L86) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Qk.remove())
+     }
+ 
+     function OE(EE) {
+       const mE = new Map;
+       for (const OE of EE) {
+         var XE;
+         const EE = uE(OE);
+         mE.set(EE, [...null !== (XE = mE.get(EE)) && void 0 !== XE ? XE : [], OE])
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L67` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L103) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L67)

```diff
-   41349: (kk, Rk, jk) => {
+   38364: (EE, mE, XE) => {
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L69-L71` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L105) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L69-L71)

```diff
-       b: () => rk,
-       d: () => Yk,
-       f: () => Qk
+       d: () => LE
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L73-L74` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/172.js#L107-L116) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/172.js#L73-L74)

```diff
-     const rk = 1024,
-       Yk = 1024 * rk;
+     var uE = XE(86),
+       OE = XE(1595),
+       pE = XE(1530),
+       lE = XE(129),
+       UE = XE(38366),
+       DE = XE(1441),
+       qE = XE(1991),
+       CE = XE(2306),
+       IE = XE(1897),
+       cE = XE(1412);
```
