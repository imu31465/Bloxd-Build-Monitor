# Changed — Bundle Modifications Report (Part 067 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `67 / 144` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L261-L534` → after: `L41-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L41-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L41-L65) · [Before (L261-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L261-L534)

```diff
-     const Us = {
-       gift: {
-         Icon: Hs,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(ss) {
-           let {
-             className: ds
-           } = ss;
-           return (0, bs.jsxs)("svg", {
-             className: ds,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, bs.jsx)("rect", {
-               x: "3",
- ... (258 more removed lines; see GitHub link above)
+     class oF {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
+       }
+       putRecording(FF) {
+         this.write(["recordings"], (cF => {
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L536-L537` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L67) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L536-L537)

```diff
-         },
-         fill: "Ice"
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L539-L569` → after: `L69-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L69-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L69-L156) · [Before (L539-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L539-L569)

```diff
-     };
- 
-     function Ts(ss) {
-       let {
-         icon: ds,
-         className: xs
-       } = ss;
-       if (!ds || !(ds in Us)) return null;
-       const {
-         Icon: fs,
-         fill: Bs
-       } = Us[ds];
-       return (0, bs.jsx)("div", {
-         className: `FortsBadge Fill-${Bs}${xs?` ${xs}`:""}`,
-         children: (0, bs.jsx)(fs, {})
-       })
- ... (15 more removed lines; see GitHub link above)
+       appendVideo(FF, cF) {
+         this.write(["videoHeaders", "videoChunks"], (IF => {
+           IF.objectStore("videoHeaders").put(FF);
+           const KF = IF.objectStore("videoChunks");
+           for (const FF of cF) KF.put(FF)
+         }))
+       }
+       putVideoProgress(FF, cF) {
+         this.write(["videoProgress", "videoChunks"], (IF => {
+           if (IF.objectStore("videoProgress").put(FF), cF > 0) {
+             const {
+               recordingId: KF,
+               segmentId: sF
+             } = FF;
+             IF.objectStore("videoChunks").delete(IDBKeyRange.bound([KF, sF, 0], [KF, sF, cF], !1, !0))
+           }
+ ... (72 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L571-L578` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L158) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L571-L578)

```diff
-             xs(Bs)
-           };
-         fs();
-         const Bs = new ResizeObserver(fs);
-         Bs.observe(ss);
-         for (const ss of ds) Bs.observe(ss);
-         return window.addEventListener("resize", fs), () => {
-           Bs.disconnect(), window.removeEventListener("resize", fs)
+           }))
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L580-L594` → after: `L160-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L160-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L160-L210) · [Before (L580-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L580-L594)

```diff
-       }), [ss]), ds
-     }
-     const Cs = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       As = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
+       }
+       async deleteRecording(FF) {
+         const cF = (await this.open()).transaction([...sF], "readwrite");
+         cF.objectStore("recordings").delete(FF);
+         for (const IF of sF.slice(1)) cF.objectStore(IF).delete(iF(FF));
+         await uF(cF)
+       }
+       async forgetSent(FF, cF) {
+         const IF = (await this.open()).transaction([...sF], "readwrite"),
+           {
+             recordingId: KF
+           } = FF;
+         IF.objectStore("recordings").put(FF);
+         for (const sF of cF.videoSegmentIds) IF.objectStore("videoHeaders").delete([KF, sF]), IF.objectStore("videoChunks").delete(bF(KF, sF)), IF.objectStore("videoSequences").delete([KF, sF]), IF.objectStore("videoProgress").delete([KF, sF]);
+         for (const sF of cF.telemetrySequences) IF.objectStore("telemetry").delete([KF, sF]);
+         for (const sF of cF.domSequences) IF.objectStore("dom").delete([KF, sF]);
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L596-L614` → after: `L212-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L212-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L212-L245) · [Before (L596-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L596-L614)

```diff
-       };
- 
-     function zs(ss) {
-       let {
-         toast: ds,
-         team: xs
-       } = ss;
-       const {
-         t: fs
-       } = (0, Ns.I)(), Bs = function(ss) {
-         const [, ds] = (0, Ys.useState)(0);
-         return (0, Ys.useEffect)((() => {
-           const xs = ss ? ss.until - performance.now() : 0;
-           if (xs <= 0) return;
-           const fs = window.setTimeout((() => {
-             ds((ss => ss + 1))
- ... (3 more removed lines; see GitHub link above)
+       }
+       open() {
+         return this.opening ??= new Promise(((FF, cF) => {
+           const IF = indexedDB.open(KF.p, 4);
+           IF.onupgradeneeded = FF => {
+             const cF = IF.result;
+             FF.oldVersion < 1 && (cF.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), cF.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), cF.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), cF.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), cF.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L616-L653` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L247-L248) · [Before (L616-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L616-L653)

```diff
-         }), [ss]), null !== ss && ss.until > performance.now()
-       }(ds), [Gs, Xs] = (0, Ys.useState)(null), rs = Zs(Gs), qs = Boolean(Bs && ds);
-       return ws("FortsStateIntro", qs), qs && ds ? (0, bs.jsxs)("div", {
-         ref: Xs,
-         className: Es()("FortsIntro", `Team-${xs}`),
-         style: null === rs ? void 0 : {
-           top: rs
-         },
-         children: [ds.wire[1] && (0, bs.jsx)("div", {
-           className: "FortsIntroMap",
-           children: ds.wire[1]
-         }), (0, bs.jsx)("div", {
-           className: "FortsIntroLead",
-           children: fs("snowballFortsHud:youreOn")
-         }), (0, bs.jsxs)("div", {
-           className: "FortsIntroTeam",
- ... (22 more removed lines; see GitHub link above)
+         })), this.opening
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L656-L668` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L260-L262) · [Before (L656-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L656-L668)

```diff
-     function as(ss) {
-       let {
-         icon: ds,
-         text: xs
-       } = ss;
-       return (0, bs.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, bs.jsx)(Ts, {
-           icon: ds,
-           className: "FortsStepBadge"
-         }), (0, bs.jsx)("span", {
-           children: xs
-         })]
+     function AF(FF, cF) {
+       return new Blob([sF.encode(`${JSON.stringify(FF)}\n`), cF], {
+         type: "text/plain"
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L671-L783` → after: `L265-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L265-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L265-L307) · [Before (L671-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L671-L783)

```diff
-     const ls = (0, Ys.memo)((function(ss) {
-       let {
-         store: ds
-       } = ss;
-       const {
-         t: xs
-       } = (0, Ns.I)(), fs = (0, Ks.f)(us, ds.roundEnd), Bs = Math.max(0, Math.ceil((0, Ls.d)(fs.nextAt))), Gs = "roundEnd" === fs.wire[0];
-       if (ws("FortsStateRoundOver", Gs), !Gs) return null;
-       const [, Ys, Xs, rs, qs, Vs, , Fs] = fs.wire;
-       return (0, bs.jsxs)("div", {
-         className: Es()("FortsRoundEnd", `Result-${Ys}`, Xs && `Winner-${Xs}`),
-         children: [(0, bs.jsx)("div", {
-           className: "FortsRibbonWrap",
-           children: (0, bs.jsx)("div", {
-             className: "FortsRibbon",
-             children: (0, bs.jsx)("span", {
- ... (97 more removed lines; see GitHub link above)
+     class uF {
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = FF, this.relay = cF, this.nowMs = IF, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(FF, cF, IF, sF, uF) {
+         if (this.goesDirect(cF, IF)) return null;
+         const iF = AF({
+             token: this.token,
+             contentType: IF,
+             target: FF
+           }, cF),
+           bF = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L799-L839` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L311) · [Before (L799-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L799-L839)

```diff
-       let {
-         store: ds
-       } = ss;
-       const {
-         t: xs
-       } = (0, Ns.I)(), fs = (0, Ks.f)(es, ds.item), Bs = (0, Ls.d)(fs.endsAt);
-       if (!fs.item || Bs <= 0) return null;
-       const Ys = Gs[fs.item];
-       return (0, bs.jsxs)("div", {
-         className: Es()("FortsItemChip", `Item-${fs.item}`),
-         children: [(0, bs.jsx)(Ts, {
-           icon: fs.item,
-           className: "FortsItemBadge"
-         }), (0, bs.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, bs.jsxs)("div", {
- ... (25 more removed lines; see GitHub link above)
+       return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new uF(FF.token, FF.relay)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L841-L868` → after: `L313-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L313-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L313-L332) · [Before (L841-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L841-L868)

```diff
-     const ks = (0, Ys.forwardRef)((function(ss, ds) {
-         let {
-           item: xs
-         } = ss;
-         const {
-           t: fs
-         } = (0, Ns.I)(), {
-           Icon: Bs,
-           fill: Gs
-         } = Us[xs && xs in Us ? xs : "crate"];
-         return (0, bs.jsxs)("div", {
-           ref: ds,
-           className: "FortsMarker Kind-crate",
-           children: [(0, bs.jsx)("div", {
-             className: `FortsCrateBadge Fill-${Gs}`,
-             children: (0, bs.jsx)(Bs, {
- ... (12 more removed lines; see GitHub link above)
+     class bF {
+       constructor() {
+         this.relays = new Map
+       }
+       for (FF) {
+         let cF = this.relays.get(FF.recordingId);
+         return void 0 === cF && (cF = iF(FF.partJoiner), this.relays.set(FF.recordingId, cF)), cF
+       }
+     }
+   },
+   42952: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => YF,
+       f: () => QF,
+       j: () => bF
+     });
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L871-L916` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L335) · [Before (L871-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L871-L916)

```diff
-       let {
-         store: ds,
-         reticle: xs,
-         markers: fs
-       } = ss;
-       const Bs = (0, Ks.f)(Fs, ds.round),
-         Gs = (0, Ks.f)(is, ds.self),
-         Ys = (0, Ks.f)(Os, ds.toasts),
-         Xs = (0, Ks.f)(ps, ds.markers),
-         rs = (0, Ks.f)(gs, ds.frozenBy),
-         Es = "roundEnd" === (0, Ks.f)(us, ds.roundEnd).wire[0],
-         Ns = "round" === Bs.wire[0] ? Bs.wire[1] : null;
-       return (0, bs.jsxs)(bs.Fragment, {
-         children: [(0, bs.jsx)(dj, {
-           wire: Xs,
-           markers: fs
- ... (30 more removed lines; see GitHub link above)
+       return 6e4 + Math.ceil(FF / 16384 * 1e3)
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L982-L1006` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L338-L347) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L982-L1006)

```diff
-     function hs(ss) {
-       let {
-         round: ds
-       } = ss;
-       const {
-         t: xs
-       } = (0, Ns.I)(), fs = Math.max(0, Math.ceil((0, Ls.d)(ds.endsAt)));
-       if ("round" !== ds.wire[0]) return null;
-       const Bs = ds.wire[5],
-         Gs = "starting" === Bs ? Math.ceil(ds.wire[4] / 1e3) : fs;
-       return (0, bs.jsxs)("div", {
-         className: Es()("FortsClock", {
-           Urgent: "starting" !== Bs && fs <= 10
-         }),
-         children: ["blizzard" === Bs && (0, bs.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function bF(FF, cF, IF) {
+       const sF = new FormData;
+       let AF = cF.byteLength + uF;
+       for (const [uF, iF] of Object.entries(FF.fields)) sF.append(uF, iF), AF += (0, KF.h)(uF) + (0, KF.h)(iF);
+       return sF.append("file", new Blob([cF], {
+         type: IF
+       })), {
+         form: sF,
+         byteLength: AF
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1042-L1069` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L350-L351) · [Before (L1042-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1042-L1069)

```diff
-     function sj(ss) {
-       let {
-         self: ds
-       } = ss;
-       const {
-         frost: xs,
-         frostMax: fs,
-         frozenEndsAt: Bs
-       } = ds;
-       return xs <= 0 || 0 !== Bs ? null : (0, bs.jsxs)(bs.Fragment, {
-         children: [(0, bs.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: xs / fs
-           }
-         }), (0, bs.jsx)("div", {
- ... (12 more removed lines; see GitHub link above)
+     function oF(FF, cF, IF) {
+       return new AF.d(`Segment ${FF} failed with ${cF}${null===IF?"":` (${IF})`}`, cF, IF)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1073-L1125` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L355) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1073-L1125)

```diff
-       let {
-         self: ds,
-         frozenByName: xs,
-         markers: fs
-       } = ss;
-       const {
-         t: Bs
-       } = (0, Ns.I)(), Gs = (0, Ls.d)(ds.frozenEndsAt), Ys = 0 !== ds.frozenEndsAt && Gs > 0, Xs = (0, Ls.d)(ds.protectedEndsAt) > 0 && 0 !== ds.protectedEndsAt;
-       return ws("FortsStateFrozen", Ys), Ys ? (0, bs.jsxs)("div", {
-         className: Es()("FortsFrozen", {
-           Thawing: ds.thawing
-         }),
-         children: [(0, bs.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, bs.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       if (FF < 200 || FF > 299) throw oF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1227-L1272` → after: `L358-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L358-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L358-L370) · [Before (L1227-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1227-L1272)

```diff
-     function fj(ss) {
-       let {
-         toast: ds,
-         className: xs
-       } = ss;
-       const fs = function(ss) {
-         const [, ds] = (0, Ys.useState)(0);
-         (0, Ys.useEffect)((() => {
-           if (!ss) return;
-           const xs = [ss.until, ss.until + xj].map((ss => window.setTimeout((() => {
-             ds((ss => ss + 1))
-           }), Math.max(0, ss - performance.now()))));
-           return () => {
-             for (const ss of xs) window.clearTimeout(ss)
-           }
-         }), [ss]);
- ... (30 more removed lines; see GitHub link above)
+     function GF(FF, cF) {
+       if ((FF < 200 || FF > 299) && (!cF || 412 !== FF)) throw oF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function kF(FF) {
+       var cF, IF;
+       if (FF.ok) return null;
+       let KF;
+       try {
+         KF = await FF.text()
+       } catch (sF) {
+         return console.warn("Session replay couldn't read storage's error answer", sF), null
+       }
+       return null !== (cF = null === (IF = /<Code>([^<]+)<\/Code>/.exec(KF)) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : null
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1283-L1388` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L373) · [Before (L1283-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1283-L1388)

```diff
-       constructor(ss, ds, xs) {
-         this.api = ss, this.localPlayerId = ds, this.store = xs, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = Xj(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = ss => {
-           this.bar = ss ? {
-             root: ss,
-             fill: ss.querySelector(".FortsThawBarFill"),
-             seconds: ss.querySelector(".FortsThawBarSeconds")
-           } : null, this.barShownPct = -1
-         }, this.bindRoot = ss => {
-           this.root = ss, this.shownSelfFrozen = !1
-         }, this.bindArrow = ss => {
-           this.arrow = ss, this.shownArrowDeg = NaN
-         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Qp = () => {
-           this.viewport = {
- ... (90 more removed lines; see GitHub link above)
+       constructor(FF) {
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1390-L1393` → after: `L375-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L375-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L375-L379) · [Before (L1390-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1390-L1393)

```diff
-         (Gs && (rs = fs + (Ys - this.store.markersAt) / Bs * 100), xs && (rs = Math.max(rs, (Ys - Xs.enteredAt) / Bs * 100)), rs = xs || Gs ? Math.min(100, Math.max(rs, Xs.shownPct)) : 0, xs !== Xs.inRange && (Xs.inRange = xs, ds.marker.classList.toggle("InRange", xs)), Math.roun … [truncated]
-         Xs.shownPct = rs;
-         const qs = rj(rs);
-         return ds.seconds && qs !== Xs.seconds && (Xs.seconds = qs, ds.seconds.textContent = qs), rs
+         let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = IF.deadline, this.relay = null !== (cF = IF.relay) && void 0 !== cF ? cF : null
+       }
+       requestPutUrl(FF) {
+         return this.presign(FF)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1395-L1397` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L381-L382) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1395-L1397)

```diff
-       showFlags(ss, ds, xs, fs) {
-         const Bs = (xs ? 1 : 0) | (fs ? 2 : 0);
-         this.shownFlags.get(ss) === Bs && this.shownMarkerEls.get(ss) === ds || (this.shownFlags.set(ss, Bs), this.shownMarkerEls.set(ss, ds), ds.classList.toggle("AtEdge", xs), ds.classList.toggle("NearCentre", fs))
+       requestPostTargets(FF) {
+         return this.presign(FF)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1399` → after: `L384-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L384-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L384-L423) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1399)

```diff
-       spreadOnScreen(ss) {
+       async presign(FF) {
+         const cF = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(FF),
+           signal: this.signal(6e4)
+         });
+         if (!cF.ok) throw new AF.d(`Segment presign failed with ${cF.status}`, cF.status);
+         return await cF.json()
+       }
+       async put(FF, cF, IF, sF) {
+         const AF = await this.sendThroughRelay({
+           method: "PUT",
+           url: FF,
+ ... (24 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1401-L1408` → after: `L425-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L425-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L425-L446) · [Before (L1401-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1401-L1408)

```diff
-           width: ds,
-           height: xs
-         } = this.viewport;
-         for (let fs = 0; fs < 4; fs++) {
-           const fs = this.screenPlaced.find((fs => Math.hypot((fs.x - ss.x) / 100 * ds, (fs.y - ss.y) / 100 * xs) < 52));
-           if (!fs) break;
-           const Bs = ss.x >= fs.x ? 1 : -1;
-           ss.x = Math.max(2, Math.min(98, fs.x + Bs * (60 / ds) * 100))
+           form: AF,
+           byteLength: uF
+         } = bF(FF, cF, IF), oF = {
+           method: "POST",
+           body: AF,
+           signal: this.signal(iF(uF))
+         }, GF = uF <= KF.e ? await KF.g.fetch(FF.url, oF, uF, IF) : await fetch(FF.url, oF);
+         rF(GF.status, await kF(GF))
+       }
+       async sendThroughRelay(FF, cF, IF) {
+         return null === this.relay ? null : await this.relay.send(FF, cF, IF, this.signal(iF(cF.byteLength)), this.deadline)
+       }
+       signal(FF) {
+         const cF = (0, sF.A)(FF);
+         return void 0 === this.deadline ? cF : (0, sF.r)([this.deadline, cF])
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1415-L1422` → after: `L449-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L449-L457) · [Before (L1415-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1415-L1422)

```diff
-       spreadOnEdge(ss) {
-         const {
-           width: ds,
-           height: xs
-         } = this.viewport, fs = Math.abs(ss.x - 50) / 100 >= Math.abs(ss.y - 50) / 100 - .001 && (ss.x < 10 || ss.x > 90);
-         for (let Bs = 0; Bs < 6; Bs++) {
-           if (!this.edgePlaced.some((fs => Math.hypot((fs.x - ss.x) / 100 * ds, (fs.y - ss.y) / 100 * xs) < 48))) break;
-           fs ? ss.y = Math.min(90, ss.y + 48 / xs * 100) : ss.x = Math.min(90, ss.x + 48 / ds * 100)
+       async requestPostTargets(FF) {
+         return {
+           targets: Array.from({
+             length: FF.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1429-L1438` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L460-L461) · [Before (L1429-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1429-L1438)

```diff
-       showBar(ss) {
-         var ds;
-         if (!this.bar) return;
-         const xs = Math.round(ss);
-         if (xs === this.barShownPct) return;
-         const fs = xs >= 0;
-         if (fs !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", fs), this.barShownPct = xs, xs < 0) return;
-         null === (ds = this.bar.fill) || void 0 === ds || ds.style.setProperty("transform", `scaleX(${xs/100})`);
-         const Bs = rj(ss);
-         this.bar.seconds && Bs !== this.barSeconds && (this.barSeconds = Bs, this.bar.seconds.textContent = Bs)
+       put() {
+         return Promise.resolve()
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1440-L1441` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L463-L464) · [Before (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1440-L1441)

```diff
-       keepThawFor(ss) {
-         ss !== this.shownCount && (this.shownCount = ss, this.thaw.clear())
+       post() {
+         return Promise.resolve()
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1443-L1457` → after: `L466-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L466-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L466-L511) · [Before (L1443-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1443-L1457)

```diff
-       drawRing(ss, ds, xs, Bs, Gs, Ys) {
-         var Xs;
-         const rs = this.rings.get(ss);
-         if (!rs) return;
-         const Es = Ys <= fs;
-         rs.group.classList.contains("InRange") !== Es && rs.group.classList.toggle("InRange", Es);
-         let qs = "";
-         if (Ys <= 24) {
-           let ss = !1;
-           for (let Ys = 0; Ys <= 40; Ys++) {
-             const Xs = Ys / 40 * Math.PI * 2;
-             this.target[0] = xs + Math.cos(Xs) * fs, this.target[1] = Bs + .06, this.target[2] = Gs + Math.sin(Xs) * fs;
-             const rs = ds.projectWorldPosToViewport(this.target);
-             rs ? (qs += `${ss?"L":"M"}${rs.x.toFixed(2)} ${rs.y.toFixed(2)}`, ss = !0) : ss = !1
-           }
+     }
+   },
+   42903: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(38730),
+       sF = IF.n(KF);
+ 
+     function AF() {
+       return sF()('(()=>{var FF={10:(FF,cF,IF)=>{function KF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sF(FF){return FF instanceof Uint8Array&&(!KF()||!Buffer.isBuffer(FF))}function AF(FF){return FF  … [truncated]
+     }
+     class uF {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+ ... (30 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1459-L1460` → after: `L513-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L513-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L513-L527) · [Before (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1459-L1460)

```diff
-         if ((null === (Xs = rs.paths[0]) || void 0 === Xs ? void 0 : Xs.getAttribute("d")) !== qs)
-           for (const fs of rs.paths) fs.setAttribute("d", qs)
+         return this.worker.onmessage = FF => {
+           const {
+             id: cF,
+             bytes: IF,
+             inflatedBytes: KF
+           } = FF.data, sF = this.waiting.get(cF);
+           this.waiting.delete(cF), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sF || void 0 === sF || sF.resolve({
+             bytes: IF,
+             inflatedBytes: KF
+           })
+         }, this.worker.onerror = FF => {
+           this.broke(FF.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1462-L1467` → after: `L529-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L529-L534) · [Before (L1462-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1462-L1467)

```diff
-       turnArrow(ss) {
-         const [ds, xs, fs] = this.store.frozenBy;
-         if (!this.arrow || !ds || !this.api.checkValid(this.localPlayerId)) return;
-         const Bs = this.api.JR(this.localPlayerId),
-           Gs = Math.round(180 * (Math.atan2(xs - Bs[0], fs - Bs[2]) - ss) / Math.PI);
-         Gs !== this.shownArrowDeg && (this.shownArrowDeg = Gs, this.arrow.style.transform = `rotate(${Gs}deg)`)
+       startWatchdog() {
+         const FF = performance.now();
+         return setTimeout((() => {
+           if (!this.rearmed && performance.now() - FF > this.quietMs + 2e3) return this.rearmed = !0, void(this.watchdog = this.startWatchdog());
+           this.watchdog = null, this.broke(`no reply in ${this.quietMs} ms`)
+         }), this.quietMs)
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1469-L1516` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L536-L537) · [Before (L1469-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1469-L1516)

```diff
-     }
-     const Xj = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       rj = ss => `${Math.max(0,(100-ss)/100*1.5).toFixed(1)}s`,
-       Ej = "FortsHudActive";
-     class qj {
-       constructor(ss, ds, xs) {
-         this.api = ss, this.localPlayerId = ds, this.store = xs, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = ss => {
-           this.element = ss, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = ss => {
-           this.frostElement = ss
-         }, document.body.classList.add(Ej)
-       }
-       frame() {
-         const ss = this.element;
-         if (!ss) return;
-         const ds = performance.now(),
- ... (32 more removed lines; see GitHub link above)
+       stopWatchdog() {
+         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1518-L1520` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L539-L540) · [Before (L1518-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1518-L1520)

```diff
-       dispose() {
-         for (const ss of this.timers.values()) window.clearTimeout(ss);
-         document.body.classList.remove(Ej), this.element = null
+       broke(FF) {
+         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${FF}`), this.fail(new Error(`page recording worker failed: ${FF}`))
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1522-L1526` → after: `L542-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L542-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L542-L549) · [Before (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1522-L1526)

```diff
-       flash(ss, ds) {
-         const xs = this.element;
-         xs && (xs.classList.remove(ss), xs.offsetWidth, xs.classList.add(ss), window.clearTimeout(this.timers.get(ss)), this.timers.set(ss, window.setTimeout((() => {
-           xs.classList.remove(ss)
-         }), ds)))
+       fail(FF) {
+         var cF;
+         this.failure ??= FF, this.stopWatchdog(), null === (cF = this.worker) || void 0 === cF || cF.terminate(), this.worker = null;
+         for (const {
+             reject: IF
+           }
+           of this.waiting.values()) IF(FF);
+         this.waiting.clear()
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1529-L1545` → after: `L552-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L552-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L552-L563) · [Before (L1529-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1529-L1545)

```diff
-     var Nj = xs(3409),
-       Kj = xs(117);
-     const wj = [22, 7, 22],
-       Lj = [6, 8],
-       Vj = .35,
-       Fj = 1 / .6,
-       ij = {
-         light: 30,
-         heavy: 120
-       },
-       Oj = {
-         light: 12,
-         heavy: 50
-       };
-     class pj {
-       constructor(ss) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   42880: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => sF
+     });
+     var KF = IF(42886);
+ 
+     function sF(FF) {
+       const cF = (new TextEncoder).encode(FF);
+       return {
+         bytes: (0, KF.c)(cF),
+         inflatedBytes: cF.byteLength
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1547-L1600` → after: `L565-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L565-L590) · [Before (L1547-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1547-L1600)

```diff
-       onAfterRender(ss, ds) {
-         var xs;
-         const fs = performance.now(),
-           Bs = 0 === this.lastMs ? 0 : Math.min(fs - this.lastMs, 250) / 1e3;
-         this.lastMs = fs;
-         const Gs = this.perS();
-         if (Gs <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
-         this.budget = Math.min(this.budget + Gs * Bs, Gs / 4);
-         const Ys = Math.floor(this.budget);
-         if (Ys < 1) return;
-         this.budget -= Ys, this.at[0] = ds[0], this.at[1] = ds[1] + 10, this.at[2] = ds[2];
-         const Xs = null !== (xs = this.system) && void 0 !== xs ? xs : this.create(ss);
-         Xs.moveTo(this.at, wj), Xs.emit(Ys)
-       }
-       dispose() {
-         var ss;
- ... (38 more removed lines; see GitHub link above)
+     }
+   },
+   42909: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => AF
+     });
+     const KF = 20;
+     let sF = Date.now() - performance.now();
+ 
+     function AF() {
+       const FF = performance.now(),
+         cF = Date.now();
+       return Math.abs(cF - (FF + sF)) > KF && (sF = cF - FF), FF + sF
+     }
+   },
+   42915: (FF, cF, IF) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1603-L1628` → after: `L593-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L593-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L593-L622) · [Before (L1603-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1603-L1628)

```diff
-     class uj {
-       constructor(ss) {
-         this.api = ss, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(ss, ds, xs) {
-         const fs = document.createElement("div");
-         fs.className = xs ? "FortsSplat Froze" : "FortsSplat", fs.hidden = !0;
-         for (let Bs = 0; Bs < 8; Bs++) {
-           const ss = document.createElement("i");
-           ss.style.rotate = 45 * Bs + "deg", fs.append(ss)
-         }
-         if (xs) {
-           const ss = document.createElement("b");
-           ss.textContent = "FROZEN!", fs.append(ss)
-         }
-         this.root.append(fs), this.splats.push({
- ... (10 more removed lines; see GitHub link above)
+   },
+   42927: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => sF,
+       g: () => uF,
+       h: () => AF
+     });
+     var KF = IF(1930);
+     const sF = 32768;
+ 
+     function AF(FF) {
+       return (new TextEncoder).encode(FF).byteLength
+     }
+     const uF = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+ ... (14 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1630-L1635` → after: `L624-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L624-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L624-L631) · [Before (L1630-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1630-L1635)

```diff
-           if (ds >= xs.until) return xs.element.remove(), !1;
-           const Bs = null !== (fs = this.api.getPositionView(xs.victimId)) && void 0 !== fs ? fs : xs.feet;
-           this.target[0] = Bs[0], this.target[1] = Bs[1] + 1.1, this.target[2] = Bs[2];
-           const Gs = ss.projectWorldPosToViewport(this.target);
-           return (0, Jj.g)(xs.element, !Gs), Gs && (0, Jj.c)(xs.element, Gs.x, Gs.y), !0
-         }))
+           if (AF(), null !== (iF = cF.signal) && void 0 !== iF && iF.aborted || (0, KF.b)()) throw bF;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", bF), await fetch(FF, cF)
+         }
+         return AF(), uF
+       }
+       isInFlight(FF) {
+         var cF;
+         return (null !== (cF = this.inFlightLabels.get(FF)) && void 0 !== cF ? cF : 0) > 0
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1637-L1638` → after: `L633-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L633-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L633-L649) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1637-L1638)

```diff
-       dispose() {
-         this.root.remove(), this.splats = []
+       sendBeacon(FF, cF) {
+         const IF = AF(cF);
+         return !(this.inFlightBytes + IF > 57344) && this.beaconSent(navigator.sendBeacon(FF, new Blob([cF], {
+           type: "text/plain"
+         })), IF)
+       }
+       sendUploadBeacon(FF, cF, IF) {
+         return !(this.inFlightBytes + IF > 40960) && this.beaconSent(navigator.sendBeacon(FF, cF), IF)
+       }
+       countLabel(FF, cF) {
+         var IF;
+         void 0 !== FF && this.inFlightLabels.set(FF, (null !== (IF = this.inFlightLabels.get(FF)) && void 0 !== IF ? IF : 0) + cF)
+       }
+       beaconSent(FF, cF) {
+         return FF && (this.inFlightBytes += cF, setTimeout((() => {
+           this.inFlightBytes -= cF
+ ... (1 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1641-L1662` → after: `L652-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L652-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L652-L702) · [Before (L1641-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1641-L1662)

```diff
-     const gj = function(ss, ds, xs, fs) {
-       let {
-         localPlayerId: Bs
-       } = fs;
-       const Gs = new Ss;
-       let rs = null,
-         Es = null,
-         qs = null;
-       const Ns = new pj(Gs);
-       let Ks = null,
-         ws = null;
-       return {
-         onCreate: ss => {
-           Ks = ss, rs = new qj(ss, Bs, Gs), Es = new Yj(ss, Bs, Gs), qs = new uj(ss), ws = (0, Xs.P)((0, Ys.createElement)(Ms, {
-             store: Gs,
-             reticle: rs,
- ... (6 more removed lines; see GitHub link above)
+   },
+   42932: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(42927),
+       sF = IF(1413);
+     const AF = 6e4;
+     async function uF(FF, cF) {
+       const IF = JSON.stringify(cF);
+       try {
+         const cF = await KF.g.fetch(FF, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+ ... (35 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1664-L1666` → after: `L704-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L704-L708) · [Before (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1664-L1666)

```diff
-         onAfterRender: (ss, ds) => {
-           var xs, fs, Gs;
-           null === (xs = rs) || void 0 === xs || xs.frame(), null === (fs = Es) || void 0 === fs || fs.frame(ds), null === (Gs = qs) || void 0 === Gs || Gs.frame(ds), Ks && Ns.onAfterRender(Ks, Ks.getPositionView(Bs))
+         creatorGrants: []
+       }), rF = (0, KF.h)(JSON.stringify(oF())), GF = [];
+       let kF = {
+           request: oF(),
+           items: []
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1668` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L710-L711) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1668)

```diff
-         onPlayerClick: ss => {
+         QF = rF;
+       const YF = (FF, cF) => {
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1670` → after: `L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L713) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1670)

```diff
-           ss === Bs && (null === (ds = rs) || void 0 === ds || ds.tapped())
+           return "domSegments" === cF ? null !== (IF = FF.manifest.domSegments) && void 0 !== IF ? IF : [] : "creatorGrants" === cF ? FF.creatorGrants : FF.manifest[cF]
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1672-L1704` → after: `L715-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L715-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/308.js#L715-L782) · [Before (L1672-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/308.js#L1672-L1704)

```diff
-         onReceivedMessageFromServer: (ss, ds) => {
-           switch (ss) {
-             case "fortsRound":
-               Gs.receiveRound(ds);
-               break;
-             case "fortsSelf":
-               Gs.receiveSelf(ds);
-               break;
-             case "fortsToast":
-               Gs.receiveToast(ds);
-               break;
-             case "fortsHit": {
-               var xs, fs;
-               const ss = ds;
-               null === (xs = rs) || void 0 === xs || xs.hit(ss), null === (fs = qs) || void 0 === fs || fs.add(ss[4], [ss[5], ss[6], ss[7]], ss[1]);
-               break
- ... (17 more removed lines; see GitHub link above)
+         zF = (FF, cF, IF) => IF + (FF.length > 0 ? 1 : "domSegments" === cF.list ? uF : 0);
+       for (const sF of cF) {
+         const FF = (0, KF.h)(JSON.stringify(sF.value));
+         let cF = YF(kF.request, sF.list);
+         kF.items.length > 0 && (QF + zF(cF, sF, FF) > IF || cF.length >= AF) && (GF.push(kF), kF = {
+           request: oF(),
+           items: []
+         }, QF = rF, cF = YF(kF.request, sF.list)), QF += zF(cF, sF, FF), "domSegments" === sF.list && (kF.request.manifest.domSegments = cF), cF.push(sF.value), kF.items.push(sF)
+       }
+       return GF.push(kF), GF
+     }
+ 
+     function bF(FF) {
+       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
+       return iF(FF, function(FF) {
+         var cF;
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   43261: (ss, ds, xs) => {
+   43001: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       b: () => Es
+       c: () => Vo,
+       g: () => wQ
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L9` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L9-L131) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L8-L9)

```diff
-     var fs = xs(6151);
-     const Bs = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     const KF = "0.9.4",
+       sF = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: KF
+       };
+     var AF = sF;
+     const uF = "$early_access_features",
+       iF = "$active_feature_flags",
+       bF = "$feature_flag_details",
+       oF = "$feature_flag_errors",
+       rF = "$feature_flag_evaluated_at",
+       GF = "$feature_flag_request_id",
+       kF = "$minimal_flag_called_events",
+       QF = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L11-L18` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L133-L134) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L11-L18)

```diff
-     function Gs(ss) {
-       return new Promise(((ds, xs) => {
-         ss.onsuccess = () => {
-           ds(ss.result)
-         }, ss.onerror = () => {
-           xs(ss.error)
-         }
-       }))
+     function kI(FF, cF) {
+       return -1 !== FF.indexOf(cF)
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L22-L29` → after: `L144-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L144-L159) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L22-L29)

```diff
-       return new Promise(((ds, xs) => {
-         ss.oncomplete = () => {
-           ds()
-         }, ss.onerror = () => {
-           xs(ss.error)
-         }, ss.onabort = () => {
-           var ds;
-           xs(null !== (ds = ss.error) && void 0 !== ds ? ds : new Error("IndexedDB transaction aborted"))
+       var cF;
+       const IF = [];
+       return null !== (cF = JSON.stringify(FF, (function(FF, cF) {
+         if ("bigint" == typeof cF) return cF.toString();
+         if ("function" != typeof cF && "symbol" != typeof cF) {
+           if (cF instanceof Error) return {
+             name: cF.name,
+             message: cF.message,
+             stack: cF.stack
+           };
+           if (cF && "object" == typeof cF) {
+             for (; IF.length > 0 && IF[IF.length - 1] !== this;) IF.pop();
+             if (IF.includes(cF)) return "[Circular]";
+             IF.push(cF)
+           }
+           return cF
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L31` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L161) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L31)

```diff
-       }))
+       }))) && void 0 !== cF ? cF : "null"
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L35` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L191) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L35)

```diff
-       return IDBKeyRange.bound([ss], [ss, []])
+       return null === FF || "object" != typeof FF
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L39` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L195) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L39)

```diff
-       return IDBKeyRange.bound([ss, ds], [ss, ds, []])
+       return {}.toString.call(FF) === `[object ${cF}]`
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L41-L58` → after: `L197-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L197-L207) · [Before (L41-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L41-L58)

```diff
-     class Es {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
-       putRecording(ss) {
-         this.write(["recordings"], (ds => {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function XI(FF) {
+       switch ({}.toString.call(FF)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return lI(FF, Error)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L60-L67` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L209-L219) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L60-L67)

```diff
-       putVideoSequence(ss, ds, xs) {
-         this.write(["recordings", "videoSequences"], (fs => {
-           fs.objectStore("recordings").put(ss), fs.objectStore("videoSequences").put({
-             recordingId: ss.recordingId,
-             segmentId: ds,
-             sequence: xs
-           })
-         }))
+     }
+ 
+     function yI(FF) {
+       return "u" > typeof Event && lI(FF, Event)
+     }
+ 
+     function lI(FF, cF) {
+       try {
+         return FF instanceof cF
+       } catch (FF) {
+         return !1
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L69-L74` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L221-L231) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L69-L74)

```diff
-       appendVideo(ss, ds) {
-         this.write(["videoHeaders", "videoChunks"], (xs => {
-           xs.objectStore("videoHeaders").put(ss);
-           const fs = xs.objectStore("videoChunks");
-           for (const ss of ds) fs.put(ss)
-         }))
+     }
+     const HI = [!0, "true", 1, "1", "yes"],
+       OI = FF => kI(HI, FF),
+       UI = [!1, "false", 0, "0", "no"];
+ 
+     function hI(FF, cF, IF, KF, sF, AF, uF) {
+       try {
+         var iF = FF[AF](uF),
+           bF = iF.value
+       } catch (FF) {
+         return void IF(FF)
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L76-L83` → after: `L233-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L233-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L233-L244) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L76-L83)

```diff
-       putVideoProgress(ss, ds) {
-         this.write(["videoProgress", "videoChunks"], (xs => {
-           if (xs.objectStore("videoProgress").put(ss), ds > 0) {
-             const {
-               recordingId: fs,
-               segmentId: Bs
-             } = ss;
-             xs.objectStore("videoChunks").delete(IDBKeyRange.bound([fs, Bs, 0], [fs, Bs, ds], !1, !0))
+       iF.done ? cF(bF) : Promise.resolve(bF).then(KF, sF)
+     }
+ 
+     function mI(FF) {
+       return function() {
+         var cF = this,
+           IF = arguments;
+         return new Promise((function(KF, sF) {
+           var AF = FF.apply(cF, IF);
+ 
+           function uF(FF) {
+             hI(AF, KF, sF, uF, iF, "next", FF)
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L87-L156` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L253-L263) · [Before (L87-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L87-L156)

```diff
-       removeVideoChunks(ss, ds) {
-         this.write(["videoChunks"], (xs => {
-           xs.objectStore("videoChunks").delete(rs(ss, ds))
-         }))
-       }
-       removeVideo(ss, ds) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (xs => {
-           xs.objectStore("videoHeaders").delete([ss, ds]), xs.objectStore("videoChunks").delete(rs(ss, ds)), xs.objectStore("videoSequences").delete([ss, ds]), xs.objectStore("videoProgress").delete([ss, ds])
-         }))
-       }
-       putTelemetry(ss) {
-         this.write(["telemetry"], (ds => {
-           ds.objectStore("telemetry").put(ss)
-         }))
-       }
-       removeTelemetry(ss, ds) {
- ... (54 more removed lines; see GitHub link above)
+     }
+     const nI = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       ZI = new Map,
+       jI = function(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!FF) return !1;
+         const IF = function(FF, cF) {
+             let IF = "";
+             for (let KF = 0; cF.length > KF; KF++) {
+               const FF = cF[KF];
+               IF += FF.length + ":" + FF
```

#### 14. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L158-L159` → after: `L265-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L265-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L265-L279) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L158-L159)

```diff
-           }))
-         }
+             return FF.length + ":" + FF + "|" + cF.length + ":" + IF
+           }(FF, cF),
+           KF = ZI.get(IF);
+         if (void 0 !== KF) return KF;
+         const sF = FF.toLowerCase(),
+           AF = nI.concat(cF).some((FF => -1 !== sF.indexOf(FF.toLowerCase())));
+         return 256 > ZI.size || ZI.clear(), ZI.set(IF, AF), AF
+       };
+ 
+     function NI(FF, cF, IF, KF, sF) {
+       return cF > IF && (KF.warn("min cannot be greater than max."), cF = IF), CI(FF) ? FF > IF ? (KF.warn(" cannot be  greater than max: " + IF + ". Using max value instead."), IF) : cF > FF ? (KF.warn(" cannot be less than min: " + cF + ". Using min value instead."), cF) : FF : … [truncated]
+     }
+     var wI = class {
+       constructor(FF) {
+         this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = NI(FF.bucketSize, 0, 100, FF._logger), this._refillRate = NI(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = NI(FF.refillInterval, 0, 864e5, FF._logger)
```

#### 15. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L161-L165` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L281-L283) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L161-L165)

```diff
-       async deleteRecording(ss) {
-         const ds = (await this.open()).transaction([...Bs], "readwrite");
-         ds.objectStore("recordings").delete(ss);
-         for (const xs of Bs.slice(1)) ds.objectStore(xs).delete(Xs(ss));
-         await Ys(ds)
+       _applyRefill(FF, cF) {
+         const IF = Math.floor((cF - FF.lastAccess) / this._refillInterval);
+         IF > 0 && (FF.tokens = Math.min(FF.tokens + IF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + IF * this._refillInterval)
```

#### 16. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L167-L195` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L285-L293) · [Before (L167-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L167-L195)

```diff
-       async forgetSent(ss, ds) {
-         const xs = (await this.open()).transaction([...Bs], "readwrite"),
-           {
-             recordingId: fs
-           } = ss;
-         xs.objectStore("recordings").put(ss);
-         for (const Bs of ds.videoSegmentIds) xs.objectStore("videoHeaders").delete([fs, Bs]), xs.objectStore("videoChunks").delete(rs(fs, Bs)), xs.objectStore("videoSequences").delete([fs, Bs]), xs.objectStore("videoProgress").delete([fs, Bs]);
-         for (const Bs of ds.telemetrySequences) xs.objectStore("telemetry").delete([fs, Bs]);
-         for (const Bs of ds.domSequences) xs.objectStore("dom").delete([fs, Bs]);
-         for (const Bs of ds.domTailChunks) xs.objectStore("domTail").delete(rs(fs, Bs));
-         await Ys(xs)
-       }
-       write(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss => {
-           this.fail(ss)
-         };
- ... (13 more removed lines; see GitHub link above)
+       consumeRateLimit(FF) {
+         var cF;
+         const IF = Date.now(),
+           KF = String(FF);
+         let sF = this._buckets[KF];
+         return sF ? this._applyRefill(sF, IF) : (sF = {
+           tokens: this._bucketSize,
+           lastAccess: IF
+         }, this._buckets[KF] = sF), 0 === sF.tokens || (sF.tokens--, 0 === sF.tokens && (null === (cF = this._onBucketRateLimited) || void 0 === cF || cF.call(this, FF)), 0 === sF.tokens)
```

#### 17. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L197-L198` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L295-L296) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L197-L198)

```diff
-       fail(ss) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", ss), this.dropTails())
+       stop() {
+         this._buckets = {}
```

#### 18. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L200-L210` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L298-L404) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L200-L210)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const ss = ss => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", ss)
-         };
-         try {
-           const ds = this.db.transaction(["domTail"], "readwrite");
-           for (const ss of this.tailRecordings) ds.objectStore("domTail").delete(Xs(ss));
-           Ys(ds).catch(ss)
-         } catch (ds) {
-           ss(ds)
+     };
+     const EI = "Mobile",
+       gI = "Android",
+       WI = "Tablet",
+       vI = "Android Tablet",
+       FK = "iPad",
+       cK = "Apple Watch",
+       IK = "Safari",
+       KK = "BlackBerry",
+       sK = "Samsung Internet",
+       AK = "Chrome",
+       uK = "Chrome iOS",
+       iK = "Internet Explorer",
+       bK = "Internet Explorer Mobile",
+       oK = "Opera",
+       rK = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L212-L245` → after: `L406-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L406-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L406-L419) · [Before (L212-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L212-L245)

```diff
-       }
-       open() {
-         return this.opening ??= new Promise(((ss, ds) => {
-           const xs = indexedDB.open(fs.i, 4);
-           xs.onupgradeneeded = ss => {
-             const ds = xs.result;
-             ss.oldVersion < 1 && (ds.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), ds.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), ds.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), ds.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), ds.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
- ... (18 more removed lines; see GitHub link above)
+         return null
+       },
+       wK = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), FF => [zK, FF && FF[1] || ""]],
+         [new RegExp(QK, "i"), [QK, ""]],
+         [new RegExp(YK, "i"), [YK, ""]],
+         [mK, [KK, ""]],
+         [new RegExp(SK, "i"), (FF, cF) => {
+           if (/Phone/.test(cF) || /WPDesktop/.test(cF)) return [VK, ""];
+           if (new RegExp(EI).test(cF) && !/IEMobile\b/.test(cF)) return ["Windows Mobile", ""];
+           const IF = /Windows NT ([0-9.]+)/i.exec(cF);
+           if (IF && IF[1]) {
+             let FF = nK[IF[1]] || "";
+             return /arm/i.test(cF) && (FF = "RT"), [SK, FF]
```

#### 20. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L247` → after: `L421-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L421-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L421-L484) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L247)

```diff
-         })), this.opening
+           return [SK, ""]
+         }],
+         [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, FF => FF && FF[3] ? ["iOS", [FF[3], FF[4], FF[5] || "0"].join(".")] : ["iOS", ""]],
+         [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, FF => {
+           let cF = "";
+           return FF && FF.length >= 3 && (cF = fI(FF[2]) ? FF[3] : FF[2]), ["watchOS", cF]
+         }],
+         [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), FF => FF && FF[2] ? [gI, [FF[2], FF[3], FF[4] || "0"].join(".")] : [gI, ""]],
+         [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, FF => {
+           const cF = ["Mac OS X", ""];
+           return FF && FF[1] && (cF[1] = [FF[1], FF[2], FF[3] || "0"].join(".")), cF
+         }],
+         [/Mac/i, ["Mac OS X", ""]],
+         [/CrOS/, ["Chrome OS", ""]],
+         [/Linux|debian/i, ["Linux", ""]]
+       ],
+ ... (48 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L261-L268` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L490-L495) · [Before (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L261-L268)

```diff
-       return new Blob([Bs.encode(`${JSON.stringify(ss)}\n`), ds], {
-         type: "text/plain"
-       })
-     }
-     class Ys {
-       constructor(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = ss, this.relay = ds, this.nowMs = xs, this.refused = !1, this.skipUntilMs = 0
+       if (!cF) return FF;
+       let IF = [];
+       try {
+         IF = Object.keys(cF)
+       } catch (FF) {
+         IF = []
```

#### 22. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L270-L284` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L497) · [Before (L270-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L270-L284)

```diff
-       async send(ss, ds, xs, Bs, Ys) {
-         if (this.goesDirect(ds, xs)) return null;
-         const Xs = Gs({
-             token: this.token,
-             contentType: xs,
-             target: ss
-           }, ds),
-           rs = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: Xs,
-             signal: Bs
-           };
+       for (const KF of IF) {
```

#### 23. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L287-L289` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L500) · [Before (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L287-L289)

```diff
-           const ss = ds.byteLength <= fs.c ? await fs.f.fetch(this.relay.url, rs, Xs.size, xs) : await fetch(this.relay.url, rs);
-           if (!ss.ok) throw new Error(`HTTP ${ss.status}`);
-           if (Es = await ss.json(), "refused" !== Es.outcome && ("forwarded" !== Es.outcome || !Number.isInteger(Es.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(Es)}`)
+           IF = cF[KF]
```

#### 24. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L291-L292` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L502) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L291-L292)

```diff
-           if (!0 === (null === Ys || void 0 === Ys ? void 0 : Ys.aborted)) throw qs;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", qs), this.skipUntilMs = this.nowMs() + 12e4, null
+           IF = Is
```

#### 25. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L294` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L504-L509) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L294)

```diff
-         return "refused" === Es.outcome ? (console.info(`Session replay's part joiner refused to relay (${Es.reason}); uploading straight to storage.`), this.refused = !0, null) : Es.status
+         Object.defineProperty(FF, KF, {
+           value: IF,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 26. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L296-L303` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L511-L524) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L296-L303)

```diff
-       beacon(ss, ds, xs, fs) {
-         if (this.goesDirect(ds, xs)) return null;
-         const Bs = Gs({
-           token: this.token,
-           contentType: xs,
-           target: ss
-         }, ds);
-         return fs.sendUploadBeacon(this.relay.url, Bs, Bs.size)
+       return FF
+     }
+     Date, Date;
+     const As = 3e5;
+     var us = class {
+       record(FF) {
+         if ("too-large" === FF.kind) return;
+         if ("retry-later" !== FF.kind) return void this.reset();
+         if (!FF.retryAfterMs) return;
+         const cF = this.isOpen(),
+           IF = Date.now(),
+           KF = Math.min(FF.retryAfterMs, As);
+         if (!cF) return this._installedAt = IF, void(this._until = IF + KF);
+         this._until = Math.max(this._until, Math.min(IF + KF, this._installedAt + As))
```

#### 27. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L305-L306` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L526-L530) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L305-L306)

```diff
-       goesDirect(ss, ds) {
-         return this.refused || this.nowMs() < this.skipUntilMs || ss.byteLength > this.relay.maxBytes || "video/mp4" === ds
+       remainingMs() {
+         const FF = Date.now();
+         if (this._installedAt - 5e3 > FF) return this.reset(), 0;
+         const cF = Math.min(As, Math.max(0, this._until - FF));
+         return 0 === cF && this.reset(), cF
```

#### 28. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L311` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L563) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L311)

```diff
-       return void 0 === (null === ss || void 0 === ss ? void 0 : ss.relay) ? null : new Ys(ss.token, ss.relay)
+       return FF ? FF.split("#")[0] : FF
```

#### 29. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L313-L319` → after: `L565-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L565-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L565-L570) · [Before (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L313-L319)

```diff
-     class rs {
-       constructor() {
-         this.relays = new Map
-       }
-       for (ss) {
-         let ds = this.relays.get(ss.recordingId);
-         return void 0 === ds && (ds = Xs(ss.partJoiner), this.relays.set(ss.recordingId, ds)), ds
+ 
+     function Gs(FF) {
+       try {
+         return FF()
+       } catch (FF) {
+         return
```

#### 30. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L334-L335` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L574-L576) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L334-L335)

```diff
-     function Xs(ss) {
-       return 6e4 + Math.ceil(ss / 16384 * 1e3)
+     function ks(FF, cF) {
+       const IF = setTimeout(FF, cF);
+       return null != IF && IF.unref && (null == IF || IF.unref()), IF
```

#### 31. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L339-L347` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L580) · [Before (L339-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L339-L347)

```diff
-       const Bs = new FormData;
-       let Gs = ds.byteLength + Ys;
-       for (const [Ys, Xs] of Object.entries(ss.fields)) Bs.append(Ys, Xs), Gs += (0, fs.h)(Ys) + (0, fs.h)(Xs);
-       return Bs.append("file", new Blob([ds], {
-         type: xs
-       })), {
-         form: Bs,
-         byteLength: Gs
-       }
+       return Ys.apply(this, arguments)
```

#### 32. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L350-L351` → after: `L583-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L583-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L583-L599) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L350-L351)

```diff
-     function Es(ss, ds, xs) {
-       return new Gs.c(`Segment ${ss} failed with ${ds}${null===xs?"":` (${xs})`}`, ds, xs)
+     function Ys() {
+       return (Ys = mI((function*(FF, cF, IF) {
+         let KF;
+         try {
+           return yield Promise.race([FF, new Promise(((FF, sF) => {
+             KF = ks((() => {
+               try {
+                 null == IF || IF(), FF()
+               } catch (FF) {
+                 sF(FF)
+               }
+             }), cF)
+           }))])
+         } finally {
+           clearTimeout(KF)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L355` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L603-L607) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L355)

```diff
-       if (ss < 200 || ss > 299) throw Es("POST", ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       return zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
+         return typeof FF
+       } : function(FF) {
+         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
+       }, zs(FF)
```

#### 34. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L358-L359` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L610-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L610-L628) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L358-L359)

```diff
-     function Ns(ss, ds) {
-       if ((ss < 200 || ss > 299) && (!ds || 412 !== ss)) throw Es("PUT", ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function Bs(FF, cF, IF) {
+       return (cF = function(FF) {
+         var cF = function(FF) {
+           if ("object" != zs(FF) || !FF) return FF;
+           var cF = FF[Symbol.toPrimitive];
+           if (void 0 !== cF) {
+             var IF = cF.call(FF, "string");
+             if ("object" != zs(IF)) return IF;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(FF)
+         }(FF);
+         return "symbol" == zs(cF) ? cF : cF + ""
+       }(cF)) in FF ? Object.defineProperty(FF, cF, {
+         value: IF,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L361-L368` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L630-L637) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L361-L368)

```diff
-     async function Ks(ss) {
-       var ds, xs;
-       if (ss.ok) return null;
-       let fs;
-       try {
-         fs = await ss.text()
-       } catch (Bs) {
-         return console.warn("Session replay couldn't read storage's error answer", Bs), null
+ 
+     function Ss(FF, cF) {
+       var IF = Object.keys(FF);
+       if (Object.getOwnPropertySymbols) {
+         var KF = Object.getOwnPropertySymbols(FF);
+         cF && (KF = KF.filter((function(cF) {
+           return Object.getOwnPropertyDescriptor(FF, cF).enumerable
+         }))), IF.push.apply(IF, KF)
```

#### 36. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L370` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L639) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L370)

```diff
-       return null !== (ds = null === (xs = /<Code>([^<]+)<\/Code>/.exec(fs)) || void 0 === xs ? void 0 : xs[1]) && void 0 !== ds ? ds : null
+       return IF
```

#### 37. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L372-L382` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L641-L649) · [Before (L372-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L372-L382)

```diff
-     class ws {
-       constructor(ss) {
-         var ds;
-         let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = ss, this.deadline = void 0, this.relay = void 0, this.deadline = xs.deadline, this.relay = null !== (ds = xs.relay) && void 0 !== ds ? ds : null
-       }
-       requestPutUrl(ss) {
-         return this.presign(ss)
-       }
-       requestPostTargets(ss) {
-         return this.presign(ss)
+ 
+     function Vs(FF) {
+       for (var cF = 1; arguments.length > cF; cF++) {
+         var IF = null != arguments[cF] ? arguments[cF] : {};
+         cF % 2 ? Ss(Object(IF), !0).forEach((function(cF) {
+           Bs(FF, cF, IF[cF])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Ss(Object(IF)).forEach((function(cF) {
+           Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
+         }))
```

#### 38. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L384-L394` → after: `L651-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L651-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L651-L693) · [Before (L384-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L384-L394)

```diff
-       async presign(ss) {
-         const ds = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
-           body: JSON.stringify(ss),
-           signal: this.signal(6e4)
-         });
-         if (!ds.ok) throw new Gs.c(`Segment presign failed with ${ds.status}`, ds.status);
-         return await ds.json()
+       return FF
+     }
+     let ts, Rs, ps, fs;
+ 
+     function Ms(FF) {
+       var cF;
+       const IF = globalThis._posthogChunkIds,
+         KF = globalThis._debugIds;
+       if (!IF && !KF) return;
+       const sF = IF ? Object.keys(IF) : [],
+         AF = KF ? Object.keys(KF) : [];
+       if (fs && es(IF, sF, Rs) && es(KF, AF, ps)) return fs;
+       Rs = IF ? Vs({}, IF) : void 0, ps = KF ? Vs({}, KF) : void 0, fs = {}, null !== (cF = ts) && void 0 !== cF || (ts = {});
+       const uF = (cF, IF) => {
+         for (const sF of cF) {
+           const cF = IF[sF];
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L396-L412` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L695-L699) · [Before (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L396-L412)

```diff
-       async put(ss, ds, xs, Bs) {
-         const Gs = await this.sendThroughRelay({
-           method: "PUT",
-           url: ss,
-           ifNoneMatch: Bs
-         }, ds, xs);
-         if (null !== Gs) return void Ns(Gs, Bs);
-         const Ys = {
-             method: "PUT",
-             headers: {
-               "Content-Type": xs,
-               ...Bs ? {
-                 "If-None-Match": "*"
-               } : {}
-             },
-             body: ds,
- ... (1 more removed lines; see GitHub link above)
+       buildFromUnknown(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const IF = cF && cF.mechanism || {
+             handled: !0,
+             type: "generic"
```

#### 40. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L414-L443` → after: `L701-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L701-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L701-L703) · [Before (L414-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L414-L443)

```diff
-           rs = ds.byteLength <= fs.c ? await fs.f.fetch(ss, Ys, ds.byteLength, xs) : await fetch(ss, Ys);
-         Ns(rs.status, Bs, await Ks(rs))
-       }
-       async post(ss, ds, xs) {
-         const Bs = await this.sendThroughRelay({
-           method: "POST",
-           url: ss.url,
-           fields: ss.fields
-         }, ds, xs);
-         if (null !== Bs) return void qs(Bs);
-         const {
-           form: Gs,
-           byteLength: Ys
-         } = rs(ss, ds, xs), Es = {
-           method: "POST",
-           body: Gs,
- ... (14 more removed lines; see GitHub link above)
+           KF = this.buildCoercingContext(IF, cF, 0).apply(FF),
+           sF = this.buildParsingContext(cF),
+           AF = this.parseStacktrace(KF, sF);
```

#### 41. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L445-L446` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L705-L706) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L445-L446)

```diff
-           uploadUrl: "",
-           ifNoneMatch: !1
+           $exception_list: this.convertToExceptionList(AF, IF),
+           $exception_level: "error"
```

#### 42. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L449` → after: `L709-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L709-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L709-L717) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L449)

```diff
-       async requestPostTargets(ss) {
+       modifyFrames(FF) {
+         var cF = this;
+         return mI((function*() {
+           for (const IF of FF) IF.stacktrace && IF.stacktrace.frames && VI(IF.stacktrace.frames) && (IF.stacktrace.frames = yield cF.applyModifiers(IF.stacktrace.frames));
+           return FF
+         }))()
+       }
+       coerceFallback(FF) {
+         var cF;
```

#### 43. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L451-L457` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L719-L722) · [Before (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L451-L457)

```diff
-           targets: Array.from({
-             length: ss.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (cF = FF.syntheticException) || void 0 === cF ? void 0 : cF.stack,
+           synthetic: !0
```

#### 44. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L460-L461` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L725-L735) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L460-L461)

```diff
-       put() {
-         return Promise.resolve()
+       parseStacktrace(FF, cF) {
+         var IF;
+         let KF, sF;
+         if (null != FF.cause && (KF = this.parseStacktrace(FF.cause, cF)), "" != FF.stack && null != FF.stack) try {
+           sF = this.applyChunkIds(this.stackParser(FF.stack, FF.synthetic ? cF.skipFirstLines : 0), cF.chunkIdMap)
+         } catch (FF) {}
+         return Vs(Vs({}, FF), {}, {
+           cause: KF,
+           stack: sF,
+           errors: null === (IF = FF.errors) || void 0 === IF ? void 0 : IF.map((FF => this.parseStacktrace(FF, cF)))
+         })
```

#### 45. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L463-L464` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L737-L738) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L463-L464)

```diff
-       post() {
-         return Promise.resolve()
+       applyChunkIds(FF, cF) {
+         return FF.map((FF => (FF.filename && cF && (FF.chunk_id = cF[FF.filename]), FF)))
```

#### 46. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L466-L498` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L740-L743) · [Before (L466-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L466-L498)

```diff
-     }
-   },
-   43200: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
-     });
-     var fs = xs(38859),
-       Bs = xs.n(fs);
- 
-     function Gs() {
-       return Bs()('(()=>{var ss={8:(ss,ds,xs)=>{function fs(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function Bs(ss){return ss instanceof Uint8Array&&(!fs()||!Buffer.isBuffer(ss))}function Gs(ss){return ss i … [truncated]
-     }
-     class Ys {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = ss, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
- ... (17 more removed lines; see GitHub link above)
+       applyCoercers(FF, cF) {
+         for (const IF of this.coercers)
+           if (IF.match(FF)) return IF.coerce(FF, cF);
+         return this.coerceFallback(cF)
```

#### 47. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L500-L501` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L745-L751) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L500-L501)

```diff
-       forgetWaiting() {
-         this.waiting.clear(), this.stopWatchdog()
+       applyModifiers(FF) {
+         var cF = this;
+         return mI((function*() {
+           let IF = FF;
+           for (const FF of cF.modifiers) IF = yield FF(IF);
+           return IF
+         }))()
```

#### 48. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L503-L504` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L753-L785) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       convertToExceptionList(FF, cF) {
+         const IF = [],
+           KF = (FF, sF, AF) => {
+             var uF;
+             const iF = IF.length,
+               bF = void 0 === sF ? Vs(Vs({
+                 type: "string" == typeof cF.type && cF.type.length > 0 ? cF.type : "generic"
+               }, "boolean" == typeof cF.handled ? {
+                 handled: cF.handled
+               } : void 0 === cF.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof cF.synthetic ? cF.synthetic : FF.synthetic,
+                 exception_id: iF
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L506-L511` → after: `L787-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L787-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L787-L791) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new Gs
-         } catch (ss) {
-           return this.broke(`didn't start: ${String(ss)}`), null
+       buildParsingContext(FF) {
+         var cF;
+         return {
+           chunkIdMap: Ms(this.stackParser),
+           skipFirstLines: null !== (cF = FF.skipFirstLines) && void 0 !== cF ? cF : 1
```

#### 50. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L539-L540` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L794-L808) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L539-L540)

```diff
-       broke(ss) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${ss}`), this.fail(new Error(`page recording worker failed: ${ss}`))
+       getAggregateErrors(FF) {
+         try {
+           if (XI(FF)) {
+             let IF = Object.getPrototypeOf(FF);
+             for (let KF = 0; IF && 100 > KF; KF++) {
+               var cF;
+               const KF = null === (cF = Object.getOwnPropertyDescriptor(IF, "constructor")) || void 0 === cF ? void 0 : cF.value;
+               if ("function" == typeof KF && "AggregateError" === KF.name) {
+                 const cF = FF.errors;
+                 return VI(cF) ? cF : void 0
+               }
+               IF = Object.getPrototypeOf(IF)
+             }
+           }
+         } catch (FF) {}
```

#### 51. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L542-L546` → after: `L810-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L810-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L810-L883) · [Before (L542-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L542-L546)

```diff
-       fail(ss) {
-         var ds;
-         this.failure ??= ss, this.stopWatchdog(), null === (ds = this.worker) || void 0 === ds || ds.terminate(), this.worker = null;
-         for (const {
-             reject: xs
+       buildCoercingContext(FF, cF) {
+         var IF = this;
+         let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           sF = 0,
+           AF = 0,
+           uF = !1;
+         const iF = new Set,
+           bF = [],
+           oF = {},
+           rF = function(FF, cF) {
+             let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const rF = GF(cF, KF),
+               kF = rF.apply;
+             if (rF.apply = cF => {
+                 bF.push(FF);
+                 try {
+ ... (58 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L548-L549` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L885) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L548-L549)

```diff
-           of this.waiting.values()) xs(ss);
-         this.waiting.clear()
+         })
```

#### 53. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L551-L557` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L887-L889) · [Before (L551-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L551-L557)

```diff
-     }
-   },
-   43180: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Bs
-     });
-     var fs = xs(43183);
+     };
+     const Ls = /^([a-z][a-z0-9.+-]+):/i,
+       Cs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
```

#### 54. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L560-L564` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L892-L894) · [Before (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L560-L564)

```diff
-       const ds = (new TextEncoder).encode(ss);
-       return {
-         bytes: (0, fs.e)(ds),
-         inflatedBytes: ds.byteLength
-       }
+       if (!FF || "<anonymous>" === FF) return !1;
+       const cF = Ls.exec(FF);
+       return !cF || Cs.includes(cF[1].toLowerCase())
```

#### 55. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L574-L577` → after: `L897-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L897-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L897-L904) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L574-L577)

```diff
-     function Gs() {
-       const ss = performance.now(),
-         ds = Date.now();
-       return Math.abs(ds - (ss + Bs)) > fs && (Bs = ds - ss), ss + Bs
+     function as(FF, cF, IF, KF, sF) {
+       const AF = {
+         platform: FF,
+         filename: cF,
+         function: "<anonymous>" === IF ? "?" : IF,
+         in_app: xs(cF)
+       };
+       return fI(KF) || (AF.lineno = KF), fI(sF) || (AF.colno = sF), AF
```

#### 56. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L579-L585` → after: `L906-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L906-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L906-L944) · [Before (L579-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L579-L585)

```diff
-   },
-   43213: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Gs
-     });
-     var fs = xs(43215),
-       Bs = xs(1429);
+     const qs = (FF, cF) => {
+         const IF = -1 !== FF.indexOf("safari-extension"),
+           KF = -1 !== FF.indexOf("safari-web-extension");
+         return IF || KF ? [-1 !== FF.indexOf("@") ? FF.split("@")[0] : "?", IF ? `safari-extension:${cF}` : `safari-web-extension:${cF}`] : [FF, cF]
+       },
+       Ps = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Ts = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       ds = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       Xs = (FF, cF) => {
+         const IF = Ps.exec(FF);
+         if (IF) {
+           const [, FF, KF, sF] = IF;
+           return as(cF, FF, "?", +KF, +sF)
+         }
+         const KF = Ts.exec(FF);
+         if (KF) {
+ ... (23 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L587-L591` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L946-L947) · [Before (L587-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L587-L591)

```diff
-     function Gs() {
-       return {
-         segmentUploadUrl: `${Bs.clientSideServerUrls.indexUrl}${fs.o}`,
-         manifestUrl: `${Bs.clientSideServerUrls.indexUrl}${fs.l}`
-       }
+     function Us(FF, cF) {
+       return FF.filename === cF.filename && FF.function === cF.function && FF.module === cF.module && FF.lineno === cF.lineno && FF.colno === cF.colno
```

#### 58. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L604-L608` → after: `L951-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L951-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L951-L965) · [Before (L604-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L604-L608)

```diff
-       return (new TextEncoder).encode(ss).byteLength
-     }
-     const Ys = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
+       for (let cF = 1; 10 >= cF; cF++) {
+         const IF = FF.length - 2 * cF;
+         if (0 > IF) break;
+         let KF = !0;
+         for (let sF = 0; cF > sF; sF++)
+           if (!Us(FF[IF + sF], FF[IF + cF + sF])) {
+             KF = !1;
+             break
+           } if (KF) {
+           for (let KF = 0; cF > KF; KF++) FF[IF + KF] = FF[IF + cF + KF];
+           return FF.length = IF + cF, {
+             start: IF,
+             length: cF
+           }
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L610-L622` → after: `L967-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L967-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L967-L1070) · [Before (L610-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L610-L622)

```diff
-       async fetch(ss, ds, xs, Bs) {
-         if (this.inFlightBytes + xs > 49152) return await fetch(ss, ds);
-         this.inFlightBytes += xs, this.countLabel(Bs, 1);
-         const Gs = () => {
-           this.inFlightBytes -= xs, this.countLabel(Bs, -1)
-         };
-         let Ys;
-         try {
-           Ys = await fetch(ss, {
-             ...ds,
-             keepalive: !0
-           })
-         } catch (rs) {
+     }
+ 
+     function ms(FF, cF) {
+       const IF = cF.start + cF.length,
+         KF = Zs(FF, cF);
+       KF && FF.splice(IF + KF === FF.length ? IF : cF.start, KF)
+     }
+ 
+     function ns(FF, cF) {
+       let IF = cF.start;
+       for (; IF > 0 && Us(FF[IF - 1], FF[IF - 1 + cF.length]);) IF--;
+       return cF.start - IF
+     }
+ 
+     function Zs(FF, cF) {
+       const IF = cF.start + cF.length;
+ ... (88 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L624-L625` → after: `L1072-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1072-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1072-L1080) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L624-L625)

```diff
-           if (Gs(), null !== (Xs = ds.signal) && void 0 !== Xs && Xs.aborted || (0, fs.e)()) throw rs;
-           return console.info("Session replay keepalive request failed; retrying without keepalive.", rs), await fetch(ss, ds)
+           if (null != FF.error) return cF.apply(FF.error);
+           const KF = cF.apply(FF.message);
+           return Vs(Vs({}, KF), {}, {
+             stack: null !== (IF = this._buildLocationStack(FF)) && void 0 !== IF ? IF : KF.stack,
+             synthetic: !0
+           })
+         }
+         _hasUsableMessage(FF) {
+           return MI(FF.message) && FF.message.length > 0
```

#### 61. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L627` → after: `L1082-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1082-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1082-L1093) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L627)

```diff
-         return Gs(), Ys
+         _buildLocationStack(FF) {
+           var cF, IF;
+           const KF = FF,
+             sF = null !== (cF = KF.lineno) && void 0 !== cF ? cF : 0,
+             AF = null !== (IF = KF.colno) && void 0 !== IF ? IF : 0;
+           if (MI(KF.filename) && 0 !== KF.filename.length && 0 !== sF) return `Error\n    at ${KF.filename}:${sF}:${AF}`
+         }
+       };
+     const vs = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var FA = class {
+       match(FF) {
+         return "string" == typeof FF
```

#### 62. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L629` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1095) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L629)

```diff
-       isInFlight(ss) {
+       coerce(FF, cF) {
```

#### 63. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L631` → after: `L1097-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1097-L1103) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L631)

```diff
-         return (null !== (ds = this.inFlightLabels.get(ss)) && void 0 !== ds ? ds : 0) > 0
+         const [KF, sF] = this.getInfos(FF);
+         return {
+           type: null != KF ? KF : "Error",
+           value: null != sF ? sF : FF,
+           stack: null === (IF = cF.syntheticException) || void 0 === IF ? void 0 : IF.stack,
+           synthetic: !0
+         }
```

#### 64. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L633-L637` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1105-L1109) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L633-L637)

```diff
-       sendBeacon(ss, ds) {
-         const xs = Gs(ds);
-         return !(this.inFlightBytes + xs > 57344) && this.beaconSent(navigator.sendBeacon(ss, new Blob([ds], {
-           type: "text/plain"
-         })), xs)
+       getInfos(FF) {
+         let cF = "Error",
+           IF = FF;
+         const KF = FF.match(vs);
+         return KF && (cF = KF[1], IF = KF[2]), [cF, IF]
```

#### 65. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L639-L640` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1111-L1120) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L639-L640)

```diff
-       sendUploadBeacon(ss, ds, xs) {
-         return !(this.inFlightBytes + xs > 40960) && this.beaconSent(navigator.sendBeacon(ss, ds), xs)
+     };
+     const cA = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function IA(FF) {
+       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const IF = Object.keys(FF);
+       if (IF.sort(), !IF.length) return "[object has no keys]";
+       for (let KF = IF.length; KF > 0; KF--) {
+         const FF = IF.slice(0, KF).join(", ");
+         if (cF >= FF.length) return KF === IF.length ? FF : FF.length > cF ? `${FF.slice(0,cF)}...` : FF
```

#### 66. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L642-L644` → after: `L1122-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1122-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1122-L1302) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L642-L644)

```diff
-       countLabel(ss, ds) {
-         var xs;
-         void 0 !== ss && this.inFlightLabels.set(ss, (null !== (xs = this.inFlightLabels.get(ss)) && void 0 !== xs ? xs : 0) + ds)
+       return ""
+     }
+     var KA = class {
+         match(FF) {
+           return "object" == typeof FF && null !== FF
+         }
+         coerce(FF, cF) {
+           var IF, KF;
+           const sF = this.getErrorPropertyFromObject(FF);
+           return sF ? cF.apply(sF) : {
+             type: this.getType(FF),
+             value: this.getValue(FF),
+             stack: null !== (IF = this.getStack(FF)) && void 0 !== IF ? IF : null === (KF = cF.syntheticException) || void 0 === KF ? void 0 : KF.stack,
+             level: this.isSeverityLevel(FF.level) ? FF.level : "error",
+             synthetic: !0
+           }
+ ... (165 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L646-L649` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1304-L1305) · [Before (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L646-L649)

```diff
-       beaconSent(ss, ds) {
-         return ss && (this.inFlightBytes += ds, setTimeout((() => {
-           this.inFlightBytes -= ds
-         }), 1e4)), ss
+       size() {
+         return this._entries.length
```

#### 68. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L652-L661` → after: `L1320-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1320-L1321) · [Before (L652-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L652-L661)

```diff
-   },
-   43225: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43222),
-       Bs = xs(1446);
-     const Gs = 6e4;
-     async function Ys(ss, ds) {
-       const xs = JSON.stringify(ds);
+     const YA = FF => {
+       if ("string" != typeof FF) return FF;
```

#### 69. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L663-L675` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1323) · [Before (L663-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L663-L675)

```diff
-         const ds = await fs.f.fetch(ss, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: xs,
-           signal: (0, Bs.v)(Gs)
-         }, (0, fs.h)(xs));
-         return await async function(ss) {
-           if (!ss.ok) return 413 === ss.status ? "refused" : "retryLater";
-           const ds = await ss.json();
-           return "rejected" in ds ? (console.warn(`Session replay manifest refused: ${ds.reason}`), ds.retryable ? "retryLater" : "refused") : "uploaded"
-         }(ds)
+         return JSON.parse(FF)
```

#### 70. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L677` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1325) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L677)

```diff
-         return console.warn("Session replay manifest upload failed.", Ys), "retryLater"
+         return FF
```

#### 71. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L692` → after: `L1400-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1400-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1400-L1504) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L692)

```diff
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs;
+       if (null == FF) return {};
+       var IF, KF, sF = function(FF, cF) {
+         if (null == FF) return {};
+         var IF = {};
+         for (var KF in FF)
+           if ({}.hasOwnProperty.call(FF, KF)) {
+             if (cF.includes(KF)) continue;
+             IF[KF] = FF[KF]
+           } return IF
+       }(FF, cF);
+       if (Object.getOwnPropertySymbols) {
+         var AF = Object.getOwnPropertySymbols(FF);
+         for (KF = 0; AF.length > KF; KF++) cF.includes(IF = AF[KF]) || {}.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
+       }
+       return sF
+     }
+ ... (89 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L694-L752` → after: `L1506-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1506-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1506-L1552) · [Before (L694-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L694-L752)

```diff
-         domSegments: Xs,
-         ...rs
-       } = ss.manifest, Es = () => ({
-         ...ss,
-         manifest: {
-           ...rs,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), qs = (0, fs.h)(JSON.stringify(Es())), Ns = [];
-       let Ks = {
-           request: Es(),
-           items: []
-         },
- ... (43 more removed lines; see GitHub link above)
+         address: KF,
+         suffix: sF
+       } = cF.stripPunctuation ? function(FF) {
+         let cF = FF.length;
+         for (; cF > 0 && ".,;:!?)]}'".includes(FF[cF - 1]);) cF--;
+         return {
+           address: FF.slice(0, cF),
+           suffix: FF.slice(cF)
+         }
+       }(FF) : {
+         address: FF,
+         suffix: ""
+       };
+       let AF;
+       try {
+         AF = new URL(KF)
+ ... (31 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L754-L762` → after: `L1554-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1554-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1554-L1598) · [Before (L754-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L754-L762)

```diff
-   },
-   43240: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => fs
-     });
-     class fs extends Error {
-       constructor(ss, ds) {
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(ss), this.status = ds, this.storageCode = xs
+ 
+     function ou(FF, cF) {
+       return FF.replace(yA, (IF => function(FF, cF) {
+         const IF = function(FF) {
+           if (!FF.includes("://")) return [];
+           const cF = [...FF.matchAll(hA)].map((FF => FF.index)),
+             IF = [],
+             KF = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let sF = 0,
+             AF = !1,
+             uF = "";
+           for (let iF = 0; FF.length > iF && cF.length > sF; iF++) {
+ ... (29 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L781-L782` → after: `L1715-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1715-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1715-L1833) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L781-L782)

```diff
-         count: Math.ceil(ss.segmentDurationMs / ss.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * ss.bitrate / 8 * (ss.partDurationMs / 1e3)) + 32768
+         stringValue: Ks(String(FF))
+       }
+     }
+ 
+     function Bu(FF, cF, IF, KF) {
+       const sF = [],
+         AF = Math.min(FF.length, 1e3);
+       let uF = 0;
+       for (; AF > uF && IF.remainingNodes > 0; uF++) try {
+         const AF = uF in FF ? FF[uF] : void 0;
+         if (LI(AF)) continue;
+         sF.push(zu(AF, cF, IF, KF))
+       } catch (FF) {
+         sF.push({
+           stringValue: Is
+         })
+ ... (103 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L785-L786` → after: `L1836-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1836-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/309.js#L1836-L12783) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/309.js#L785-L786)

```diff
-     const Xs = 24576,
-       rs = (Math.ceil(Xs / 3), 432e5)
+ 
+     function eu(FF, cF, IF, KF) {
+       const sF = FF.level || "info",
+         {
+           text: AF,
+           number: uF
+         } = pu[sF] || fu,
+         iF = function() {
+           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(FF) + "000000"
+         }(CI(KF) ? KF : void 0),
+         bF = {};
+       cF.distinctId && (bF.posthogDistinctId = cF.distinctId), cF.sessionId && (bF.sessionId = cF.sessionId), cF.windowId && (bF["window.id"] = cF.windowId), LI(cF.sessionStartTimestamp) || (bF.sessionStartTimestamp = String(cF.sessionStartTimestamp)), LI(cF.lastActivityTimestamp … [truncated]
+       const oF = Vs({}, bF),
+         rF = FF.attributes;
+       if (rF) {
+ ... (10932 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L4-L7)

```diff
-   43276: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => pX,
-       h: () => PN
+   43275: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       playDocsSound: () => bF
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L9-L895` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L8-L12) · [Before (L9-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L9-L895)

```diff
-     const fs = "0.9.4",
-       Bs = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: fs
-       };
-     var Gs = Bs;
-     const Ys = "$early_access_features",
-       Xs = "$active_feature_flags",
-       rs = "$feature_flag_details",
-       Es = "$feature_flag_errors",
-       qs = "$feature_flag_evaluated_at",
-       Ns = "$feature_flag_request_id",
-       Ks = "$minimal_flag_called_events",
-       ws = "$enabled_feature_flags",
- ... (871 more removed lines; see GitHub link above)
+     var KF = IF(6568),
+       sF = IF(39344),
+       AF = IF(1400),
+       uF = IF(39346);
+     const iF = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L898-L1368` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L15-L19) · [Before (L898-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L898-L1368)

```diff
-       const Gs = {
-         platform: ss,
-         filename: ds,
-         function: "<anonymous>" === xs ? "?" : xs,
-         in_app: yf(ds)
-       };
-       return Sd(fs) || (Gs.lineno = fs), Sd(Bs) || (Gs.colno = Bs), Gs
-     }
-     const Cf = (ss, ds) => {
-         const xs = -1 !== ss.indexOf("safari-extension"),
-           fs = -1 !== ss.indexOf("safari-web-extension");
-         return xs || fs ? [-1 !== ss.indexOf("@") ? ss.split("@")[0] : "?", xs ? `safari-extension:${ds}` : `safari-web-extension:${ds}`] : [ss, ds]
-       },
-       Af = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       zf = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       af = /\((\S*)(?::(\d+))(?::(\d+))\)/,
- ... (455 more removed lines; see GitHub link above)
+       let rF, GF = 0;
+       if (cF) rF = new KF.Howl({
+         src: [`${AF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
+         html5: !0,
+         volume: IF
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1370-L1517` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L21-L32) · [Before (L1370-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1370-L1517)

```diff
-     var cJ;
- 
-     function HJ() {
-       return HJ = Pd((function*(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const ds = (new TextEncoder).encode(ss),
-             xs = new globalThis.CompressionStream("gzip"),
-             Bs = xs.writable.getWriter(),
-             Gs = Bs.write(ds).then((() => Bs.close())).catch((fs = Pd((function*(ss) {
-               try {
-                 yield Bs.abort(ss)
-               } catch (ss) {}
-               throw ss
-             })), function(ss) {
- ... (132 more removed lines; see GitHub link above)
+       else {
+         const cF = (0, sF.t)(FF);
+         GF = cF.ms / 1e3, rF = iF.get(FF), rF || (rF = new KF.Howl({
+           src: [...cF.src],
+           volume: 1
+         }), iF.set(FF, rF))
+       }
+       const kF = cF ? rF.play() : rF.play(uF.d);
+       rF.volume(IF, kF), bF > 0 && rF.seek(bF, kF);
+       const QF = () => {
+         const FF = rF.duration();
+         return cF || FF > 0 ? FF : GF
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1540-L1686` → after: `L35-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L35-L48) · [Before (L1540-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1540-L1686)

```diff
-       (Gs.username || Gs.password) && (Gs.username = UJ, Gs.password = "", Es = !0);
-       const qs = YB(Ys, ds.allowNestedUrls);
-       qs.changed && (Gs.search = qs.serialized, Es = !0);
-       const Ns = XB(rs.head, ds.allowNestedUrls),
-         Ks = null === rs.tail ? null : (ws = rs.tail, Ns.lastFieldSensitive ? {
-           value: "" === ws ? "" : UJ,
-           lastFieldSensitive: !0
-         } : XB(ws, ds.allowNestedUrls));
-       var ws;
-       const Ls = null === Ks ? Ns.value : `${Ns.value}?${Ks.value}`;
-       Ls !== Gs.hash.slice(1) && (Gs.hash = Ls, Es = !0);
-       const Vs = Xs ? null != Ks ? Ks : Ns : qs;
-       return (Es ? KB(Gs.toString()) : fs) + (Vs.lastFieldSensitive ? "" : Bs)
-     }
- 
-     function NB(ss, ds) {
- ... (131 more removed lines; see GitHub link above)
+       const zF = FF => {
+           YF || (YF = !0, rF.off("play", BF, kF), rF.off("end", JF, kF), rF.off("loaderror", VF), rF.off("playerror", SF, kF), cF && rF.unload(), oF.onEnd(FF))
+         },
+         BF = () => {
+           oF.onPlay(QF())
+         },
+         JF = () => {
+           zF(!1)
+         },
+         SF = (cF, IF) => {
+           console.error(`Could not play docs sound ${FF}`, IF), zF(!0)
+         },
+         VF = (IF, KF) => {
+           cF || iF.get(FF) !== rF || (iF.delete(FF), rF.unload()), SF(IF, KF)
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1688-L1804` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L50-L52) · [Before (L1688-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1688-L1804)

```diff
-         if (ss instanceof Date) {
-           const ds = ss.getTime(),
-             xs = Number.isFinite(ds) ? ss.toISOString() : String(ss);
-           return {
-             stringValue: "string" == typeof xs ? Gf(xs) : String(xs)
-           }
-         }
-         xs.ancestors.add(ss);
-         try {
-           try {
-             const Bs = ss.toJSON;
-             if ("function" == typeof Bs) return iB(Bs.call(ss), ds, xs, fs + 1)
-           } catch (ss) {}
-           return ud(ss) ? {
-             arrayValue: {
-               values: OB(ss, ds, xs, fs + 1)
- ... (101 more removed lines; see GitHub link above)
+       return rF.on("play", BF, kF), rF.once("end", JF, kF), rF.once("loaderror", VF), rF.once("playerror", SF, kF), {
+         pause: () => {
+           rF.pause(kF)
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1806-L1808` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L54-L55) · [Before (L1806-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1806-L1808)

```diff
-         debug: {
-           text: "DEBUG",
-           number: 5
+         resume: () => {
+           rF.play(kF)
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1810-L1812` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L57-L60) · [Before (L1810-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1810-L1812)

```diff
-         info: {
-           text: "INFO",
-           number: 9
+         seek: FF => {
+           const cF = QF(),
+             IF = Math.max(FF, 0);
+           rF.seek(cF > 0 ? Math.min(IF, cF) : IF, kF)
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1814-L1816` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L62-L64) · [Before (L1814-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1814-L1816)

```diff
-         warn: {
-           text: "WARN",
-           number: 13
+         VV: () => {
+           const FF = rF.seek(kF);
+           return "number" === typeof FF ? Math.max(0, FF) : 0
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1818-L1820` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L66-L68) · [Before (L1818-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1818-L1820)

```diff
-         error: {
-           text: "ERROR",
-           number: 17
+         getDuration: QF,
+         setVolume: FF => {
+           rF.volume(FF, kF)
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L1822-L1824` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/310.js#L70-L71) · [Before (L1822-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/310.js#L1822-L1824)

```diff
-         fatal: {
-           text: "FATAL",
-           number: 21
+         stop: () => {
+           YF || (rF.stop(kF), zF(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   43531: (ss, ds, xs) => {
+   43282: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/311.js#L6)

```diff
-       playDocsSound: () => rs
+       default: () => NF
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L26` → after: `L8-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/311.js#L8-L609) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/311.js#L8-L26)

```diff
-     var fs = xs(6668),
-       Bs = xs(39488),
-       Gs = xs(1429),
-       Ys = xs(39493);
-     const Xs = new Map;
- 
-     function rs(ss, ds, xs, rs, Es) {
-       let qs, Ns = 0;
-       if (ds) qs = new fs.Howl({
-         src: [`${Gs.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
-         html5: !0,
-         volume: xs
-       });
-       else {
-         const ds = (0, Bs.w)(ss);
-         Ns = ds.ms / 1e3, qs = Xs.get(ss), qs || (qs = new fs.Howl({
- ... (3 more removed lines; see GitHub link above)
+     IF(8258);
+     var KF = IF(83),
+       sF = IF(43286),
+       AF = IF(43543),
+       uF = IF(43655),
+       iF = IF(43705),
+       bF = IF(43718),
+       oF = IF(40175),
+       rF = IF(40068),
+       GF = IF(43860),
+       kF = IF(43912),
+       QF = (IF(43935), IF(432)),
+       YF = IF(879),
+       zF = IF(1393),
+       BF = IF(26),
+       JF = IF(4390),
+ ... (586 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L28-L32` → after: `L611-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L611-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/311.js#L611-L638) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/311.js#L28-L32)

```diff
-       const Ks = ds ? qs.play() : qs.play(Ys.d);
-       qs.volume(xs, Ks), rs > 0 && qs.seek(rs, Ks);
-       const ws = () => {
-         const ss = qs.duration();
-         return ds || ss > 0 ? ss : Ns
+       uF.sort(((FF, cF) => AF[cF] - AF[FF]));
+       const iF = new Float32Array(3 * IF.count),
+         bF = new Float32Array(4 * IF.count);
+       uF.forEach(((FF, cF) => {
+         iF.set(IF.pB.subarray(3 * FF, 3 * FF + 3), 3 * cF), bF.set(IF.colours.subarray(4 * FF, 4 * FF + 4), 4 * cF)
+       })), gF(FF.translucentCells, iF, bF, IF.count), FF.needsRender = !0
+     }
+ 
+     function vF(FF, cF) {
+       const IF = (IF, KF, sF) => new rF.vY(0 === IF ? FF[0] : cF[0], 0 === KF ? FF[1] : cF[1], 0 === sF ? FF[2] : cF[2]),
+         KF = [];
+       for (const sF of [0, 1])
+         for (const FF of [0, 1]) KF.push([IF(0, sF, FF), IF(1, sF, FF)], [IF(sF, 0, FF), IF(sF, 1, FF)], [IF(sF, FF, 0), IF(sF, FF, 1)]);
+       return KF
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L34-L72` → after: `L640-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L640-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/311.js#L640-L657) · [Before (L34-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/311.js#L34-L72)

```diff
-       let Ls = !1;
-       const Vs = ss => {
-           Ls || (Ls = !0, qs.off("play", Fs, Ks), qs.off("end", is, Ks), qs.off("loaderror", ps), qs.off("playerror", Os, Ks), ds && qs.unload(), Es.onEnd(ss))
-         },
-         Fs = () => {
-           Es.onPlay(ws())
-         },
-         is = () => {
-           Vs(!1)
-         },
-         Os = (ds, xs) => {
-           console.error(`Could not play docs sound ${ss}`, xs), Vs(!0)
-         },
-         ps = (xs, fs) => {
-           ds || Xs.get(ss) !== qs || (Xs.delete(ss), qs.unload()), Os(xs, fs)
-         };
- ... (23 more removed lines; see GitHub link above)
+       const sF = [FF.max[0] - FF.min[0], FF.max[1] - FF.min[1], FF.max[2] - FF.min[2]],
+         AF = Fc(KF),
+         uF = cc(KF.heading),
+         iF = oc(AF, uF),
+         bF = Math.tan(IF / 2),
+         oF = bF * cF;
+       let rF = 1;
+       for (const GF of [-sF[0] / 2, sF[0] / 2])
+         for (const FF of [-sF[1] / 2, sF[1] / 2])
+           for (const cF of [-sF[2] / 2, sF[2] / 2]) {
+             const IF = [GF, FF, cF],
+               KF = bc(IF, AF);
+             rF = Math.max(rF, Math.abs(bc(IF, uF)) / oF - KF, Math.abs(bc(IF, iF)) / bF - KF)
+           }
+       return {
+         position: uc([FF.min[0] + sF[0] / 2, FF.min[1] + sF[1] / 2, FF.min[2] + sF[2] / 2], ic(AF, -rF * OF)),
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L4-L6)

```diff
-   43545: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       default: () => Ms
+   43672: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => BF,
+       h: () => VF
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L36` → after: `L9-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L9-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L9-L1712) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L8-L36)

```diff
-     xs(8201);
-     var fs = xs(66),
-       Bs = xs(43550),
-       Gs = xs(43812),
-       Ys = xs(43921),
-       Xs = xs(43965),
-       rs = xs(43983),
-       Es = xs(40387),
-       qs = xs(40271),
-       Ns = xs(44132),
-       Ks = xs(44199),
-       ws = (xs(44231), xs(439)),
-       Ls = xs(856),
-       Vs = xs(1418),
-       Fs = xs(16),
-       is = xs(4454),
- ... (13 more removed lines; see GitHub link above)
+     var KF = IF(43459),
+       sF = IF(43467),
+       AF = IF(43571),
+       uF = IF(40097),
+       iF = IF(40071),
+       bF = IF(43675),
+       oF = IF(41720),
+       rF = IF(40111),
+       GF = IF(43351),
+       kF = IF(41073),
+       QF = IF(40754),
+       YF = IF(43425),
+       zF = IF(43481);
+     let BF = (() => {
+       var FF;
+       let cF, IF, rF, BF, JF, SF, VF, tF, RF, pF, fF, MF, eF, DF, LF, CF, xF, aF, qF = bF.c,
+ ... (1688 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L38-L66` → after: `L1714-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1714-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L1714-L3710) · [Before (L38-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L38-L66)

```diff
-       vs = "ArrowUp",
-       Us = new Set([...Object.keys(Hs), vs, "ArrowDown"]),
-       Ts = 32,
-       ys = 1,
-       Zs = 10,
-       Cs = "F4",
-       As = "Period",
-       zs = Math.PI / 2 - .001,
-       as = Math.PI / 6,
-       ls = Math.PI / 6,
-       os = 1.08,
-       ms = [{
-         name: "X",
-         direction: [1, 0, 0],
-         colour: "#e5534b"
-       }, {
- ... (13 more removed lines; see GitHub link above)
+       enumerable: !0,
+       configurable: !0
+     }), Object.defineProperty(RF.e.prototype, "loadingUIText", {
+       set: function(FF) {
+         this.loadingScreen.loadingUIText = FF
+       },
+       enumerable: !0,
+       configurable: !0
+     }), Object.defineProperty(RF.e.prototype, "loadingUIBackgroundColor", {
+       set: function(FF) {
+         this.loadingScreen.loadingUIBackgroundColor = FF
+       },
+       enumerable: !0,
+       configurable: !0
+     })), (0, IF(43417).b)();
+     let fF = !1;
+ ... (1981 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L68-L124` → after: `L3712-L3793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3712-L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L3712-L3793) · [Before (L68-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L68-L124)

```diff
-     function Ms(ss) {
-       let {
-         heatmap: ds,
-         scale: xs,
-         fullyOpaqueFrom: ys,
-         bounds: as,
-         fitBounds: ls,
-         schematic: os,
-         controls: ms,
-         onStepTime: Is,
-         onShowAllTime: Qs,
-         onTogglePlaying: ks,
-         getReadout: ns = null
-       } = ss;
-       const {
-         t: Ms
- ... (41 more removed lines; see GitHub link above)
+     function TF() {
+       PF || (PF = !0, (0, eF.i)("BABYLON.AbstractMesh", qF))
+     }(QF = qF.prototype).createOrUpdateSubmeshesOctree ?? (QF.createOrUpdateSubmeshesOctree = (0, BF.h)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (YF = qF.prototype).getPhysicsImpostor ?? (YF.getPhysicsImpostor = (0, BF.h)("AbstractMesh", "getPhysicsImpostor")), (zF = qF … [truncated]
+   },
+   43884: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => JF
+     });
+     var KF = IF(40071),
+       sF = IF(40184),
+       AF = IF(43880),
+       uF = IF(43592),
+       iF = IF(43762),
+       bF = IF(43889),
+       oF = IF(43773),
+       rF = IF(43558),
+ ... (66 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L126-L132` → after: `L3795-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3795-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L3795-L5030) · [Before (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L126-L132)

```diff
-       lj.current = {
-         fittedView: zj,
-         fieldOfView: Zj,
-         mouseSensitivity: Gj.mouseSensitivity,
-         canLock: Fj
-       };
-       const oj = (0, fs.useMemo)((() => {
+         this.setVerticesBuffer(sF)
+       }
+       removeVerticesData(FF) {
+         this._vertexBuffers[FF] && (this._vertexBuffers[FF].dispose(), delete this._vertexBuffers[FF]), this._vertexArrayObjects && this._disposeVertexArrayObjects()
+       }
+       setVerticesBuffer(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         const sF = FF.getKind();
+         this._vertexBuffers[sF] && IF && this._vertexBuffers[sF].dispose(), FF._buffer && FF._ownsBuffer && FF._buffer._increaseReferences(), this._vertexBuffers[sF] = FF;
+         const AF = this._meshes,
+           iF = AF.length;
+         if (sF === uF.o.PositionKind) {
+           this._totalVertices = cF ?? FF._maxVerticesCount, this._updateExtend(this.useBoundingInfoFromGeometry && this._boundingInfo ? null : FF.getFloatData(this._totalVertices)), this._resetPointsArrayCache();
+           const IF = this._extend && this._extend.minimum || new KF.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             sF = this._extend && this._extend.maximum || new KF.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+ ... (1220 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L134-L194` → after: `L5032-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5032-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L5032-L5399) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L134-L194)

```diff
-           const ss = (ss, xs, fs) => {
-               var Bs, Gs, Ys;
-               return null !== (Bs = null === (Gs = ds.frequencies[ss + Hj[0]]) || void 0 === Gs || null === (Ys = Gs[xs + Hj[1]]) || void 0 === Ys ? void 0 : Ys[fs + Hj[2]]) && void 0 !== Bs ? Bs : 0
-             },
-             fs = function(ss, ds, xs, fs) {
-               let Bs = 0,
-                 Gs = 1 / 0;
-               for (const Ns of [0, 1, 2]) {
-                 if (0 === ds[Ns]) {
-                   if (ss[Ns] < 0 || ss[Ns] > xs[Ns]) return null;
-                   continue
-                 }
-                 const fs = (0 - ss[Ns]) / ds[Ns],
-                   Ys = (xs[Ns] - ss[Ns]) / ds[Ns];
-                 Bs = Math.max(Bs, Math.min(fs, Ys)), Gs = Math.min(Gs, Math.max(fs, Ys))
-               }
- ... (45 more removed lines; see GitHub link above)
+           const KF = IF.length;
+           let sF = !1;
+           if (FF) sF = !0;
+           else
+             for (const FF of this.dL) {
+               if (FF.indexStart + FF.indexCount > KF) {
+                 sF = !0;
+                 break
+               }
+               if (FF.verticesStart + FF.verticesCount > cF) {
+                 sF = !0;
+                 break
+               }
+             }
+           if (!sF) return this.dL[0]
+         }
+ ... (352 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L197-L291` → after: `L5413-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5413-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L5413-L5771) · [Before (L197-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L197-L291)

```diff
-           ds = function(ss, ds) {
-             const xs = new Bs.b(ss, !0, {
-                 stencil: !1
-               }, !0),
-               fs = new Gs.d(xs),
-               [ws, Ls, Vs] = us.S;
-             fs.clearColor = new Es.b(ws / 255, Ls / 255, Vs / 255, 1);
-             const Fs = new Ys.c("Heatmap3DCamera", qs.kK.Zero(), fs);
-             Fs.fov = ds, Fs.minZ = .05;
-             const is = new Xs.e("Heatmap3DLight", new qs.kK(.4, 1, -.6), fs);
-             is.diffuse = Es.Color3.White(), is.groundColor = Es.Color3.Black(), is.specular = Es.Color3.Black();
-             const Os = new rs.StandardMaterial("Heatmap3DCellMaterial", fs);
-             Os.diffuseColor = new Es.Color3(.4, .4, .4), Os.emissiveColor = new Es.Color3(.62, .62, .62), Os.specularColor = Es.Color3.Black();
-             const ps = (0, Ns.e)("Heatmap3DCells", {
-               size: 1
-             }, fs);
- ... (79 more removed lines; see GitHub link above)
+           TF.e._BindAttachmentsForEffect(sF, BF) && (!tF.backFaceCulling && tF.separateCullingPass && (sF.setState(!0, tF.zOffset, !1, !VF, tF.cullBackFaces, tF.stencil, tF.zOffsetUnits), this._processRendering(this, FF, BF, RF, bF, kF, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+         } finally {
+           TF.e._RestoreAttachments(sF)
+         }
+         this._internalMeshDataInfo._effectiveMaterial.unbind();
+         for (let fF = 0, MF = KF._afterRenderingMeshStage; fF < MF.length; fF++) {
+           MF[fF].action(this, FF, bF, BF)
+         }
+         return this._internalMeshDataInfo._onAfterRenderObservable && this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this), rF && (rF.maxZ = oF, KF.updateTransformMatrix(!0)), 2 !== KF.performancePriority || QF.isFrozen || this._freeze(), this
+       }
+       _renderRunFollower(FF, cF) {
+         const IF = this._scene,
+           KF = IF._engine;
+         if (KF.isWebGPU || FF._mesh !== this || 0 !== this.instances.length || this.render !== gF.prototype.render) return !1;
+         const sF = FF.Kz();
+         if (!sF || sF !== IF._cachedMaterial || void 0 === sF._canBindRunFollower) return !1;
+ ... (343 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L295-L315` → after: `L5775-L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5775-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L5775-L5811) · [Before (L295-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L295-L315)

```diff
-           for (let rs = 0; rs < ds.count; rs++) {
-             const ss = ds.values[rs],
-               Es = (0, us.w)(ss, xs, fs);
-             if (Es <= 0) continue;
-             const [qs, Ns, Ks] = (0, us.n)((0, us.J)(ss, xs)), ws = Es >= 1;
-             (ws ? Bs : Ys).push(ds.positions[3 * rs] + .5, ds.positions[3 * rs + 1] + .5, ds.positions[3 * rs + 2] + .5), (ws ? Gs : Xs).push(qs / 255, Ns / 255, Ks / 255, Es)
-           }
-           Ds(ss.cells, Float32Array.from(Bs), Float32Array.from(Gs), Gs.length / 4), ss.translucent = {
-             wL: Float32Array.from(Ys),
-             colours: Float32Array.from(Xs),
-             count: Xs.length / 4
-           }, ss.translucentSortedFrom = null, sj(ss), ss.needsRender = !0
-         }(ss, yj, xs, ys)
-       }), [yj, xs, ys]), (0, fs.useEffect)((() => {
-         const ss = qj.current;
-         null !== ss && function(ss, ds) {
- ... (5 more removed lines; see GitHub link above)
+           let BF, JF, SF, VF = KF.length;
+           sF && (JF = sF.length), AF && (SF = AF.length);
+           for (let FF = 0; FF < IF.length; FF += 3) {
+             YF[0] = IF[FF], YF[1] = IF[FF + 1], YF[2] = IF[FF + 2];
+             for (let FF = 0; FF < 3; FF++)
+               if (bF = YF[FF], oF = YF[(FF + 1) % 3], void 0 === zF[bF] && void 0 === zF[oF] ? (zF[bF] = [], zF[oF] = []) : (void 0 === zF[bF] && (zF[bF] = []), void 0 === zF[oF] && (zF[oF] = [])), void 0 === zF[bF][oF] && void 0 === zF[oF][bF]) {
+                 zF[bF][oF] = [], rF.x = (KF[3 * oF] - KF[3 * bF]) / uF, rF.y = (KF[3 * oF + 1] - KF[3 * bF + 1]) / uF, rF.z = (KF[3 * oF + 2] - KF[3 * bF + 2]) / uF, AF && (GF.x = (AF[3 * oF] - AF[3 * bF]) / uF, GF.y = (AF[3 * oF + 1] - AF[3 * bF + 1]) / uF, GF.z = (AF[3 * oF + 2 … [truncated]
+                 for (let FF = 1; FF < uF; FF++) zF[bF][oF].push(KF.length / 3), KF[VF++] = KF[3 * bF] + FF * rF.x, KF[VF++] = KF[3 * bF + 1] + FF * rF.y, KF[VF++] = KF[3 * bF + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * bF] + FF * GF.x, AF[SF++] = AF[3 * bF + 1] + FF * GF.y, AF[SF+ … [truncated]
+                 zF[bF][oF].push(oF), zF[oF][bF] = [], BF = zF[bF][oF].length;
+                 for (let FF = 0; FF < BF; FF++) zF[oF][bF][FF] = zF[bF][oF][BF - 1 - FF]
+               } iF[0][0] = IF[FF], iF[1][0] = zF[IF[FF]][IF[FF + 1]][1], iF[1][1] = zF[IF[FF]][IF[FF + 2]][1];
+             for (let cF = 2; cF < uF; cF++) {
+               iF[cF][0] = zF[IF[FF]][IF[FF + 1]][cF], iF[cF][cF] = zF[IF[FF]][IF[FF + 2]][cF], rF.x = (KF[3 * iF[cF][cF]] - KF[3 * iF[cF][0]]) / cF, rF.y = (KF[3 * iF[cF][cF] + 1] - KF[3 * iF[cF][0] + 1]) / cF, rF.z = (KF[3 * iF[cF][cF] + 2] - KF[3 * iF[cF][0] + 2]) / cF, AF && ( … [truncated]
+               for (let FF = 1; FF < cF; FF++) iF[cF][FF] = KF.length / 3, KF[VF++] = KF[3 * iF[cF][0]] + FF * rF.x, KF[VF++] = KF[3 * iF[cF][0] + 1] + FF * rF.y, KF[VF++] = KF[3 * iF[cF][0] + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * iF[cF][0]] + FF * GF.x, AF[SF++] = AF[3 * iF[cF … [truncated]
+             }
+             iF[uF] = zF[IF[FF + 1]][IF[FF + 2]], QF.push(iF[0][0], iF[1][0], iF[1][1]);
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L318-L443` → after: `L5820-L5906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5820-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L5820-L5906) · [Before (L318-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L318-L443)

```diff
-           if (null !== ds) {
-             const {
-               positions: ss,
-               colours: Gs,
-               count: Ys
-             } = ds.surface;
-             for (let ds = 0; ds < Ys; ds++) {
-               const Ys = [ss[3 * ds], ss[3 * ds + 1], ss[3 * ds + 2]];
-               [0, 1, 2].every((ss => Ys[ss] >= xs.min[ss] - Ts && Ys[ss] <= xs.max[ss] + Ts)) && (fs.push(Ys[0] - xs.min[0] + .5, Ys[1] - xs.min[1] + .5, Ys[2] - xs.min[2] + .5), Bs.push(Gs[3 * ds] / 255, Gs[3 * ds + 1] / 255, Gs[3 * ds + 2] / 255, 1))
-             }
-           }
-           Ds(ss.schematicBlocks, Float32Array.from(fs), Float32Array.from(Bs), Bs.length / 4), ss.needsRender = !0
-         }(ss, os, as)
-       }), [os, as]), (0, fs.useEffect)((() => {
-         const ss = qj.current;
-         null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = Sj, ss.needsRender = !0)
- ... (110 more removed lines; see GitHub link above)
+           let JF, SF = 0;
+           const VF = {};
+           let tF, RF;
+           for (let FF = 0; FF < IF.length; FF += 3) {
+             RF = [IF[FF], IF[FF + 1], IF[FF + 2]], JF = [];
+             for (let FF = 0; FF < 3; FF++) {
+               JF[FF] = "";
+               for (let cF = 0; cF < 3; cF++) Math.abs(KF[3 * RF[FF] + cF]) < 1e-8 && (KF[3 * RF[FF] + cF] = 0), JF[FF] += KF[3 * RF[FF] + cF] + "|"
+             }
+             if (JF[0] != JF[1] && JF[0] != JF[2] && JF[1] != JF[2])
+               for (let FF = 0; FF < 3; FF++) {
+                 if (tF = VF[JF[FF]], void 0 === tF) {
+                   VF[JF[FF]] = SF, tF = SF++;
+                   for (let cF = 0; cF < 3; cF++) oF.push(KF[3 * RF[FF] + cF]);
+                   if (null !== sF && void 0 !== sF)
+                     for (let cF = 0; cF < 4; cF++) kF.push(sF[4 * RF[FF] + cF]);
+ ... (71 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L445-L447` → after: `L5908-L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5908-L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L5908-L6303) · [Before (L445-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L445-L447)

```diff
-           })]
-         })]
-       })
+           }
+         }
+         if (this.material ? this.material.doNotSerialize || (FF.materialUniqueId = this.material.uniqueId, FF.materialId = this.material.id) : (this.material = null, FF.materialUniqueId = this._scene.defaultMaterial.uniqueId, FF.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+           const cF = this.getPhysicsImpostor?.();
+           cF && (FF.physicsMass = cF.getParam("Cu"), FF.physicsFriction = cF.getParam("friction"), FF.physicsRestitution = cF.getParam("Cu"), FF.physicsImpostor = cF.type)
+         }
+         this.metadata && (FF.metadata = this.metadata), 0 !== this.meshBlendingTag && (FF.meshBlendingTag = this.meshBlendingTag), FF.instances = [];
+         for (let IF = 0; IF < this.instances.length; IF++) {
+           const cF = this.instances[IF];
+           if (cF.doNotSerialize) continue;
+           const KF = {
+             name: cF.name,
+             id: cF.id,
+             isEnabled: cF.isEnabled(!1),
+             isVisible: cF.isVisible,
+             rB: cF.rB,
+ ... (380 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L450-L490` → after: `L6326-L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6326-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6326-L6394) · [Before (L450-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L450-L490)

```diff
-     function ts(ss) {
-       let {
-         heading: ds,
-         pitch: xs,
-         onViewFrom: Bs,
-         onTurn: Gs,
-         onFlip: Ys
-       } = ss;
-       const {
-         t: Xs
-       } = (0, Vs.I)(), rs = (0, fs.useRef)(null), Es = dj({
-         heading: ds,
-         pitch: xs
-       }), qs = xj(ds), Ns = Ej(Es, qs), Ks = Is + Qs + 2, ws = ms.flatMap((ss => [1, -1].map((ds => {
-         const xs = Xj(ss.direction, ds);
-         return {
- ... (25 more removed lines; see GitHub link above)
+     function vF() {
+       WF || (WF = !0, (0, HF.i)("BABYLON.Mesh", gF))
+     }(KF = gF.prototype).FW ?? (KF.FW = (0, OF.h)("Mesh", "FW")), (sF = gF.prototype).simplify ?? (sF.simplify = (0, OF.h)("Mesh", "simplify")), (AF = gF.prototype).thinInstanceAdd ?? (AF.thinInstanceAdd = (0, OF.h)("Mesh", "thinInstanceAdd")), (uF = gF.prototype).thinInstanceAdd … [truncated]
+   },
+   43880: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => YF
+     });
+     var KF = IF(43459),
+       sF = IF(40071),
+       AF = IF(43592),
+       uF = IF(43351),
+       iF = IF(40184),
+       bF = IF(41720),
+       oF = IF(43467),
+       rF = IF(43872),
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L492-L557` → after: `L6396-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6396-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6396-L6874) · [Before (L492-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L492-L557)

```diff
-         },
-         onPointerMove: ss => {
-           const ds = rs.current;
-           if (null === ds || ds.pointerId !== ss.pointerId) return;
-           const xs = ss.clientX - ds.x,
-             fs = ss.clientY - ds.y;
-           ds.x = ss.clientX, ds.y = ss.clientY, ds.travel += Math.abs(xs) + Math.abs(fs), ds.travel >= ns && Gs(xs, fs)
-         },
-         onPointerUp: ss => {
-           const ds = rs.current;
-           rs.current = null, null === ds || ds.pointerId !== ss.pointerId || ds.travel >= ns || (null !== ds.side ? Bs(ds.side) : ds.isOnMiddle && Ys())
-         },
-         onPointerCancel: () => {
-           rs.current = null
-         },
-         children: [ws.map(((ss, ds) => {
- ... (50 more removed lines; see GitHub link above)
+         }
+         applyToMesh(FF, cF) {
+           return this._applyTo(FF, cF, !1), this
+         }
+         applyToGeometry(FF, cF) {
+           return this._applyTo(FF, cF, !1), this
+         }
+         updateMesh(FF) {
+           return this._update(FF), this
+         }
+         updateGeometry(FF) {
+           return this._update(FF), this
+         }* _applyToCoroutine(FF) {
+           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             IF = arguments.length > 2 ? arguments[2] : void 0;
+           if (this.positions && (FF.setVerticesData(AF.o.PositionKind, this.positions, cF), IF && (yield)), this.normals && (FF.setVerticesData(AF.o.NormalKind, this.normals, cF), IF && (yield)), this.tangents && (FF.setVerticesData(AF.o.TangentKind, this.tangents, cF), IF && (yi … [truncated]
+ ... (463 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L560-L582` → after: `L6877-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6877-L6878) · [Before (L560-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L560-L582)

```diff
-       var ds, xs, fs;
-       const {
-         chunkGridOrigin: Bs,
-         camera: Gs
-       } = ss;
-       if (null === Bs) return;
-       const Ys = [Gs.position.x, Gs.position.y, Gs.position.z],
-         Xs = [0, 2].map((ss => Math.floor((Ys[ss] + Bs[ss]) / Ls.e.SE))),
-         rs = ss.chunkGridCentre;
-       if (null !== rs && rs.every(((ss, ds) => ss === Xs[ds]))) return;
-       const Ns = null === (ds = null === (xs = ss.chunkGrid) || void 0 === xs ? void 0 : xs.isVisible) || void 0 === ds || ds;
-       null === (fs = ss.chunkGrid) || void 0 === fs || fs.dispose();
-       const [ws, Vs] = [0, 2].map(((ss, ds) => {
-         const xs = [];
-         for (let fs = Xs[ds] - Zs; fs <= Xs[ds] + Zs + 1; fs++) xs.push(fs * Ls.e.SE - Bs[ss]);
-         return xs
- ... (7 more removed lines; see GitHub link above)
+       const cF = FF.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
+       return cF instanceof Float32Array || cF instanceof Uint16Array
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L586-L616` → after: `L6882-L6888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6882-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6882-L6888) · [Before (L586-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L586-L616)

```diff
-       ss.sfs("matrix", function(ss, ds) {
-         const xs = new Float32Array(16 * ds);
-         for (let fs = 0; fs < ds; fs++) {
-           const ds = 16 * fs;
-           xs[ds] = 1, xs[ds + 5] = 1, xs[ds + 10] = 1, xs[ds + 12] = ss[3 * fs], xs[ds + 13] = ss[3 * fs + 1], xs[ds + 14] = ss[3 * fs + 2], xs[ds + 15] = 1
-         }
-         return xs
-       }(ds, fs), 16, !0), ss.sfs("color", xs, 4, !0), ss.isVisible = fs > 0
-     }
- 
-     function sj(ss) {
-       const {
-         camera: ds,
-         translucent: xs
-       } = ss, fs = [ds.position.x, ds.position.y, ds.position.z], Bs = ss.translucentSortedFrom;
-       if (null !== Bs && Math.hypot(fs[0] - Bs[0], fs[1] - Bs[1], fs[2] - Bs[2]) < ys) return;
- ... (15 more removed lines; see GitHub link above)
+       IF.RIF(Number.POSITIVE_INFINITY), KF.RIF(Number.NEGATIVE_INFINITY);
+       for (let sF = 0; sF < 3 * cF; sF += 3) {
+         const cF = FF[sF],
+           AF = FF[sF + 1],
+           uF = FF[sF + 2];
+         cF < IF.x && (IF.x = cF), AF < IF.y && (IF.y = AF), uF < IF.z && (IF.z = uF), cF > KF.x && (KF.x = cF), AF > KF.y && (KF.y = AF), uF > KF.z && (KF.z = uF)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L619-L624` → after: `L6891-L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6891-L6892) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L619-L624)

```diff
-     function jj(ss, ds) {
-       const xs = (xs, fs, Bs) => new qs.kK(0 === xs ? ss[0] : ds[0], 0 === fs ? ss[1] : ds[1], 0 === Bs ? ss[2] : ds[2]),
-         fs = [];
-       for (const Bs of [0, 1])
-         for (const ss of [0, 1]) fs.push([xs(0, Bs, ss), xs(1, Bs, ss)], [xs(Bs, 0, ss), xs(Bs, 1, ss)], [xs(Bs, ss, 0), xs(Bs, ss, 1)]);
-       return fs
+     function GF(FF, cF, IF) {
+       IF && (FF.x -= FF.x * IF.x + IF.y, FF.y -= FF.y * IF.x + IF.y, FF.z -= FF.z * IF.x + IF.y, cF.x += cF.x * IF.x + IF.y, cF.y += cF.y * IF.x + IF.y, cF.z += cF.z * IF.x + IF.y)
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L627-L628` → after: `L6895-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6895-L6900) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L627-L628)

```diff
-     function dj(ss) {
-       return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
+     function kF(FF, cF, IF, sF, AF) {
+       const uF = KF.l.vY[7],
+         iF = KF.l.vY[8];
+       for (let bF = 0; bF < 2; ++bF)
+         for (let oF = 0; oF < 2; ++oF)
+           for (let rF = 0; rF < 2; ++rF) uF.set(bF ? cF.x : FF.x, oF ? cF.y : FF.y, rF ? cF.z : FF.z), KF.o.TransformCoordinatesToRef(uF, IF, iF), sF.minimizeInPlace(iF), AF.maximizeInPlace(iF)
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L631-L632` → after: `L6903-L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L6903-L6905) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L631-L632)

```diff
-     function xj(ss) {
-       return [Math.cos(ss), 0, -Math.sin(ss)]
+     function QF(FF, cF, IF, sF, AF) {
+       const uF = KF.l.vY[7];
+       for (let iF = 0; iF < 3 * cF; iF += 3) KF.o.TransformCoordinatesFromFloatsToRef(FF[iF], FF[iF + 1], FF[iF + 2], IF, uF), sF.minimizeInPlace(uF), AF.maximizeInPlace(uF)
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L636-L657` → after: `L7675-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7675-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7675-L7682) · [Before (L636-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L636-L657)

```diff
-       let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: as,
-         pitch: ls
-       };
-       const Bs = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
-         Gs = dj(fs),
-         Ys = xj(fs.heading),
-         Xs = Ej(Gs, Ys),
-         rs = Math.tan(xs / 2),
-         Es = rs * ds;
-       let qs = 1;
-       for (const Ns of [-Bs[0] / 2, Bs[0] / 2])
-         for (const ss of [-Bs[1] / 2, Bs[1] / 2])
-           for (const ds of [-Bs[2] / 2, Bs[2] / 2]) {
-             const xs = [Ns, ss, ds],
-               fs = rj(xs, Gs);
- ... (6 more removed lines; see GitHub link above)
+       const KF = oF.b.Parse((() => new zF(FF.name, cF)), FF, cF, IF);
+       if (FF.localMatrix ? KF.setPreTransformMatrix(GF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && KF.setPivotMatrix(GF.e.FromArray(FF.pivotMatrix)), KF.pR(FF.isEnabled), KF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (KF._waitingParentId = FF.parentId),  … [truncated]
+         for (let cF = 0; cF < FF.animations.length; cF++) {
+           const IF = FF.animations[cF],
+             sF = (0, QF.e)("BABYLON.Animation");
+           sF && KF.animations.push(sF.Parse(IF))
+         }
+         kF.c.ParseAnimationRanges(KF, FF, cF)
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L662-L669` → after: `L7694-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7694-L7700) · [Before (L662-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L662-L669)

```diff
-       const fs = Gj(ss),
-         Bs = Gj(xs),
-         Gs = Yj(ss.position, Xj(ds, -1)),
-         Ys = [0, 1, 2].reduce(((ss, ds) => Yj(ss, Xj(Bs[ds], rj(Gs, fs[ds])))), [0, 0, 0]);
-       return {
-         position: Yj(ds, Ys),
-         heading: xs.heading,
-         pitch: xs.pitch
+       try {
+         const KF = FF.next();
+         KF.done ? cF(KF) : KF.value ? KF.value.then((() => {
+           KF.value = void 0, cF(KF)
+         }), IF) : cF(KF)
+       } catch (KF) {
+         IF(KF)
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L673-L680` → after: `L7704-L7711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7704-L7711) · [Before (L673-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L673-L680)

```diff
-     function Bj(ss) {
-       return Xj(Yj(ss.min, ss.max), .5)
-     }
- 
-     function Gj(ss) {
-       const ds = dj(ss),
-         xs = xj(ss.heading);
-       return [ds, xs, Ej(ds, xs)]
+     function sF() {
+       let FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
+       return (IF, sF, AF) => {
+         const uF = performance.now();
+         void 0 === FF || uF - FF > cF ? (FF = uF, setTimeout((() => {
+           KF(IF, sF, AF)
+         }), 0)) : KF(IF, sF, AF)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L683-L684` → after: `L7714-L7724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7714-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7714-L7724) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L683-L684)

```diff
-     function Yj(ss, ds) {
-       return [ss[0] + ds[0], ss[1] + ds[1], ss[2] + ds[2]]
+     function AF(FF, cF, IF, KF, sF) {
+       const AF = () => {
+         let uF;
+         const iF = FF => {
+           FF.done ? IF(FF.value) : void 0 === uF ? uF = !0 : AF()
+         };
+         do {
+           uF = void 0, sF && sF.aborted ? KF(new Error("Aborted")) : cF(FF, iF, KF), void 0 === uF && (uF = !1)
+         } while (uF)
+       };
+       AF()
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L688` → after: `L7728-L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7728-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7728-L7731) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L688)

```diff
-       return [ss[0] * ds, ss[1] * ds, ss[2] * ds]
+       let IF;
+       return AF(FF, KF, (FF => IF = FF), (FF => {
+         throw FF
+       }), cF), IF
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L690-L692` → after: `L7733-L7736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7733-L7736) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L690-L692)

```diff
- 
-     function rj(ss, ds) {
-       return ss[0] * ds[0] + ss[1] * ds[1] + ss[2] * ds[2]
+     async function iF(FF, cF, IF) {
+       return await new Promise(((KF, sF) => {
+         AF(FF, cF, KF, sF, IF)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L696` → after: `L7740-L7742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/312.js#L7740-L7742) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/312.js#L696)

```diff
-       return [ss[1] * ds[2] - ss[2] * ds[1], ss[2] * ds[0] - ss[0] * ds[2], ss[0] * ds[1] - ss[1] * ds[0]]
+       return function() {
+         return uF(FF(...arguments), cF)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (606 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4-L3500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4-L3500) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   43928: (ss, ds, xs) => {
+   43592: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => iF,
+       i: () => zF,
+       l: () => oF,
+       o: () => bF
+     });
+     var KF = IF(43393),
+       sF = IF(41720),
+       AF = IF(43527),
+       uF = IF(43439);
+     class iF {
+       get Ix() {
+         return this._isDisposed
+       }
+       constructor(FF, cF, IF) {
+ ... (3481 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L21` → after: `L4148-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4148-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4148-L4233) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L9-L21)

```diff
-     var fs = xs(43720),
-       Bs = xs(43723),
-       Gs = xs(43834),
-       Ys = xs(40298),
-       Xs = xs(40273),
-       rs = xs(43930),
-       Es = xs(42004),
-       qs = xs(40317),
-       Ns = xs(43610),
-       Ks = xs(41336),
-       ws = xs(40990),
-       Ls = xs(43683),
-       Vs = xs(43740);
+     var KF = IF(43459),
+       sF = IF(43467),
+       AF = IF(40097),
+       uF = IF(40184),
+       iF = IF(40104),
+       bF = IF(40071);
+     const oF = [
+         [0, .18006, .26352, -.24341],
+         [10, .18066, .26589, -.25479],
+         [20, .18133, .26846, -.26876],
+         [30, .18208, .27119, -.28539],
+         [40, .18293, .27407, -.3047],
+         [50, .18388, .27709, -.32675],
+         [60, .18494, .28021, -.35156],
+         [70, .18611, .28342, -.37915],
+         [80, .1874, .28668, -.40955],
+ ... (70 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L24-L25` → after: `L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4236) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L24-L25)

```diff
-       let ds, xs, qs, Fs, is, Os, ps, us, gs, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts = rs.e,
-         ys = [],
+       let cF, IF, AF, iF, bF, oF, rF, GF, kF, QF, YF, zF, BF = [],
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L50-L58` → after: `L4260-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4260-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4260-L4262) · [Before (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L50-L58)

```diff
-       return ss = class extends Ts {
-         get position() {
-           return this._position
-         }
-         set position(ss) {
-           this._position = ss
-         }
-         set upVector(ss) {
-           this._upVector = ss
+       return FF = class {
+         constructor() {
+           this._dirty = !0, this._tempColor = new uF.e(0, 0, 0, 0), this._globalCurve = new uF.e(0, 0, 0, 0), this._highlightsCurve = new uF.e(0, 0, 0, 0), this._midtonesCurve = new uF.e(0, 0, 0, 0), this._shadowsCurve = new uF.e(0, 0, 0, 0), this._positiveCurve = new uF.e(0, 0,  … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L60-L61` → after: `L4264-L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4264-L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4264-L4265) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L60-L61)

```diff
-         get upVector() {
-           return this._upVector
+         get globalHue() {
+           return this._globalHue
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L63-L71` → after: `L4267-L4268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4267-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4267-L4268) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L63-L71)

```diff
-         get screenArea() {
-           let ds, xs;
-           if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (xs = 2 * this.minZ * Math.tan(this.fov / 2), ds = this.IK().getAspectRatio(this) * xs) : (ds = 2 * this.minZ * Math.tan(this.fov / 2), xs = ds / this.IK().getAspectRatio(this));
-           else {
-             const ss = this.IK().getRenderWidth() / 2,
-               fs = this.IK().getRenderHeight() / 2;
-             ds = (this.orthoRight ?? ss) - (this.orthoLeft ?? -ss), xs = (this.orthoTop ?? fs) - (this.orthoBottom ?? -fs)
-           }
-           return ds * xs
+         set globalHue(FF) {
+           this._globalHue = FF, this._dirty = !0
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L73-L75` → after: `L4270-L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4270-L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4270-L4271) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L73-L75)

```diff
-         set orthoLeft(ss) {
-           this._orthoLeft = ss;
-           for (const ds of this._rigCameras) ds.orthoLeft = ss
+         get globalDensity() {
+           return this._globalDensity
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L77-L78` → after: `L4273-L4274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4273-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4273-L4274) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L77-L78)

```diff
-         get orthoLeft() {
-           return this._orthoLeft
+         set globalDensity(FF) {
+           this._globalDensity = FF, this._dirty = !0
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L80-L82` → after: `L4276-L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4276-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4276-L4277) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L80-L82)

```diff
-         set orthoRight(ss) {
-           this._orthoRight = ss;
-           for (const ds of this._rigCameras) ds.orthoRight = ss
+         get globalSaturation() {
+           return this._globalSaturation
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L84-L85` → after: `L4279-L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4279-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4279-L4280) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L84-L85)

```diff
-         get orthoRight() {
-           return this._orthoRight
+         set globalSaturation(FF) {
+           this._globalSaturation = FF, this._dirty = !0
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L87-L89` → after: `L4282-L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4282-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4282-L4283) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L87-L89)

```diff
-         set orthoBottom(ss) {
-           this._orthoBottom = ss;
-           for (const ds of this._rigCameras) ds.orthoBottom = ss
+         get globalExposure() {
+           return this._globalExposure
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L91-L92` → after: `L4285-L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4285-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4285-L4286) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L91-L92)

```diff
-         get orthoBottom() {
-           return this._orthoBottom
+         set globalExposure(FF) {
+           this._globalExposure = FF, this._dirty = !0
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L94-L96` → after: `L4288-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4288-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4288-L4289) · [Before (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L94-L96)

```diff
-         set orthoTop(ss) {
-           this._orthoTop = ss;
-           for (const ds of this._rigCameras) ds.orthoTop = ss
+         get highlightsHue() {
+           return this._highlightsHue
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L98-L99` → after: `L4291-L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4291-L4292) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L98-L99)

```diff
-         get orthoTop() {
-           return this._orthoTop
+         set highlightsHue(FF) {
+           this._highlightsHue = FF, this._dirty = !0
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L101-L103` → after: `L4294-L4295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4294-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4294-L4295) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L101-L103)

```diff
-         setFocalLength(ss) {
-           let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
-           this.fov = 2 * Math.atan(ds / (2 * ss))
+         get highlightsDensity() {
+           return this._highlightsDensity
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L105-L106` → after: `L4297-L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4297-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4297-L4298) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L105-L106)

```diff
-         get inertia() {
-           return this._baseInertia
+         set highlightsDensity(FF) {
+           this._highlightsDensity = FF, this._dirty = !0
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L108-L109` → after: `L4300-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4300-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4300-L4301) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L108-L109)

```diff
-         set inertia(ss) {
-           this._baseInertia = ss
+         get highlightsSaturation() {
+           return this._highlightsSaturation
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L111-L113` → after: `L4303-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4303-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4303-L4304) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L111-L113)

```diff
-         set mode(ss) {
-           this._mode = ss;
-           for (const ds of this._rigCameras) ds.mode = ss
+         set highlightsSaturation(FF) {
+           this._highlightsSaturation = FF, this._dirty = !0
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L115-L116` → after: `L4306-L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4306-L4307) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L115-L116)

```diff
-         get mode() {
-           return this._mode
+         get highlightsExposure() {
+           return this._highlightsExposure
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L118-L119` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4309-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4309-L4310) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L118-L119)

```diff
-         get hasMoved() {
-           return this._hasMoved
+         set highlightsExposure(FF) {
+           this._highlightsExposure = FF, this._dirty = !0
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L121-L123` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4312-L4313) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L121-L123)

```diff
-         constructor(ds, xs, Bs) {
-           let rs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-           (0, Ls.c)(), super(ds, Bs, !1), this.inputs = (0, fs.l)(this, ys), this._position = (0, fs.l)(this, Zs, Xs.o.Zero()), this._upVector = ((0, fs.l)(this, Cs), (0, fs.l)(this, As, Xs.o.Up())), this.oblique = ((0, fs.l)(this, zs), null), this._orthoLeft = null, this._orthoR … [truncated]
+         get midtonesHue() {
+           return this._midtonesHue
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L125-L126` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4315-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4315-L4316) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L125-L126)

```diff
-         storeState() {
-           return this._stateStored = !0, this._storedFov = this.fov, this
+         set midtonesHue(FF) {
+           this._midtonesHue = FF, this._dirty = !0
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L128-L129` → after: `L4318-L4319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4318-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4318-L4319) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L128-L129)

```diff
-         hasStateStored() {
-           return !!this._stateStored
+         get midtonesDensity() {
+           return this._midtonesDensity
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L131-L132` → after: `L4321-L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4321-L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4321-L4322) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L131-L132)

```diff
-         _restoreStateValues() {
-           return !!this._stateStored && (this.fov = this._storedFov, !0)
+         set midtonesDensity(FF) {
+           this._midtonesDensity = FF, this._dirty = !0
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L134-L135` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4324-L4325) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L134-L135)

```diff
-         restoreState() {
-           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
+         get midtonesSaturation() {
+           return this._midtonesSaturation
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L137-L138` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4327-L4328) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L137-L138)

```diff
-         getClassName() {
-           return "VV"
+         set midtonesSaturation(FF) {
+           this._midtonesSaturation = FF, this._dirty = !0
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L140-L144` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4330-L4331) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L140-L144)

```diff
-         toString(ss) {
-           let ds = "Name: " + this.name;
-           if (ds += ", type: " + this.getClassName(), this.animations)
-             for (let xs = 0; xs < this.animations.length; xs++) ds += ", animation[0]: " + this.animations[xs].toString(ss);
-           return ds
+         get midtonesExposure() {
+           return this._midtonesExposure
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L146-L148` → after: `L4333-L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4333-L4334) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L146-L148)

```diff
-         applyVerticalCorrection() {
-           const ss = this.absoluteRotation.toEulerAngles();
-           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -ss.x : ss.x
+         set midtonesExposure(FF) {
+           this._midtonesExposure = FF, this._dirty = !0
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L150-L151` → after: `L4336-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4336-L4337) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L150-L151)

```diff
-         get globalPosition() {
-           return this._globalPosition
+         get shadowsHue() {
+           return this._shadowsHue
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L153-L154` → after: `L4339-L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4339-L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4339-L4340) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L153-L154)

```diff
-         getActiveMeshes() {
-           return this._activeMeshes
+         set shadowsHue(FF) {
+           this._shadowsHue = FF, this._dirty = !0
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L156-L157` → after: `L4342-L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4342-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4342-L4343) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L156-L157)

```diff
-         isActiveMesh(ss) {
-           return -1 !== this._activeMeshes.indexOf(ss)
+         get shadowsDensity() {
+           return this._shadowsDensity
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L159-L252` → after: `L4345-L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4345-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4345-L4346) · [Before (L159-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L159-L252)

```diff
-         isReady() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (ss)
-             for (const ds of this._postProcesses)
-               if (ds && !ds.isReady()) return !1;
-           return super.isReady(ss)
-         }
-         _initCache() {
-           super._initCache(), this._cache.position = new Xs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Xs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
-         }
-         _updateCache(ss) {
-           ss || super._updateCache(), this._cache.position.Xk(this.position), this._cache.upVector.Xk(this.upVector)
-         }
-         _isSynchronized() {
-           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
-         }
- ... (78 more removed lines; see GitHub link above)
+         set shadowsDensity(FF) {
+           this._shadowsDensity = FF, this._dirty = !0
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L254-L255` → after: `L4348-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4348-L4349) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L254-L255)

```diff
-         getTransformationMatrix() {
-           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
+         get shadowsSaturation() {
+           return this._shadowsSaturation
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L257-L258` → after: `L4351-L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4351-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4351-L4352) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L257-L258)

```diff
-         _computeObliqueDistance(ss) {
-           return (this.radius || (this.target ? Xs.o.Distance(this.position, this.target) : this.position.length())) + ss
+         set shadowsSaturation(FF) {
+           this._shadowsSaturation = FF, this._dirty = !0
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L260-L261` → after: `L4354-L4355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4354-L4355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4354-L4355) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L260-L261)

```diff
-         _updateFrustumPlanes() {
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? ws.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = ws.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+         get shadowsExposure() {
+           return this._shadowsExposure
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L263-L270` → after: `L4357-L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4357-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4357-L4358) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L263-L270)

```diff
-         isInFrustum(ss) {
-           let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._updateFrustumPlanes(), ds && this.rigCameras.length > 0) {
-             let ds = !1;
-             for (const xs of this.rigCameras) xs._updateFrustumPlanes(), ds = ds || ss.isInFrustum(xs._frustumPlanes);
-             return ds
-           }
-           return ss.isInFrustum(this._frustumPlanes)
+         set shadowsExposure(FF) {
+           this._shadowsExposure = FF, this._dirty = !0
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L272-L273` → after: `L4360-L4361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4360-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4360-L4361) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L272-L273)

```diff
-         isCompletelyInFrustum(ss) {
-           return this._updateFrustumPlanes(), ss.isCompletelyInFrustum(this._frustumPlanes)
+         getClassName() {
+           return "ColorCurves"
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L275-L276` → after: `L4363-L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4363-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4363-L4364) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L275-L276)

```diff
-         getForwardRay() {
-           throw (0, Ns.h)("Ray")
+         _getColorGradingDataToRef(cF, IF, KF, sF, AF) {
+           null != cF && (cF = FF._Clamp(cF, 0, 360), IF = FF._Clamp(IF, -100, 100), KF = FF._Clamp(KF, -100, 100), sF = FF._Clamp(sF, -100, 100), IF = FF._ApplyColorGradingSliderNonlinear(IF), IF *= .5, sF = FF._ApplyColorGradingSliderNonlinear(sF), IF < 0 && (IF *= -1, cF = (cF  … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L278-L279` → after: `L4366-L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4366-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4366-L4369) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L278-L279)

```diff
-         getForwardRayToRef(ss) {
-           throw (0, Ns.h)("Ray")
+         static _ApplyColorGradingSliderNonlinear(FF) {
+           FF /= 100;
+           let cF = Math.abs(FF);
+           return cF = Math.pow(cF, 2), FF < 0 && (cF *= -1), cF *= 100, cF
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L281-L292` → after: `L4371-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4371-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4371-L4375) · [Before (L281-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L281-L292)

```diff
-         dispose(ds) {
-           let xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.x_().stopAnimation(this), this.x_().removeCamera … [truncated]
-             const ss = this._rigCameras.pop();
-             ss && ss.dispose()
-           }
-           if (this._parentContainer) {
-             const ss = this._parentContainer.cameras.indexOf(this);
-             ss > -1 && this._parentContainer.cameras.splice(ss, 1), this._parentContainer = null
-           }
-           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
-           else if (this.cameraRigMode !== ss.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+         static _FromHSBToRef(cF, IF, KF, sF) {
+           let AF = FF._Clamp(cF, 0, 360);
+           const uF = FF._Clamp(IF / 100, 0, 1),
+             iF = FF._Clamp(KF / 100, 0, 1);
+           if (0 === uF) sF.r = iF, sF.g = iF, sF.b = iF;
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L294-L332` → after: `L4377-L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4377-L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4377-L4400) · [Before (L294-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L294-L332)

```diff
-             let ss = this._postProcesses.length;
-             for (; --ss >= 0;) {
-               const ds = this._postProcesses[ss];
-               ds && ds.dispose(this)
-             }
-           }
-           let fs = this.customRenderTargets.length;
-           for (; --fs >= 0;) this.customRenderTargets[fs].dispose();
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.x_().IK().releaseRenderPassId(this.renderPassId), super.dispose(ds, xs)
-         }
-         get isLeftCamera() {
-           return this._isLeftCamera
-         }
-         get isRightCamera() {
-           return this._isRightCamera
-         }
- ... (23 more removed lines; see GitHub link above)
+             AF /= 60;
+             const FF = Math.floor(AF),
+               cF = AF - FF,
+               IF = iF * (1 - uF),
+               KF = iF * (1 - uF * cF),
+               bF = iF * (1 - uF * (1 - cF));
+             switch (FF) {
+               case 0:
+                 sF.r = iF, sF.g = bF, sF.b = IF;
+                 break;
+               case 1:
+                 sF.r = KF, sF.g = iF, sF.b = IF;
+                 break;
+               case 2:
+                 sF.r = IF, sF.g = iF, sF.b = bF;
+                 break;
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L337-L342` → after: `L4405-L4406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4405-L4406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4405-L4406) · [Before (L337-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L337-L342)

```diff
-         _setRigMode(ss) {}
-         _getVRProjectionMatrix() {
-           return Xs.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.IK().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
-         }
-         setCameraRigParameter(ss, ds) {
-           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[ss] = ds, "interaxialDistance" === ss && (this._cameraRigParams.stereoHalfAngle = ds / .0637 * (Math.PI / 180))
+         static _Clamp(FF, cF, IF) {
+           return Math.min(Math.max(FF, cF), IF)
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L344-L349` → after: `L4408-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4408-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4408-L4409) · [Before (L344-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L344-L349)

```diff
-         createRigCamera(ss, ds) {
-           return null
-         }
-         _updateRigCameras() {
-           for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.Xk(this.upVector);
-           this.cameraRigMode === ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
+         clone() {
+           return RF.b.Clone((() => new FF), this)
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L353-L381` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4412) · [Before (L353-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L353-L381)

```diff
-           const ss = Vs.b.Serialize(this);
-           return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Vs.b.AppendSerializedAnimations(this, ss), ss.pL = this.serializeAnimationRanges(), ss.isEnabled = this.isEnab … [truncated]
-         }
-         clone(ds) {
-           let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const fs = Vs.b.Clone(ss.GetConstructorFromName(this.getClassName(), ds, this.x_(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
-           return fs.name = ds, fs.parent = xs, this.onClonedObservable.notifyObservers(fs), fs
-         }
-         Gds(ss) {
-           const ds = Xs.o.Zero();
-           return this.getDirectionToRef(ss, ds), ds
-         }
-         get absoluteRotation() {
-           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
-         }
-         getDirectionToRef(ss, ds) {
- ... (13 more removed lines; see GitHub link above)
+           return RF.b.Serialize(this)
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L383-L385` → after: `L4414-L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4414-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4414-L4418) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L383-L385)

```diff
-         _calculateHandednessMultiplier() {
-           let ss = this.x_().useRightHandedSystem ? -1 : 1;
-           return this.parent && this.parent._getWorldMatrixDeterminant() < 0 && (ss *= -1), ss
+         _bind(FF) {
+           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "vCameraColorCurvePositive",
+             IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurveNeutral",
+             KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNegative";
+           this._dirty && (this._dirty = !1, this._getColorGradingDataToRef(this._globalHue, this._globalDensity, this._globalSaturation, this._globalExposure, this._globalCurve), this._getColorGradingDataToRef(this._highlightsHue, this._highlightsDensity, this._highlightsSaturati … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L388-L449` → after: `L4421-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4421-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4421-L4422) · [Before (L388-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L388-L449)

```diff
-         const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ts[Symbol.metadata] ?? null) : void 0;
-         ds = [(0, Bs.H)("position")], xs = [(0, Bs.H)("upVector")], qs = [(0, Bs.I)()], Fs = [(0, Bs.I)()], is = [(0, Bs.I)()], Os = [(0, Bs.I)()], ps = [(0, Bs.I)()], us = [(0, Bs.I)()], gs = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs … [truncated]
-           kind: "getter",
-           name: "orthoLeft",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "orthoLeft" in ss,
-             get: ss => ss.orthoLeft
-           },
-           metadata: Gs
-         }, null, ys), (0, fs.h)(ss, null, Fs, {
-           kind: "getter",
-           name: "orthoRight",
-           static: !1,
-           private: !1,
- ... (46 more removed lines; see GitHub link above)
+         const uF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         cF = [(0, sF.K)()], IF = [(0, sF.K)()], AF = [(0, sF.K)()], iF = [(0, sF.K)()], bF = [(0, sF.K)()], oF = [(0, sF.K)()], rF = [(0, sF.K)()], GF = [(0, sF.K)()], kF = [(0, sF.K)()], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], (0, KF.f)(null, null, cF, {
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L451` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4424) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L451)

```diff
-           name: "_position",
+           name: "_globalHue",
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L455-L456` → after: `L4428-L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4428-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4428-L4429) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L455-L456)

```diff
-             has: ss => "_position" in ss,
-             get: ss => ss._position,
+             has: FF => "_globalHue" in FF,
+             get: FF => FF._globalHue,
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L458` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4431) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L458)

```diff
-               ss._position = ds
+               FF._globalHue = cF
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L462` → after: `L4435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4435) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L462)

```diff
-         }, Zs, Cs), (0, fs.h)(null, null, xs, {
+         }, BF, JF), (0, KF.f)(null, null, IF, {
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L464` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4437) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L464)

```diff
-           name: "_upVector",
+           name: "_globalDensity",
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L468-L469` → after: `L4441-L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4441-L4442) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L468-L469)

```diff
-             has: ss => "_upVector" in ss,
-             get: ss => ss._upVector,
+             has: FF => "_globalDensity" in FF,
+             get: FF => FF._globalDensity,
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L471` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4444) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L471)

```diff
-               ss._upVector = ds
+               FF._globalDensity = cF
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L475` → after: `L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4448) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L475)

```diff
-         }, As, zs), (0, fs.h)(null, null, ps, {
+         }, SF, VF), (0, KF.f)(null, null, AF, {
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L477` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4450) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L477)

```diff
-           name: "fov",
+           name: "_globalSaturation",
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L481-L482` → after: `L4454-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4454-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4454-L4455) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L481-L482)

```diff
-             has: ss => "fov" in ss,
-             get: ss => ss.fov,
+             has: FF => "_globalSaturation" in FF,
+             get: FF => FF._globalSaturation,
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L484` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4457) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L484)

```diff
-               ss.fov = ds
+               FF._globalSaturation = cF
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L488` → after: `L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4461) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L488)

```diff
-         }, as, ls), (0, fs.h)(null, null, us, {
+         }, tF, fF), (0, KF.f)(null, null, iF, {
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L490` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4463) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L490)

```diff
-           name: "projectionPlaneTilt",
+           name: "_globalExposure",
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L494-L495` → after: `L4467-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4467-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4467-L4468) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L494-L495)

```diff
-             has: ss => "projectionPlaneTilt" in ss,
-             get: ss => ss.projectionPlaneTilt,
+             has: FF => "_globalExposure" in FF,
+             get: FF => FF._globalExposure,
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L497` → after: `L4470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4470) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L497)

```diff
-               ss.projectionPlaneTilt = ds
+               FF._globalExposure = cF
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L501` → after: `L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4474) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L501)

```diff
-         }, os, ms), (0, fs.h)(null, null, gs, {
+         }, MF, eF), (0, KF.f)(null, null, bF, {
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L503` → after: `L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4476) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L503)

```diff
-           name: "minZ",
+           name: "_highlightsHue",
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L507-L508` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4480-L4481) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L507-L508)

```diff
-             has: ss => "minZ" in ss,
-             get: ss => ss.minZ,
+             has: FF => "_highlightsHue" in FF,
+             get: FF => FF._highlightsHue,
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L510` → after: `L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4483) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L510)

```diff
-               ss.minZ = ds
+               FF._highlightsHue = cF
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L514` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4487) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L514)

```diff
-         }, Is, Qs), (0, fs.h)(null, null, es, {
+         }, DF, LF), (0, KF.f)(null, null, oF, {
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L516` → after: `L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4489) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L516)

```diff
-           name: "maxZ",
+           name: "_highlightsDensity",
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L520-L521` → after: `L4493-L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4493-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4493-L4494) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L520-L521)

```diff
-             has: ss => "maxZ" in ss,
-             get: ss => ss.maxZ,
+             has: FF => "_highlightsDensity" in FF,
+             get: FF => FF._highlightsDensity,
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L523` → after: `L4496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4496) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L523)

```diff
-               ss.maxZ = ds
+               FF._highlightsDensity = cF
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L527` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4500) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L527)

```diff
-         }, ks, Ps), (0, fs.h)(null, null, bs, {
+         }, CF, xF), (0, KF.f)(null, null, rF, {
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L529` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4502) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L529)

```diff
-           name: "layerMask",
+           name: "_highlightsSaturation",
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L533-L534` → after: `L4506-L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4506-L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4506-L4507) · [Before (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L533-L534)

```diff
-             has: ss => "layerMask" in ss,
-             get: ss => ss.layerMask,
+             has: FF => "_highlightsSaturation" in FF,
+             get: FF => FF._highlightsSaturation,
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L536` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4509) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L536)

```diff
-               ss.layerMask = ds
+               FF._highlightsSaturation = cF
```

#### 74. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L540` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4513) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L540)

```diff
-         }, ns, Ms), (0, fs.h)(null, null, Ws, {
+         }, aF, qF), (0, KF.f)(null, null, GF, {
```

#### 75. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L542` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4515) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L542)

```diff
-           name: "fovMode",
+           name: "_highlightsExposure",
```

#### 76. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L546-L547` → after: `L4519-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4519-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4519-L4520) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L546-L547)

```diff
-             has: ss => "fovMode" in ss,
-             get: ss => ss.fovMode,
+             has: FF => "_highlightsExposure" in FF,
+             get: FF => FF._highlightsExposure,
```

#### 77. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L549` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4522) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L549)

```diff
-               ss.fovMode = ds
+               FF._highlightsExposure = cF
```

#### 78. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L553` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4526) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L553)

```diff
-         }, ts, hs), (0, fs.h)(null, null, cs, {
+         }, PF, TF), (0, KF.f)(null, null, kF, {
```

#### 79. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L555` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4528) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L555)

```diff
-           name: "cameraRigMode",
+           name: "_midtonesHue",
```

#### 80. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L559-L560` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4532-L4533) · [Before (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L559-L560)

```diff
-             has: ss => "cameraRigMode" in ss,
-             get: ss => ss.cameraRigMode,
+             has: FF => "_midtonesHue" in FF,
+             get: FF => FF._midtonesHue,
```

#### 81. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L562` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4535) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L562)

```diff
-               ss.cameraRigMode = ds
+               FF._midtonesHue = cF
```

#### 82. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L566` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4539) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L566)

```diff
-         }, Ds, sj), (0, fs.h)(null, null, Hs, {
+         }, dF, XF), (0, KF.f)(null, null, QF, {
```

#### 83. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L568` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4541) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L568)

```diff
-           name: "interaxialDistance",
+           name: "_midtonesDensity",
```

#### 84. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L572-L573` → after: `L4545-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4545-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4545-L4546) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L572-L573)

```diff
-             has: ss => "interaxialDistance" in ss,
-             get: ss => ss.interaxialDistance,
+             has: FF => "_midtonesDensity" in FF,
+             get: FF => FF._midtonesDensity,
```

#### 85. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L575` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4548) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L575)

```diff
-               ss.interaxialDistance = ds
+               FF._midtonesDensity = cF
```

#### 86. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L579` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4552) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L579)

```diff
-         }, jj, dj), (0, fs.h)(null, null, vs, {
+         }, yF, lF), (0, KF.f)(null, null, YF, {
```

#### 87. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L581` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4554) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L581)

```diff
-           name: "isStereoscopicSideBySide",
+           name: "_midtonesSaturation",
```

#### 88. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L585-L586` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4558-L4559) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L585-L586)

```diff
-             has: ss => "isStereoscopicSideBySide" in ss,
-             get: ss => ss.isStereoscopicSideBySide,
+             has: FF => "_midtonesSaturation" in FF,
+             get: FF => FF._midtonesSaturation,
```

#### 89. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L588` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4561) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L588)

```diff
-               ss.isStereoscopicSideBySide = ds
+               FF._midtonesSaturation = cF
```

#### 90. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L592` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4565) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L592)

```diff
-         }, xj, fj), (0, fs.h)(null, null, Us, {
+         }, HF, OF), (0, KF.f)(null, null, zF, {
```

#### 91. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L594` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4567) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L594)

```diff
-           name: "ignoreCameraMaxZ",
+           name: "_midtonesExposure",
```

#### 92. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L598-L599` → after: `L4571-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4571-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4571-L4572) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L598-L599)

```diff
-             has: ss => "ignoreCameraMaxZ" in ss,
-             get: ss => ss.ignoreCameraMaxZ,
+             has: FF => "_midtonesExposure" in FF,
+             get: FF => FF._midtonesExposure,
```

#### 93. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L601` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4574) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L601)

```diff
-               ss.ignoreCameraMaxZ = ds
+               FF._midtonesExposure = cF
```

#### 94. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L611-L613` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4584) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L611-L613)

```diff
-       })(), ss._CreateDefaultParsedCamera = (ss, ds) => {
-         throw (0, Ns.h)("UniversalCamera")
-       }, ss.PERSPECTIVE_CAMERA = 0, ss.ORTHOGRAPHIC_CAMERA = 1, ss.FOVMODE_VERTICAL_FIXED = 0, ss.FOVMODE_HORIZONTAL_FIXED = 1, ss.RIG_MODE_NONE = 0, ss.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, ss.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
+       })(), FF.PrepareUniforms = pF.e, FF
```

#### 95. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L617-L809` → after: `L4588-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4588-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4588-L4591) · [Before (L617-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L617-L809)

```diff
-       const xs = ss.type,
-         fs = Fs.GetConstructorFromName(xs, ss.name, ds, ss.interaxial_distance, ss.isStereoscopicSideBySide),
-         Bs = Vs.b.Parse(fs, ss, ds);
-       if (void 0 !== ss.parentId && (Bs._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (Bs._waitingParentInstanceIndex = ss.parentInstanceIndex), Bs.inputs && (Bs.inputs.parse(ss), Bs._setupInputs()), ss.upVector && (Bs.upVector = Xs.o.FromArray(ss.upVector … [truncated]
-         const ds = ss.interaxial_distance ? {
-           interaxialDistance: ss.interaxial_distance
-         } : {};
-         Bs.setCameraRigMode(ss.cameraRigMode, ds)
-       }
-       if (ss.animations) {
-         for (let ds = 0; ds < ss.animations.length; ds++) {
-           const xs = ss.animations[ds],
-             fs = (0, qs.c)("BABYLON.Animation");
-           fs && Bs.animations.push(fs.Parse(xs))
-         }
-         rs.e.ParseAnimationRanges(Bs, ss, ds)
- ... (177 more removed lines; see GitHub link above)
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "vCameraColorCurvePositive",
+         KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "vCameraColorCurveNeutral",
+         sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "vCameraColorCurveNegative";
+       FF._bind(cF, IF, KF, sF)
```

#### 96. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L811-L857` → after: `L4593-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4593-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4593-L4595) · [Before (L811-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L811-L857)

```diff
-   },
-   43923: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => is,
-       h: () => Vs
-     });
-     var fs = xs(43720),
-       Bs = xs(43723),
-       Gs = xs(43928),
-       Ys = xs(40273),
-       Xs = xs(40277),
-       rs = xs(43935),
-       Es = xs(43930),
-       qs = xs(43944),
-       Ns = xs(43949);
-     class Ks extends qs.b {
- ... (31 more removed lines; see GitHub link above)
+     var eF = IF(43402),
+       DF = IF(43582),
+       LF = IF(40111);
```

#### 97. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L860` → after: `L4598-L4645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4598-L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4598-L4645) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L860)

```diff
-         let ds, xs, Es, qs, Ns = Gs.b,
+         let cF, IF, oF, QF, YF, zF, JF, pF, LF, CF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF, hF, mF, nF, ZF, jF, NF, wF = [],
+           EF = [],
+           gF = [],
+           WF = [],
+           vF = [],
+           Fc = [],
+           cc = [],
+           Ic = [],
+           Kc = [],
+           sc = [],
+           Ac = [],
+           uc = [],
+           ic = [],
+           bc = [],
+           oc = [],
+           rc = [],
+ ... (32 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L869-L955` → after: `L4654-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4654-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4654-L4753) · [Before (L869-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L869-L955)

```diff
-         return ss = class extends Ns {
-           get inertia() {
-             return this._targetInertia
-           }
-           set inertia(ss) {
-             this._targetInertia = ss, this.movement && (this.movement.panInertia = ss, this.movement.rotationInertia = ss)
-           }
-           constructor(ss, ds, xs) {
-             super(ss, ds, xs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ys.o(0, 0, 0), this.cameraRotation = new Ys.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, fs.l)(this, Vs, !1), this.rotation =  … [truncated]
-           }
-           getFrontPosition(ss) {
-             this.getWorldMatrix();
-             const ds = Ys.k.kK[0],
-               xs = Ys.k.kK[1];
-             return xs.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(xs, ds), ds.scaleInPlace(ss), this.globalPosition.add(ds)
-           }
- ... (71 more removed lines; see GitHub link above)
+         return FF = class {
+           constructor() {
+             this.colorCurves = (0, KF.h)(this, wF, new fF), this._colorCurvesEnabled = ((0, KF.h)(this, EF), (0, KF.h)(this, gF, !1)), this._colorGradingTexture = ((0, KF.h)(this, WF), (0, KF.h)(this, vF, void 0)), this._colorGradingEnabled = ((0, KF.h)(this, Fc), (0, KF.h)(this, … [truncated]
+           }
+           get colorCurvesEnabled() {
+             return this._colorCurvesEnabled
+           }
+           set colorCurvesEnabled(FF) {
+             this._colorCurvesEnabled !== FF && (this._colorCurvesEnabled = FF, this._updateParameters())
+           }
+           get colorGradingTexture() {
+             return this._colorGradingTexture
+           }
+           set colorGradingTexture(FF) {
+             this._colorGradingTexture !== FF && (this._colorGradingTexture = FF, this._updateParameters())
+           }
+ ... (84 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L957-L958` → after: `L4755-L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4755-L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4755-L4756) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L957-L958)

```diff
-           _updateCameraRotationMatrix() {
-             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ys.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           get vignetteEnabled() {
+             return this._vignetteEnabled
```

#### 100. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L960-L961` → after: `L4758-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4758-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4758-L4759) · [Before (L960-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L960-L961)

```diff
-           _rotateUpVectorWithCameraRotationMatrix() {
-             return Ys.o.TransformNormalToRef(Ys.o.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           set vignetteEnabled(FF) {
+             this._vignetteEnabled !== FF && (this._vignetteEnabled = FF, this._updateParameters())
```

#### 101. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L963-L964` → after: `L4761-L4762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4761-L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4761-L4762) · [Before (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L963-L964)

```diff
-           _getViewMatrix() {
-             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+           get ditheringEnabled() {
+             return this._ditheringEnabled
```

#### 102. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L966-L970` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4764-L4765) · [Before (L966-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L966-L970)

```diff
-           _computeViewMatrix(ss, ds, xs) {
-             if (this.x_().useRightHandedSystem ? Ys.d.LookAtRHToRef(ss, ds, xs, this._viewMatrix) : Ys.d.LookAtLHToRef(ss, ds, xs, this._viewMatrix), this.parent) {
-               const ss = this.parent.getWorldMatrix();
-               this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ss, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
-             }
+           set ditheringEnabled(FF) {
+             this._ditheringEnabled !== FF && (this._ditheringEnabled = FF, this._updateParameters())
```

#### 103. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L972-L991` → after: `L4767-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4767-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4767-L4825) · [Before (L972-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L972-L991)

```diff
-           createRigCamera(ds, xs) {
-             if (this.cameraRigMode !== Gs.b.RIG_MODE_NONE) {
-               const xs = new ss(ds, this.position.clone(), this.x_());
-               return xs.isRigCamera = !0, xs.rigParent = this, this.cameraRigMode === Gs.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ys.f), xs._cameraRigParams = {}, xs.rotationQuaternion = new Ys.f), xs.mode = this.mode, xs.orthoLeft = this.orthoL … [truncated]
-             }
-             return null
-           }
-           _updateRigCameras() {
-             const ss = this._rigCameras[0],
-               ds = this._rigCameras[1];
-             switch (this.computeWorldMatrix(), this.cameraRigMode) {
-               case Gs.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case Gs.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-               case Gs.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case Gs.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
- ... (4 more removed lines; see GitHub link above)
+           get ditheringIntensity() {
+             return this._ditheringIntensity
+           }
+           set ditheringIntensity(FF) {
+             this._ditheringIntensity !== FF && (this._ditheringIntensity = FF, this._updateParameters())
+           }
+           get skipFinalColorClamp() {
+             return this._skipFinalColorClamp
+           }
+           set skipFinalColorClamp(FF) {
+             this._skipFinalColorClamp !== FF && (this._skipFinalColorClamp = FF, this._updateParameters())
+           }
+           get applyByPostProcess() {
+             return this._applyByPostProcess
+           }
+           set applyByPostProcess(FF) {
+ ... (43 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L996` → after: `L4828-L4832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4828-L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4828-L4832) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L996)

```diff
-             super._updateRigCameras()
+             if (FF.setFloat("exposureLinear", this.exposure), FF.setFloat("contrast", this.contrast), this.colorGradingTexture) {
+               FF.setTexture("txColorTransform", this.colorGradingTexture);
+               const cF = this.colorGradingTexture.getSize().height;
+               FF.setFloat4("colorTransformSettings", (cF - 1) / cF, .5 / cF, cF, this.colorGradingTexture.level)
+             }
```

#### 105. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L998-L1001` → after: `L4834-L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4834-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4834-L4835) · [Before (L998-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L998-L1001)

```diff
-           _getRigCamPositionAndTarget(ds, xs) {
-             this.getTarget().subtractToRef(this.position, ss._TargetFocalPoint), ss._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
-             const fs = ss._TargetFocalPoint.addInPlace(this.position);
-             Ys.d.TranslationToRef(-fs.x, -fs.y, -fs.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ys.d.RotationAxis(xs.upVector, ds), ss._RigCamTransformMatrix), Ys.d.TranslationToRef(fs.x, fs.y, fs.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix … [truncated]
+           clone() {
+             return RF.b.Clone((() => new FF), this)
```

#### 106. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1003-L1004` → after: `L4837-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4837-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4837-L4844) · [Before (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1003-L1004)

```diff
-           getClassName() {
-             return "TargetCamera"
+           serialize() {
+             return RF.b.Serialize(this)
+           }
+           static get VIGNETTEMODE_MULTIPLY() {
+             return this._VIGNETTEMODE_MULTIPLY
+           }
+           static get VIGNETTEMODE_OPAQUE() {
+             return this._VIGNETTEMODE_OPAQUE
```

#### 107. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1007-L1008` → after: `L4847-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4847-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L4847-L5030) · [Before (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1007-L1008)

```diff
-           const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ns[Symbol.metadata] ?? null) : void 0;
-           ds = [(0, Bs.I)()], xs = [(0, Bs.H)()], Es = [(0, Bs.I)()], qs = [(0, Bs.u)("lockedTargetId")], (0, fs.h)(null, null, ds, {
+           const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           cF = [(0, sF.h)()], IF = [(0, sF.K)()], oF = [(0, sF.A)("colorGradingTexture")], QF = [(0, sF.K)()], YF = [(0, sF.K)()], zF = [(0, sF.K)()], JF = [(0, sF.K)()], pF = [(0, sF.K)()], LF = [(0, sF.K)()], CF = [(0, sF.K)()], xF = [(0, sF.K)()], aF = [(0, sF.K)()], qF = [(0, … [truncated]
+             kind: "field",
+             name: "colorCurves",
+             static: !1,
+             private: !1,
+             access: {
+               has: FF => "colorCurves" in FF,
+               get: FF => FF.colorCurves,
+               set: (FF, cF) => {
+                 FF.colorCurves = cF
+               }
+             },
+             metadata: AF
+           }, wF, EF), (0, KF.f)(null, null, IF, {
+             kind: "field",
+ ... (168 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1010` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5032) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1010)

```diff
-             name: "updateUpVectorFromRotation",
+             name: "vignetteCenterX",
```

#### 109. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1014-L1015` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5036-L5037) · [Before (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1014-L1015)

```diff
-               has: ss => "updateUpVectorFromRotation" in ss,
-               get: ss => ss.updateUpVectorFromRotation,
+               has: FF => "vignetteCenterX" in FF,
+               get: FF => FF.vignetteCenterX,
```

#### 110. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1017` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5039) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1017)

```diff
-                 ss.updateUpVectorFromRotation = ds
+                 FF.vignetteCenterX = cF
```

#### 111. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1021` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5043) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1021)

```diff
-           }, Vs, Fs), (0, fs.h)(null, null, xs, {
+           }, fc, Mc), (0, KF.f)(null, null, dF, {
```

#### 112. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1023` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5045) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1023)

```diff
-             name: "rotation",
+             name: "vignetteCenterY",
```

#### 113. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1027-L1028` → after: `L5049-L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5049-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5049-L5050) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1027-L1028)

```diff
-               has: ss => "rotation" in ss,
-               get: ss => ss.rotation,
+               has: FF => "vignetteCenterY" in FF,
+               get: FF => FF.vignetteCenterY,
```

#### 114. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1030` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5052) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1030)

```diff
-                 ss.rotation = ds
+                 FF.vignetteCenterY = cF
```

#### 115. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1034` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5056) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1034)

```diff
-           }, is, Os), (0, fs.h)(null, null, Es, {
+           }, ec, Dc), (0, KF.f)(null, null, XF, {
```

#### 116. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1036` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5058) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1036)

```diff
-             name: "speed",
+             name: "vignetteWeight",
```

#### 117. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1040-L1041` → after: `L5062-L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5062-L5063) · [Before (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1040-L1041)

```diff
-               has: ss => "speed" in ss,
-               get: ss => ss.speed,
+               has: FF => "vignetteWeight" in FF,
+               get: FF => FF.vignetteWeight,
```

#### 118. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1043` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5065) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1043)

```diff
-                 ss.speed = ds
+                 FF.vignetteWeight = cF
```

#### 119. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1047` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5069) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1047)

```diff
-           }, ps, us), (0, fs.h)(null, null, qs, {
+           }, Lc, Cc), (0, KF.f)(null, null, yF, {
```

#### 120. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1049` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5071) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1049)

```diff
-             name: "lockedTarget",
+             name: "vignetteColor",
```

#### 121. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1053-L1054` → after: `L5075-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5075-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5075-L5076) · [Before (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1053-L1054)

```diff
-               has: ss => "lockedTarget" in ss,
-               get: ss => ss.lockedTarget,
+               has: FF => "vignetteColor" in FF,
+               get: FF => FF.vignetteColor,
```

#### 122. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1056` → after: `L5078-L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5078-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5078-L5208) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1056)

```diff
-                 ss.lockedTarget = ds
+                 FF.vignetteColor = cF
+               }
+             },
+             metadata: AF
+           }, xc, ac), (0, KF.f)(null, null, lF, {
+             kind: "field",
+             name: "vignetteCameraFov",
+             static: !1,
+             private: !1,
+             access: {
+               has: FF => "vignetteCameraFov" in FF,
+               get: FF => FF.vignetteCameraFov,
+               set: (FF, cF) => {
+                 FF.vignetteCameraFov = cF
+               }
+             },
+ ... (115 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1066` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5218) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1066)

```diff
-         })(), ss._RigCamTransformMatrix = new Ys.d, ss._TargetTransformMatrix = new Ys.d, ss._TargetFocalPoint = new Ys.o, ss
+         })(), FF.TONEMAPPING_STANDARD = 0, FF.TONEMAPPING_ACES = 1, FF.TONEMAPPING_KHR_PBR_NEUTRAL = 2, FF.PrepareUniforms = DF.h, FF.PrepareSamplers = DF.d, FF._VIGNETTEMODE_MULTIPLY = 0, FF._VIGNETTEMODE_OPAQUE = 1, FF
```

#### 124. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1070-L1096` → after: `L5222-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5222-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5222-L5224) · [Before (L1070-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1070-L1096)

```diff
-     function is() {
-       Fs || (Fs = !0, Es.e.AddNodeConstructor("TargetCamera", ((ss, ds) => () => new Vs(ss, Ys.o.Zero(), ds))))
-     }
-   },
-   43674: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Gs
-     });
-     var fs = xs(43623);
-     let Bs = !1;
- 
-     function Gs() {
-       Bs || (Bs = !0, fs.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, fs.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
- ... (11 more removed lines; see GitHub link above)
+     function aF(FF) {
+       const cF = RF.b.Parse((() => new CF), FF, null, null);
+       return void 0 !== FF.vignetteCentreX && (cF.vignetteCenterX = FF.vignetteCentreX), void 0 !== FF.vignetteCentreY && (cF.vignetteCenterY = FF.vignetteCentreY), cF
```

#### 125. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1124-L1144` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5228) · [Before (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1124-L1144)

```diff
-       Bs || (Bs = !0, fs.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, fs.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, fs.e.prototype.createRenderPassId = function(ss) {
-         const ds = ++fs.e._RenderPassIdCounter;
-         return this._renderPassNames[ds] = ss ?? "NONAME", ds
-       }, fs.e.prototype.releaseRenderPassId = function(ss) {
-         this._renderPassNames[ss] = void 0;
-         for (let ds = 0; ds < this.scenes.length; ++ds) {
-           const xs = this.scenes[ds];
-           for (let ds = 0; ds < xs.meshes.length; ++ds) {
-             const fs = xs.meshes[ds];
-             if (fs._releaseRenderPassId(ss), fs.KU)
-               for (let ds = 0; ds < fs.KU.length; ++ds) {
-                 fs.KU[ds]._removeDrawWrapper(ss)
- ... (5 more removed lines; see GitHub link above)
+       xF || (xF = !0, CF.Parse = aF, RF.b._ImageProcessingConfigurationParser = aF, (0, LF.i)("BABYLON.ImageProcessingConfiguration", CF))
```

#### 126. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1147-L1153` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5231) · [Before (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1147-L1153)

```diff
-   43795: (ss, ds, xs) => {
-     var fs = xs(43804),
-       Bs = xs(43623);
-     let Gs = !1;
-     Gs || (Gs = !0, Bs.e.GetCompatibleTextureLoader = fs.b)
-   },
-   43686: (ss, ds, xs) => {
+   43585: (FF, cF, IF) => {
```

#### 127. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1155` → after: `L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5233) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1155)

```diff
-       d: () => Gs
+       e: () => AF
```

#### 128. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1157-L1167` → after: `L5235-L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5235-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5235-L5292) · [Before (L1157-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1157-L1167)

```diff
-     var fs = xs(43569);
-     let Bs = !1;
- 
-     function Gs() {
-       Bs || (Bs = !0, fs.ThinEngine.prototype.setAlphaMode = function(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[xs] === ss) {
-           if (!ds) {
-             const ds = 0 === ss;
-             this.depthCullingState.depthMask !== ds && (this.depthCullingState.depthMask = ds)
+     var KF = IF(41720),
+       sF = IF(43558);
+     class AF {
+       constructor(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           KF = arguments.length > 3 ? arguments[3] : void 0,
+           sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           AF = arguments.length > 5 ? arguments[5] : void 0;
+         this._uniformNames = [], this._valueCache = {}, this._engine = FF, this._noUBO = !FF.supportsUniformBuffers || sF, this._dynamic = IF, this._name = KF ?? "no-name", this._data = cF || [], this._uniformLocations = {}, this._uniformSizes = {}, this._uniformArraySizes = {},  … [truncated]
+       }
+       get useUbo() {
+         return !this._noUBO
+       }
+       get isSync() {
+         return !this._needSync
+       }
+ ... (42 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1169-L1191` → after: `L5294-L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5294-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5294-L5296) · [Before (L1169-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1169-L1191)

```diff
-           return
-         }
-         const fs = 0 === ss;
-         this._alphaState.setAlphaBlend(!fs, xs), this._alphaState.setAlphaMode(ss, xs), ds || (this.depthCullingState.depthMask = fs), this._alphaMode[xs] = ss
-       })
-     }
-   },
-   43695: (ss, ds, xs) => {
-     var fs = xs(43560),
-       Bs = xs(42004),
-       Gs = xs(43569),
-       Ys = xs(43701),
-       Xs = xs(43665);
-     class rs extends Ys.c {
-       setDepthStencilTexture(ss) {
-         let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
- ... (7 more removed lines; see GitHub link above)
+           this._uniformSizes[FF] = cF, this._uniformLocations[FF] = this._uniformLocationPointer, this._uniformLocationPointer += cF;
+           for (let FF = 0; FF < cF; FF++) this._data.push(IF[FF]);
+           this._needSync = !0
```

#### 130. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1194-L1195` → after: `L5299-L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5299-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5299-L5300) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1194-L1195)

```diff
-       constructor(ss, ds, xs, fs, Bs) {
-         super(ss, ds, xs, fs), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Bs
+       addMatrix(FF, cF) {
+         this.addUniform(FF, Array.prototype.slice.call(cF.fuF()))
```

#### 131. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1197-L1199` → after: `L5302-L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5302-L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5302-L5304) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1197-L1199)

```diff
-       _cloneRenderTargetWrapper() {
-         let ss;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (ss = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), ss.texture.isReady = !0) : ss = super._cloneRenderTargetWrapper(), ss
+       addFloat2(FF, cF, IF) {
+         const KF = [cF, IF];
+         this.addUniform(FF, KF)
```

#### 132. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1201-L1202` → after: `L5306-L5308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5306-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5306-L5308) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1201-L1202)

```diff
-       _swapRenderTargetWrapper(ss) {
-         super._swapRenderTargetWrapper(ss), ss._framebuffer = this._framebuffer, ss._depthStencilBuffer = this._depthStencilBuffer, ss._MSAAFramebuffer = this._MSAAFramebuffer, ss._colorTextureArray = this._colorTextureArray, ss._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       addFloat3(FF, cF, IF, KF) {
+         const sF = [cF, IF, KF];
+         this.addUniform(FF, sF)
```

#### 133. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1204-L1241` → after: `L5310-L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5310-L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5310-L5428) · [Before (L1204-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1204-L1241)

```diff
-       createDepthStencilTexture() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Gs = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const ss = this._engine,
-             ds = ss._currentFramebuffer,
-             xs = this._context;
-           ss._bindUnboundFramebuffer(this._framebuffer), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.DEPTH_STENCIL_ATTACHMENT, xs.RENDERBUFFER, null), xs.framebufferRenderbuffer(xs.FRAMEBUFFER, xs.DEPTH_ATTACHMENT, xs.RENDERBUFFER, null), xs.framebufferRenderbuffer(xs.FRAMEBUFF … [truncated]
-         }
-         return super.createDepthStencilTexture(ss, ds, xs, fs, Bs, Gs)
-       }
-       shareDepth(ss) {
- ... (22 more removed lines; see GitHub link above)
+       addColor3(FF, cF) {
+         const IF = [cF.r, cF.g, cF.b];
+         this.addUniform(FF, IF)
+       }
+       addColor4(FF, cF, IF) {
+         const KF = [cF.r, cF.g, cF.b, IF];
+         this.addUniform(FF, KF)
+       }
+       addVector3(FF, cF) {
+         const IF = [cF.x, cF.y, cF.z];
+         this.addUniform(FF, IF)
+       }
+       addMatrix3x3(FF) {
+         this.addUniform(FF, 12)
+       }
+       addMatrix2x2(FF) {
+ ... (103 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1243-L1250` → after: `L5430-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5430-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5430-L5452) · [Before (L1243-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1243-L1250)

```diff
-           const ss = this._context;
-           rs = ss["COLOR_ATTACHMENT" + ds + "_WEBGL"];
-           const Gs = void 0 !== xs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + xs : ss.TEXTURE_2D;
-           ss.framebufferTexture2D(ss.FRAMEBUFFER, rs, Gs, Bs.underlyingResource, fs)
-         }
-         if (ss._autoMSAAManagement && this._MSAAFramebuffer) {
-           const ss = this._context;
-           Ys._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, rs, ss.RENDERBUFFER, Bs.getMSAARenderBuffer())
+           let FF = !1;
+           for (let KF = 0; KF < IF; KF++)(16 === IF && !this._engine._features.uniformBufferHardCheckMatrix || this._bufferData[sF + KF] !== Math.fround(cF[KF])) && (FF = !0, this._createBufferOnWrite && this._createNewBuffer(), this._bufferData[sF + KF] = cF[KF]);
+           this._needSync = this._needSync || FF, FF && this._dataGeneration++
+         }
+       }
+       updateUniformArray(FF, cF, IF) {
+         this._checkNewFrame();
+         const AF = this._uniformLocations[FF];
+         if (void 0 === AF) return void KF.e.Error("Cannot add an uniform Array dynamically. Please, add it using addUniform and make sure that uniform buffers are supported by the current engine.");
+         this._buffer || this.create();
+         const uF = this._uniformArraySizes[FF];
+         if (this._dynamic) {
+           for (let FF = 0; FF < IF; FF++) this._bufferData[AF + FF] = cF[FF];
+           this._dataGeneration++
+         } else {
+           let FF = !1,
+ ... (7 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1254-L1257` → after: `L5455-L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5455-L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5455-L5459) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1254-L1257)

```diff
-       setTexture(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(ss, ds, xs), this._bindTextureRenderTarget(ss, ds)
+       _cacheMatrix(FF, cF) {
+         this._checkNewFrame();
+         const IF = this._valueCache[FF],
+           KF = cF.updateFlag;
+         return (void 0 === IF || IF !== KF) && (this._valueCache[FF] = KF, !0)
```

#### 136. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1259-L1265` → after: `L5461-L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5461-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5461-L5463) · [Before (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1259-L1265)

```diff
-       setLayerAndFaceIndices(ss, ds) {
-         if (super.setLayerAndFaceIndices(ss, ds), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const xs = this._attachments?.length ?? this.textures.length;
-         for (let fs = 0; fs < xs; fs++) {
-           const ss = this.textures[fs];
-           ss && (ss.is2DArray || ss.is3D ? this._bindTextureRenderTarget(ss, fs, this.layerIndices[fs]) : ss.isCube ? this._bindTextureRenderTarget(ss, fs, this.faceIndices[fs]) : this._bindTextureRenderTarget(ss, fs))
-         }
+       _updateMatrix3x3ForUniform(FF, cF) {
+         for (let IF = 0; IF < 3; IF++) AF._TempBuffer[4 * IF] = cF[3 * IF], AF._TempBuffer[4 * IF + 1] = cF[3 * IF + 1], AF._TempBuffer[4 * IF + 2] = cF[3 * IF + 2], AF._TempBuffer[4 * IF + 3] = 0;
+         this.updateUniform(FF, AF._TempBuffer, 12)
```

#### 137. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1267-L1273` → after: `L5465-L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5465-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5465-L5466) · [Before (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1267-L1273)

```diff
-       setLayerAndFaceIndex() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           ds = arguments.length > 1 ? arguments[1] : void 0,
-           xs = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(ss, ds, xs), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const fs = this.textures[ss];
-         fs.is2DArray || fs.is3D ? this._bindTextureRenderTarget(this.textures[ss], ss, this.layerIndices[ss]) : fs.isCube && this._bindTextureRenderTarget(this.textures[ss], ss, this.faceIndices[ss])
+       _updateMatrix3x3ForEffect(FF, cF) {
+         this._currentEffect.setMatrix3x3(FF, cF)
```

#### 138. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1275-L1278` → after: `L5468-L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5468-L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5468-L5469) · [Before (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1275-L1278)

```diff
-       resolveMSAATextures() {
-         const ss = this._engine,
-           ds = ss._currentFramebuffer;
-         ss._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), ss._bindUnboundFramebuffer(ds)
+       _updateMatrix2x2ForEffect(FF, cF) {
+         this._currentEffect.setMatrix2x2(FF, cF)
```

#### 139. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1280-L1283` → after: `L5471-L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5471-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5471-L5473) · [Before (L1280-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1280-L1283)

```diff
-       dispose() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const ds = this._context;
-         ss || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _updateMatrix2x2ForUniform(FF, cF) {
+         for (let IF = 0; IF < 2; IF++) AF._TempBuffer[4 * IF] = cF[2 * IF], AF._TempBuffer[4 * IF + 1] = cF[2 * IF + 1], AF._TempBuffer[4 * IF + 2] = 0, AF._TempBuffer[4 * IF + 3] = 0;
+         this.updateUniform(FF, AF._TempBuffer, 8)
```

#### 140. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1285-L1404` → after: `L5475-L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5475-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5475-L5477) · [Before (L1285-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1285-L1404)

```diff
-     }
-     let Es = !1;
-     Es || (Es = !0, Gs.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(ss, ds, xs) {
-       const fs = new rs(ss, ds, xs, this, this._gl);
-       return this._renderTargetWrapperCache.push(fs), fs
-     }, Gs.ThinEngine.prototype.createRenderTargetTexture = function(ss, ds) {
-       const xs = this._createHardwareRenderTargetWrapper(!1, !1, ss);
-       let fs, Bs, Gs = !0,
-         Ys = !1,
-         Xs = !1,
-         rs = 1;
-       void 0 !== ds && "object" === typeof ds && (Gs = ds.generateDepthBuffer ?? !0, Ys = !!ds.generateStencilBuffer, Xs = !!ds.noColorAttachment, fs = ds.colorAttachment, rs = ds.samples ?? 1, Bs = ds.label);
-       const Es = fs || (Xs ? null : this._createInternalTexture(ss, ds, !0, 5)),
-         qs = ss.width || ss,
-         Ns = ss.height || ss,
-         Ks = this._currentFramebuffer,
- ... (104 more removed lines; see GitHub link above)
+       _updateFloatForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         this._currentEffect.setFloat(FF + IF, cF)
```

#### 141. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1406-L1417` → after: `L5479-L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5479-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5479-L5480) · [Before (L1406-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1406-L1417)

```diff
- 
-       function ds(ss) {
-         return function(ds, xs, fs, Bs, Gs, Xs, rs, Es) {
-           let qs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             Ns = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const Ks = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             ws = ss ? 10 : 11,
-             Ls = new Ys.b(this, ws);
-           Ls.baseWidth = xs, Ls.baseHeight = fs, Ls.baseDepth = Bs, Ls.width = xs, Ls.height = fs, Ls.depth = Bs, Ls.format = Gs, Ls.type = Ns, Ls.generateMipMaps = Xs, Ls.samplingMode = Es, ss ? Ls.is3D = !0 : Ls.is2DArray = !0, this._doNotHandleContextLost || (Ls._bufferView =  … [truncated]
-           const Vs = this._getSamplingParameters(Es, Xs);
-           return this._gl.texParameteri(Ks, this._gl.TEXTURE_MAG_FILTER, Vs.mag), this._gl.texParameteri(Ks, this._gl.TEXTURE_MIN_FILTER, Vs.min), Xs && this._gl.generateMipmap(Ks), this._bindTextureDirectly(Ks, null), this._internalTexturesCache.push(Ls), Ls
-         }
+       _updateFloatForUniform(FF, cF) {
+         AF._TempBuffer[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
```

#### 142. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1419-L1604` → after: `L5482-L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5482-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5482-L5484) · [Before (L1419-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1419-L1604)

```diff
- 
-       function xs(ss) {
-         return function(ds, xs, fs, Bs) {
-           let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Xs = ss ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             rs = this._getWebGLTextureType(Ys),
-             Es = this._getInternalFormat(fs),
-             qs = this._getRGBABufferInternalSizedFormat(Ys, fs);
-           this._bindTextureDirectly(Xs, ds, !0), this._unpackFlipY(void 0 === Bs || !!Bs), this._doNotHandleContextLost || (ds._bufferView = xs, ds.format = fs, ds.invertY = Bs, ds._compression = Gs), ds.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Gs && … [truncated]
-         }
-       }
-       Es || (Es = !0, Bs.ThinEngine.prototype.updateRawTexture = function(ss, ds, xs, fs) {
-         let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (170 more removed lines; see GitHub link above)
+       _updateFloat2ForEffect(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+         this._currentEffect.setFloat2(FF + KF, cF, IF)
```

#### 143. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1606-L1816` → after: `L5486-L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5486-L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5486-L5487) · [Before (L1606-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1606-L1816)

```diff
-     });
-     xs(43695);
-     let ws = !1;
-     ws || (ws = !0, Bs.ThinEngine.prototype.setDepthStencilTexture = function(ss, ds, xs, fs) {
-       void 0 !== ss && (ds && (this._boundUniforms[ss] = ds), xs && xs.depthStencilTexture ? this._setTexture(ss, xs, !1, !0, fs) : this._setTexture(ss, null, void 0, void 0, fs))
-     });
-     let Ls = !1;
-     Ls || (Ls = !0, Bs.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, ds) {
-       const xs = this._createHardwareRenderTargetWrapper(!1, !0, ss),
-         fs = {
-           generateMipMaps: !0,
-           generateDepthBuffer: !0,
-           generateStencilBuffer: !1,
-           type: 0,
-           samplingMode: 3,
-           format: 5,
- ... (195 more removed lines; see GitHub link above)
+       _updateFloat2ForUniform(FF, cF, IF) {
+         AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, this.updateUniform(FF, AF._TempBuffer, 2)
```

#### 144. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1818-L1841` → after: `L5489-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5489-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5489-L5491) · [Before (L1818-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1818-L1841)

```diff
-       return this._createDepthStencilTexture(ss, ds, xs)
-     });
-     xs(43761), xs(43795);
-     let Ws = !1;
-     Ws || (Ws = !0, Bs.ThinEngine.prototype.enableScissor = function(ss, ds, xs, fs) {
-       const Bs = this._gl;
-       Bs.enable(Bs.SCISSOR_TEST), Bs.scissor(ss, ds, xs, fs)
-     }, Bs.ThinEngine.prototype.disableScissor = function() {
-       const ss = this._gl;
-       ss.disable(ss.SCISSOR_TEST)
-     })
-   },
-   43553: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => gs
-     });
- ... (8 more removed lines; see GitHub link above)
+       _updateFloat3ForEffect(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
+         this._currentEffect.setFloat3(FF + sF, cF, IF, KF)
```

#### 145. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1843-L1851` → after: `L5493-L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5493-L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5493-L5494) · [Before (L1843-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1843-L1851)

```diff
-       sampleFrame() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.c.Now;
-         if (this._enabled) {
-           if (null != this._lastFrameTimeMs) {
-             const ds = ss - this._lastFrameTimeMs;
-             this._rollingFrameTime.add(ds)
-           }
-           this._lastFrameTimeMs = ss
-         }
+       _updateFloat3ForUniform(FF, cF, IF, KF) {
+         AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, AF._TempBuffer[2] = KF, this.updateUniform(FF, AF._TempBuffer, 3)
```

#### 146. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1853-L1854` → after: `L5496-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5496-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5496-L5498) · [Before (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1853-L1854)

```diff
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
+       _updateFloat4ForEffect(FF, cF, IF, KF, sF) {
+         let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "";
+         this._currentEffect.setFloat4(FF + AF, cF, IF, KF, sF)
```

#### 147. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1856-L1857` → after: `L5500-L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5500-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5500-L5501) · [Before (L1856-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1856-L1857)

```diff
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
+       _updateFloat4ForUniform(FF, cF, IF, KF, sF) {
+         AF._TempBuffer[0] = cF, AF._TempBuffer[1] = IF, AF._TempBuffer[2] = KF, AF._TempBuffer[3] = sF, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 148. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1859-L1860` → after: `L5503-L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5503-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5503-L5517) · [Before (L1859-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1859-L1860)

```diff
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
+       _updateFloatArrayForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         switch (this._uniformArraySizes[FF]?.strideSize) {
+           case 2:
+             this._currentEffect.setFloatArray2(FF + IF, cF);
+             break;
+           case 3:
+             this._currentEffect.setFloatArray3(FF + IF, cF);
+             break;
+           case 4:
+             this._currentEffect.setFloatArray4(FF + IF, cF);
+             break;
+           default:
+             this._currentEffect.setFloatArray(FF + IF, cF)
+         }
```

#### 149. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1862-L1863` → after: `L5519-L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5519-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5519-L5520) · [Before (L1862-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1862-L1863)

```diff
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
+       _updateFloatArrayForUniform(FF, cF) {
+         this.updateUniformArray(FF, cF, cF.length)
```

#### 150. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1865-L1867` → after: `L5522-L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5522-L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5522-L5523) · [Before (L1865-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1865-L1867)

```diff
-       get instantaneousFPS() {
-         const ss = this._rollingFrameTime.history(0);
-         return 0 === ss ? 0 : 1e3 / ss
+       _updateArrayForEffect(FF, cF) {
+         this._currentEffect.setArray(FF, cF)
```

#### 151. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1869-L1870` → after: `L5525-L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5525-L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5525-L5526) · [Before (L1869-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1869-L1870)

```diff
-       get isSaturated() {
-         return this._rollingFrameTime.isSaturated()
+       _updateArrayForUniform(FF, cF) {
+         this.updateUniformArray(FF, cF, cF.length)
```

#### 152. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1872-L1873` → after: `L5528-L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5528-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5528-L5529) · [Before (L1872-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1872-L1873)

```diff
-       enable() {
-         this._enabled = !0
+       _updateIntArrayForEffect(FF, cF) {
+         this._currentEffect.setIntArray(FF, cF)
```

#### 153. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1875-L1876` → after: `L5531-L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5531-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5531-L5532) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1875-L1876)

```diff
-       disable() {
-         this._enabled = !1, this._lastFrameTimeMs = null
+       _updateIntArrayForUniform(FF, cF) {
+         AF._TempBufferInt32View.set(cF), this.updateUniformArray(FF, AF._TempBuffer, cF.length)
```

#### 154. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1878-L1879` → after: `L5534-L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5534-L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5534-L5535) · [Before (L1878-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1878-L1879)

```diff
-       get isEnabled() {
-         return this._enabled
+       _updateUIntArrayForEffect(FF, cF) {
+         this._currentEffect.setUIntArray(FF, cF)
```

#### 155. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1881-L1882` → after: `L5537-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5537-L5538) · [Before (L1881-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1881-L1882)

```diff
-       reset() {
-         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
+       _updateUIntArrayForUniform(FF, cF) {
+         AF._TempBufferUInt32View.set(cF), this.updateUniformArray(FF, AF._TempBuffer, cF.length)
```

#### 156. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1884-L1887` → after: `L5540-L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5540-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5540-L5541) · [Before (L1884-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1884-L1887)

```diff
-     }
-     class rs {
-       constructor(ss) {
-         this._samples = new Array(ss), this.reset()
+       _updateMatrixForEffect(FF, cF) {
+         this._currentEffect.setMatrix(FF, cF)
```

#### 157. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1889-L1895` → after: `L5543-L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5543-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5543-L5544) · [Before (L1889-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1889-L1895)

```diff
-       add(ss) {
-         let ds;
-         if (this.isSaturated()) {
-           const ss = this._samples[this._pos];
-           ds = ss - this.average, this.average -= ds / (this._sampleCount - 1), this._m2 -= ds * (ss - this.average)
-         } else this._sampleCount++;
-         ds = ss - this.average, this.average += ds / this._sampleCount, this._m2 += ds * (ss - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ss, this._pos++, this._pos %= this._samples.length
+       _updateMatrixForUniform(FF, cF) {
+         this._cacheMatrix(FF, cF) && this.updateUniform(FF, cF.fuF(), 16)
```

#### 158. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1897-L1900` → after: `L5546-L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5546-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5546-L5547) · [Before (L1897-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1897-L1900)

```diff
-       history(ss) {
-         if (ss >= this._sampleCount || ss >= this._samples.length) return 0;
-         const ds = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(ds - ss)]
+       _updateMatricesForEffect(FF, cF) {
+         this._currentEffect.setMatrices(FF, cF)
```

#### 159. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1902-L1903` → after: `L5549-L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5549-L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5549-L5550) · [Before (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1902-L1903)

```diff
-       isSaturated() {
-         return this._sampleCount >= this._samples.length
+       _updateMatricesForUniform(FF, cF) {
+         this.updateUniform(FF, cF, cF.length)
```

#### 160. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1905-L1906` → after: `L5552-L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5552-L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5552-L5553) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1905-L1906)

```diff
-       reset() {
-         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
+       _updateVector3ForEffect(FF, cF) {
+         this._currentEffect.setVector3(FF, cF)
```

#### 161. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1908-L1910` → after: `L5555-L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5555-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5555-L5556) · [Before (L1908-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1908-L1910)

```diff
-       _wrapPosition(ss) {
-         const ds = this._samples.length;
-         return (ss % ds + ds) % ds
+       _updateVector3ForUniform(FF, cF) {
+         AF._TempBuffer[0] = cF.x, AF._TempBuffer[1] = cF.y, AF._TempBuffer[2] = cF.z, this.updateUniform(FF, AF._TempBuffer, 3)
```

#### 162. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L1912-L1998` → after: `L5558-L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5558-L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5558-L5559) · [Before (L1912-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L1912-L1998)

```diff
-     }
-     var Es = xs(43645),
-       qs = xs(42004),
-       Ns = xs(43659),
-       Ks = xs(43623),
-       ws = xs(43592);
- 
-     function Ls(ss) {
-       const ds = function(ss) {
-         if (!(0, ws.f)() || !document.body) return null;
-         const ds = document.createElement("span");
-         ds.textContent = "Hg", ds.style.font = ss;
-         const xs = document.createElement("div");
-         xs.style.display = "inline-block", xs.style.width = "1px", xs.style.height = "0px", xs.style.verticalAlign = "bottom";
-         const fs = document.createElement("div");
-         let Bs, Gs;
- ... (71 more removed lines; see GitHub link above)
+       _updateVector4ForEffect(FF, cF) {
+         this._currentEffect.setVector4(FF, cF)
```

#### 163. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2000-L2001` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5561-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5561-L5562) · [Before (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2000-L2001)

```diff
-       static get Version() {
-         return Ks.e.Version
+       _updateVector4ForUniform(FF, cF) {
+         AF._TempBuffer[0] = cF.x, AF._TempBuffer[1] = cF.y, AF._TempBuffer[2] = cF.z, AF._TempBuffer[3] = cF.w, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 164. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2003-L2004` → after: `L5564-L5566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5564-L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5564-L5566) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2003-L2004)

```diff
-       static get Instances() {
-         return Bs.c.Instances
+       _updateColor3ForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         this._currentEffect.setColor3(FF + IF, cF)
```

#### 165. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2006-L2007` → after: `L5568-L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5568-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5568-L5569) · [Before (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2006-L2007)

```diff
-       static get LastCreatedEngine() {
-         return Bs.c.LastCreatedEngine
+       _updateColor3ForUniform(FF, cF) {
+         AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, this.updateUniform(FF, AF._TempBuffer, 3)
```

#### 166. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2009-L2010` → after: `L5571-L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5571-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5571-L5573) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2009-L2010)

```diff
-       static get LastCreatedScene() {
-         return Bs.c.LastCreatedScene
+       _updateColor4ForEffect(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+         this._currentEffect.setColor4(FF + KF, cF, IF)
```

#### 167. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2012-L2013` → after: `L5575-L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5575-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5575-L5577) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2012-L2013)

```diff
-       static DefaultLoadingScreenFactory(ss) {
-         return Ks.e.DefaultLoadingScreenFactory(ss)
+       _updateDirectColor4ForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         this._currentEffect.setDirectColor4(FF + IF, cF)
```

#### 168. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2015-L2016` → after: `L5579-L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5579-L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5579-L5580) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2015-L2016)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!gs._RescalePostProcessFactory
+       _updateColor4ForUniform(FF, cF, IF) {
+         AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, AF._TempBuffer[3] = IF, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 169. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2018-L2019` → after: `L5582-L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5582-L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5582-L5583) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2018-L2019)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       _updateDirectColor4ForUniform(FF, cF) {
+         AF._TempBuffer[0] = cF.r, AF._TempBuffer[1] = cF.g, AF._TempBuffer[2] = cF.b, AF._TempBuffer[3] = cF.a, this.updateUniform(FF, AF._TempBuffer, 4)
```

#### 170. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2021-L2022` → after: `L5585-L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5585-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5585-L5587) · [Before (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2021-L2022)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       _updateIntForEffect(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+         this._currentEffect.setInt(FF + IF, cF)
```

#### 171. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L2024-L2026` → after: `L5589-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5589-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/313.js#L5589-L5590) · [Before (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/313.js#L2024-L2026)

```diff
-       constructor(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         (0, ps.e)(), (0, us.c)(), super(ss, ds, xs, fs), this._performanceMonitor = new Xs, this._drawCalls = new is.e, ss && (this._features.supportRenderPasses = !0)
+       _updateIntForUniform(FF, cF) {
+         AF._TempBufferInt32View[0] = cF, this.updateUniform(FF, AF._TempBuffer, 1)
```
