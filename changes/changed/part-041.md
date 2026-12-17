# Changed — Bundle Modifications Report (Part 041 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `41 / 106` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 95. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2353-L2355` → after: `L2223-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2223-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2223-L2283) · [Before (L2353-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2353-L2355)

```diff
-             return {
-               back: function(II) {
-                 TI.push(II)
+           }(OO);
+           null !== DO && null !== zO && null !== PO && (OO.preventDefault(), function(OO, DO, MO, TO) {
+             switch (DO.type) {
+               case "togglePlay":
+                 OO.togglePlay();
+                 break;
+               case "seekBy":
+                 OO.seekBy(DO.deltaMs);
+                 break;
+               case "stepFrame":
+                 OO.stepFrame(DO.direction);
+                 break;
+               case "setSpeed":
+                 OO.setSpeed(DO.speed);
+                 break;
+               case "chapter":
+ ... (45 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2357-L2358` → after: `L2285-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2285-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2285-L2292) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2357-L2358)

```diff
-               endOfFile: function() {
-                 return 0 === TI.length && tI >= sI
+               children: [OO.label, " \xb7 ", pO(OO.endMs - OO.startMs)]
+             }, OO.startMs)))
+           }), (0, xO.jsxs)("div", {
+             className: "brv-controls",
+             children: [(0, xO.jsx)(UM, {
+               label: PO.playing ? IO.pause : IO.play,
+               onClick: () => {
+                 zO.togglePlay()
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2360-L2432` → after: `L2294-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2294-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2294-L2306) · [Before (L2360-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2360-L2432)

```diff
-               nextToken: function(yI) {
-                 if (TI.length) return TI.pop();
-                 if (tI >= sI) return;
-                 let jI = !!yI && yI.ignoreUnclosed;
-                 switch (cI = oI.charCodeAt(tI), cI) {
-                   case rI:
-                   case mI:
-                   case gI:
-                   case wI:
-                   case EI:
-                     nI = tI;
-                     do {
-                       nI += 1, cI = oI.charCodeAt(nI)
-                     } while (cI === mI || cI === rI || cI === gI || cI === wI || cI === EI);
-                     GI = ["space", oI.slice(tI, nI)], tI = nI - 1;
-                     break;
- ... (57 more removed lines; see GitHub link above)
+               children: (0, xO.jsx)(ZM, {
+                 path: PO.playing ? KM.pause : KM.play
+               })
+             }), (0, xO.jsxs)("span", {
+               className: "brv-time",
+               children: [pO(PO.positionMs), " / ", pO(PO.durationMs)]
+             }), (0, xO.jsx)("select", {
+               className: "brv-speed",
+               value: PO.speed,
+               title: `${IO.speed} (1-${WO.length})`,
+               "aria-label": IO.speed,
+               onChange: OO => {
+                 zO.setSpeed(Number(OO.target.value))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2434-L2580` → after: `L2308-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2308-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2308-L2385) · [Before (L2434-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2434-L2580)

```diff
-               position: function() {
-                 return tI
-               }
-             }
-           }, zJ
-         }(),
-         iI = ji(),
-         pI = Ti(),
-         rI = di(),
-         mI = Oi();
-       const EI = {
-         empty: !0,
-         space: !0
-       };
-       return Mi = class {
-         constructor(II) {
- ... (131 more removed lines; see GitHub link above)
+               children: WO.map((OO => (0, xO.jsxs)("option", {
+                 value: OO,
+                 children: [OO, "x"]
+               }, OO)))
+             }), (0, xO.jsxs)("button", {
+               type: "button",
+               role: "switch",
+               className: "brv-switch",
+               "aria-checked": PO.skipInactive,
+               title: `${IO.skipInactive} (S)`,
+               onClick: () => {
+                 zO.setSkipInactive(!PO.skipInactive)
+               },
+               children: [(0, xO.jsx)("span", {
+                 className: "brv-switch-track",
+                 "aria-hidden": !0
+ ... (62 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2583-L2669` → after: `L2388-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2388-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2388-L2398) · [Before (L2583-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2583-L2669)

```diff
-         emptyRule(II) {
-           let JI = new mI;
-           this.init(JI, II[2]), JI.selector = "", JI.raws.between = "", this.current = JI
-         }
-         end(II) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wZ(II … [truncated]
-         }
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wZ(this.tokenizer.positio … [truncated]
-         }
-         freeSemicolon(II) {
-           if (this.spaces += II[1], this.current.nodes) {
-             let II = this.current.nodes[this.current.nodes.length - 1];
-             II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
-         }
- ... (71 more removed lines; see GitHub link above)
+       }(IO)), [IO]), gO = (0, TO.useMemo)((() => ({
+         resourceHosts: jM,
+         loadTelemetryChunk: yO.y,
+         refreshUrls: async () => (0, yO.r)(await RM.b.getReplay(SO, DO, MO)),
+         segmentUrls: {
+           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, OO, [])).videoSegments,
+           maxSequences: YO.b
+         },
+         telemetryUrls: {
+           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, [], OO)).telemetrySegments,
+           maxSequences: YO.g
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2671-L2680` → after: `L2400-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2400-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2400-L2423) · [Before (L2671-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2671-L2680)

```diff
-         precheckMissedSemicolon() {}
-         raw(II, JI, iI, pI) {
-           let rI, mI, gI, wI, MI = iI.length,
-             uI = "",
-             xI = !0;
-           for (let kI = 0; kI < MI; kI += 1) rI = iI[kI], mI = rI[0], "space" !== mI || kI !== MI - 1 || pI ? "comment" === mI ? (wI = iI[kI - 1] ? iI[kI - 1][0] : "empty", gI = iI[kI + 1] ? iI[kI + 1][0] : "empty", EI[wI] || EI[gI] || "," === uI.slice(-1) ? xI = !1 : uI += rI[1] … [truncated]
-           if (!xI) {
-             let pI = iI.reduce(((II, JI) => II + JI[1]), "");
-             II.raws[JI] = {
-               raw: pI,
+       })), [DO, MO]);
+       return (0, TO.useEffect)((() => {
+         let OO = !1;
+         return kO({
+           status: "loading"
+         }), (0, yO.B)({
+           getReplay: () => RM.b.getReplay(SO, DO, MO),
+           loadDomEvents: yO.x,
+           onPreparing: () => {
+             kO({
+               status: "preparing"
+             })
+           },
+           wait: OO => new Promise((DO => {
+             setTimeout(DO, OO)
+           })),
+ ... (8 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2682` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2425) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2682)

```diff
-             }
+             })
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2684-L2740` → after: `L2427-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2427-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2427-L2430) · [Before (L2684-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2684-L2740)

```diff
-           II[JI] = uI
-         }
-         rule(II) {
-           II.pop();
-           let JI = new mI;
-           this.init(JI, II[0][2]), JI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(JI, "selector", II), this.current = JI
-         }
-         spacesAndCommentsFromEnd(II) {
-           let JI, iI = "";
-           for (; II.length && (JI = II[II.length - 1][0], "space" === JI || "comment" === JI);) iI = II.pop()[1] + iI;
-           return iI
-         }
-         spacesAndCommentsFromStart(II) {
-           let JI, iI = "";
-           for (; II.length && (JI = II[0][0], "space" === JI || "comment" === JI);) iI += II.shift()[1];
-           return iI
- ... (41 more removed lines; see GitHub link above)
+         })).catch((DO => {
+           console.error("Failed to load studio replay", DO), OO || kO({
+             status: "error",
+             message: (0, yO.k)(DO, IO("studio:replayLoadFailed"))
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2742-L2763` → after: `L2432-L2455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2432-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2432-L2455) · [Before (L2742-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2742-L2763)

```diff
-         }
-       }
-     }
- 
-     function Ri() {
-       if (ki) return xi;
-       ki = 1;
-       let II = oi(),
-         JI = Yi(),
-         iI = Wi();
- 
-       function pI(II, pI) {
-         let rI = new iI(II, pI),
-           mI = new JI(rI);
-         try {
-           mI.parse()
- ... (6 more removed lines; see GitHub link above)
+         })), () => {
+           OO = !0
+         }
+       }), [DO, MO, aO]), "loading" === uO.status ? (0, xO.jsx)("div", {
+         className: "StudioReplaysMessage",
+         children: (0, xO.jsx)(RO.c, {})
+       }) : "preparing" === uO.status ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [(0, xO.jsx)(RO.c, {}), IO("studio:replayPreparing")]
+       }) : "error" === uO.status ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysMessage",
+         children: [uO.message, (0, xO.jsx)(jO.X, {
+           onClick: () => {
+             QO((OO => OO + 1))
+           },
+           children: IO("general:tryAgain")
+ ... (8 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2766-L2768` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2458) · [Before (L2766-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2766-L2768)

```diff
-     function Qi() {
-       if (Pi) return ei;
-       Pi = 1;
+     function yM(OO) {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2770-L3356` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2460) · [Before (L2770-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2770-L3356)

```diff
-         isClean: II,
-         my: JI
-       } = ni(), iI = Gi(), pI = Fi(), rI = oi(), mI = fi(), EI = (si(), Si()), gI = Ri(), wI = di();
-       const MI = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
-           rule: "Rule"
-         },
-         uI = {
-           AtRule: !0,
-           AtRuleExit: !0,
-           Comment: !0,
-           CommentExit: !0,
- ... (571 more removed lines; see GitHub link above)
+         onPlay: DO
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3393-L3479` → after: `L2463-L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2463-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2463-L2476) · [Before (L3393-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3393-L3479)

```diff
-         doc: pI,
-         hackCss: rI,
-         cache: mI
-       } = JI;
-       switch (II.type) {
-         case wI.Document:
-           return pI.implementation.createDocument(null, "", null);
-         case wI.DocumentType:
-           return pI.implementation.createDocumentType(II.name || "html", II.publicId, II.systemId);
-         case wI.Element: {
-           const rI = function(II) {
-             let JI = vi[II.tagName] ? vi[II.tagName] : II.tagName;
-             return "link" === JI && II.attributes._cssText && (JI = "style"), JI
-           }(II);
-           let mI;
-           II.isSVG ? mI = pI.createElementNS("http://www.w3.org/2000/svg", rI) : (II.isCustom && (null == (iI = pI.defaultView) ? void 0 : iI.customElements) && !pI.defaultView.customElements.get(II.tagName) && pI.defaultView.customElements.define(II.tagName, class extends pI.def … [truncated]
- ... (71 more removed lines; see GitHub link above)
+         t: MO
+       } = (0, sO.E)();
+       return (0, xO.jsx)("button", {
+         type: "button",
+         className: "StudioReplayPlaceholder",
+         "aria-label": MO("general:play"),
+         onClick: DO,
+         children: (0, xO.jsx)("span", {
+           className: "StudioReplayPlaceholderPlay",
+           children: (0, xO.jsx)(eO.b, {
+             name: "play"
+           })
+         })
+       })
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3482-L3489` → after: `L2506-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2506-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2506-L2510) · [Before (L3482-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3482-L3489)

```diff
-     function mp(II, JI) {
-       const {
-         doc: iI,
-         mirror: pI,
-         skipChild: rI = !1,
-         hackCss: mI = !0,
-         afterAppend: EI,
-         cache: gI
+     function dM(OO) {
+       let {
+         item: DO,
+         selected: MO,
+         onSelect: TO
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3531-L3560` → after: `L2513-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2513-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2513-L2536) · [Before (L3531-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3531-L3560)

```diff
-         doc: iI,
-         onVisit: pI,
-         hackCss: rI = !0,
-         afterAppend: mI,
-         cache: EI,
-         mirror: gI = new nI
-       } = JI, MI = mp(II, {
-         doc: iI,
-         mirror: gI,
-         skipChild: !1,
-         hackCss: rI,
-         afterAppend: mI,
-         cache: EI
-       });
-       return function(II, JI) {
-         for (const pI of II.getIds()) II.has(pI) && (iI = II.YG(pI), JI(iI));
- ... (14 more removed lines; see GitHub link above)
+         t: SO
+       } = (0, sO.E)(), IO = (0, yO.n)(DO);
+       return (0, xO.jsxs)("button", {
+         type: "button",
+         className: HO()("StudioReplayListItem", {
+           StudioReplayListItemSelected: MO
+         }),
+         onClick: TO,
+         children: [(0, xO.jsxs)("div", {
+           className: "StudioReplayListItemTop",
+           children: [(0, xO.jsx)("span", {
+             children: (0, yO.i)(DO.startedAtMs)
+           }), (0, xO.jsx)("span", {
+             className: "StudioReplayListItemDuration",
+             children: pO(DO.inGameDurationMs)
+           })]
+ ... (8 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3623` → after: `L2540-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2540-L2564) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3623)

```diff
-       return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
+       let {
+         gameAnalyticsId: DO,
+         userContext: MO,
+         availability: TO
+       } = OO;
+       const {
+         t: SO
+       } = (0, sO.E)();
+       return "on" === TO ? (0, xO.jsx)(hM, {
+         gameAnalyticsId: DO,
+         userContext: MO
+       }) : "failed" === TO ? (0, xO.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, xO.jsx)(eO.b, {
+           name: "face-dizzy"
+         }), SO("studio:replaysStartFailed"), (0, xO.jsx)(jO.X, {
+ ... (9 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3627-L3682` → after: `L2568-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2568-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2568-L2596) · [Before (L3627-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3627-L3682)

```diff
-       if (II.__esModule) return II;
-       var JI = II.default;
-       if ("function" == typeof JI) {
-         var iI = function II() {
-           return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
-         };
-         iI.prototype = JI.prototype
-       } else iI = {};
-       return Object.defineProperty(iI, "__esModule", {
-         value: !0
-       }), Object.keys(II).forEach((function(JI) {
-         var pI = Object.getOwnPropertyDescriptor(II, JI);
-         Object.defineProperty(iI, JI, pI.get ? pI : {
-           enumerable: !0,
-           get: function() {
-             return II[JI]
- ... (40 more removed lines; see GitHub link above)
+       var DO, MO;
+       let {
+         gameAnalyticsId: SO,
+         userContext: IO
+       } = OO;
+       const {
+         t: uO
+       } = (0, sO.E)(), kO = function(OO, DO) {
+         const {
+           t: MO
+         } = (0, sO.E)(), [SO, HO] = (0, TO.useState)({
+           status: "loading"
+         });
+         return (0, TO.useEffect)((() => {
+           let TO = !1;
+           return HO({
+ ... (13 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3684-L3693` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2598-L2599) · [Before (L3684-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3684-L3693)

```diff
-         };
-       return Lp.exports = JI(), Lp.exports.createColors = JI, Lp.exports
-     }
-     const Hp = Pp(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var qp, hp;
+         }), [OO]), SO
+       }(SO, IO), [aO, QO] = (0, AO.j)(), LO = (0, yO.K)(aO.get(WM)), gO = (0, yO.I)(aO.get(fM)), zO = aO.get(YM), EO = "loaded" === kO.status ? (0, yO.b)(kO.value.recordings, LO, gO) : [], PO = "loaded" === kO.status ? (0, yO.P)(kO.value.recordings, EO, zO) : [], XO = null !== (D … [truncated]
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3695-L3736` → after: `L2601-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2601-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2601-L2606) · [Before (L3695-L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3695-L3736)

```diff
-     function Zp() {
-       if (hp) return qp;
-       hp = 1;
-       let II = Xp(),
-         JI = Hp;
-       class iI extends Error {
-         constructor(II, JI, pI, rI, mI, EI) {
-           super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = J … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(iI) {
-           if (!this.source) return "";
-           let pI = this.source;
-           null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
- ... (26 more removed lines; see GitHub link above)
+       function WO(OO) {
+         OO === pO && OO === XO || (YO.current = null, UO.current = !0, ZO(!0), wO(OO), QO((DO => {
+           (0, AO.g)(DO, YM, OO)
+         }), {
+           push: !0
+         }))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3746-L3910` → after: `L2609-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2609-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2609-L2613) · [Before (L3746-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3746-L3910)

```diff
-     function nr() {
-       if (cp) return yp;
-       cp = 1;
-       const II = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (149 more removed lines; see GitHub link above)
+       function fO(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         XO !== pO && (YO.current = XO), QO((MO => {
+           (0, AO.g)(MO, YM, XO), (0, AO.g)(MO, WM, (0, yO.e)(OO)), DO && (0, AO.g)(MO, fM, null)
+         }))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L3912-L10356` → after: `L2615-L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2615-L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2615-L2651) · [Before (L3912-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L3912-L10356)

```diff
-       return yp = JI, JI.default = JI, yp
-     }
- 
-     function Cr() {
-       if (Cp) return np;
-       Cp = 1;
-       let II = nr();
- 
-       function JI(JI, iI) {
-         new II(iI).stringify(JI)
-       }
-       return np = JI, JI.default = JI, np
-     }
- 
-     function Fr() {
-       if (Np) return Fp;
- ... (6429 more removed lines; see GitHub link above)
+       if ((0, TO.useEffect)((() => {
+           null !== zO && zO !== YO.current && wO(zO)
+         }), [zO]), (0, TO.useEffect)((() => {
+           UO.current && null !== KO.current && (UO.current = !1, KO.current.scrollIntoView({
+             block: "nearest",
+             behavior: "smooth"
+           }))
+         }), [pO, kO.status]), "loading" === kO.status) return (0, xO.jsx)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: (0, xO.jsx)(RO.c, {})
+       });
+       if ("error" === kO.status) return (0, xO.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, xO.jsx)(eO.b, {
+           name: "face-dizzy"
+         }), kO.message]
+ ... (21 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L10358-L10374` → after: `L2653-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2653-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2653-L2663) · [Before (L10358-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L10358-L10374)

```diff
-             skipping: {
-               on: {
-                 BACK_TO_NORMAL: {
-                   target: "normal",
-                   actions: ["restoreSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             }
-           }
-         }, {
-           actions: {
-             setSpeed: (II, JI) => {
- ... (1 more removed lines; see GitHub link above)
+             children: [uO("studio:replaysFilterEndedAt", {
+               minutes: (0, iO.v)(gO.minute, gO.orLonger ? gO.minute : 1 / 0)
+             }), (0, xO.jsx)(eO.b, {
+               name: "xmark"
+             })]
+           }), dO.map((OO => (0, xO.jsx)(jO.X, {
+             active: LO.includes(OO),
+             onClick: () => {
+               ! function(OO) {
+                 fO(LO.includes(OO) ? LO.filter((DO => DO !== OO)) : [...LO, OO])
+               }(OO)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L10376-L10678` → after: `L2665-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2665-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2665-L2669) · [Before (L10376-L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L10376-L10678)

```diff
-             recordSpeed: Tg({
-               normalSpeed: II => II.timer.speed
-             }),
-             restoreSpeed: II => {
-               II.timer.setSpeed(II.normalSpeed)
-             }
-           }
-         })), this.speedService.start(), this.speedService.subscribe((II => {
-           this.emitter.emit(sE.StateChange, {
-             speed: II
-           })
-         })), this.mediaManager = new rw({
-           warn: this.warn.bind(this),
-           service: this.service,
-           speedService: this.speedService,
-           emitter: this.emitter,
- ... (287 more removed lines; see GitHub link above)
+             children: uO(NM[OO])
+           }, OO))), lO > 0 && (0, xO.jsx)("span", {
+             className: "StudioReplaysQuota",
+             children: uO("studio:replaysQuota", {
+               count: lO
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L10680-L10716` → after: `L2671-L2680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2671-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2671-L2680) · [Before (L10680-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L10680-L10716)

```diff
-           } else {
-             const pI = await Promise.all(II.args.map(Iw(this.imageMap, null, iI)));
-             !1 === iI.isUnchanged && this.canvasEventMap.set(JI, {
-               ...II,
-               args: pI
-             })
-           }
-         }
-       }
-       applyIncremental(II, JI) {
-         var iI, pI, rI;
-         const {
-           data: mI
-         } = II;
-         switch (mI.source) {
-           case WE.Mutation:
- ... (21 more removed lines; see GitHub link above)
+           })]
+         }), (0, xO.jsxs)("div", {
+           className: "StudioReplaysBody",
+           children: [(0, xO.jsxs)("div", {
+             className: "StudioReplaysList",
+             children: [0 === EO.length && (0, xO.jsxs)("div", {
+               className: "StudioReplaysListEmpty",
+               children: [uO("studio:replaysNoMatch"), (0, xO.jsx)(jO.X, {
+                 onClick: () => {
+                   fO([], !0)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L10718-L11241` → after: `L2682-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2682-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2682-L2710) · [Before (L10718-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L10718-L11241)

```diff
-                 delay: iI.timeOffset + II.timestamp - this.service.state.context.baselineTime
-               };
-               this.timer.addAction(pI)
-             })), this.timer.addAction({
-               doAction() {},
-               delay: II.delay - (null == (iI = mI.positions[0]) ? void 0 : iI.timeOffset)
-             });
-             break;
-           case WE.MouseInteraction: {
-             if (-1 === mI.id) break;
-             const II = new Event(NI(GE[mI.type])),
-               iI = this.mirror.YG(mI.id);
-             if (!iI) return this.debugNodeNotFound(mI, mI.id);
-             this.emitter.emit(sE.MouseInteraction, {
-               type: mI.type,
-               target: iI
- ... (508 more removed lines; see GitHub link above)
+                 children: uO("studio:replaysClearFilters")
+               })]
+             }), PO.map((OO => (0, xO.jsx)(dM, {
+               item: OO,
+               selected: OO.recordingId === XO,
+               onSelect: () => {
+                 WO(OO.recordingId)
+               }
+             }, OO.recordingId)))]
+           }), null !== XO && (0, xO.jsxs)(iM.b, {
+             level: 2,
+             surface: "page",
+             ref: KO,
+             className: HO()("StudioReplayViewer", {
+               StudioReplayViewerWaiting: qO
+             }),
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see kqlyxh.344.612efa02.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.344.d164f72e.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L10) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/344.js#L5-L24)

```diff
-   44125: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       FirebaseError: () => pI.d,
-       SDK_VERSION: () => pI.g,
-       _DEFAULT_ENTRY_NAME: () => pI.h,
-       bY: () => pI.l,
-       _addOrOverwriteComponent: () => pI.m,
-       _apps: () => pI.n,
-       _clearComponents: () => pI.q,
-       _components: () => pI.u,
-       _getProvider: () => pI.w,
-       _registerComponent: () => pI.z,
-       _removeServiceInstance: () => pI.D,
-       deleteApp: () => pI.E,
-       getApp: () => pI.J,
-       getApps: () => pI.H,
- ... (4 more removed lines; see GitHub link above)
+   43712: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => jI,
+       f: () => eI,
+       g: () => yI,
+       h: () => uk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L12-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/344.js#L12-L11249) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/344.js#L26-L27)

```diff
-     var pI = iI(44130);
-     (0, pI.O)("firebase", "9.23.0", "app")
+     var TO, SO = Object.defineProperty,
+       HO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? SO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
+       IO = Object.defineProperty,
+       uO = (OO, DO, MO) => ((OO, DO, MO) => DO in OO ? IO(OO, DO, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: MO
+       }) : OO[DO] = MO)(OO, "symbol" !== typeof DO ? DO + "" : DO, MO),
+       kO = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(kO || {});
+     const aO = {
+ ... (11222 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/345.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/345.js#L1)

```diff
- /*! For license information please see kqlyxh.345.ab677853.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.345.9e50952d.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L30` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L24) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L30)

```diff
-   44142: (II, JI, iI) => {
-     iI.d(JI, {
-       B: () => CI,
-       F: () => VI,
-       J: () => xI,
-       L: () => uI,
-       N: () => kI,
-       O: () => SI,
-       P: () => PI,
-       R: () => LI,
-       U: () => nI,
-       V: () => HI,
-       Y: () => qI,
-       Z: () => DI,
-       ab: () => XI,
-       c: () => eI,
- ... (10 more removed lines; see GitHub link above)
+   43722: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       FirebaseError: () => TO.b,
+       SDK_VERSION: () => TO.c,
+       _DEFAULT_ENTRY_NAME: () => TO.d,
+       Yq: () => TO.f,
+       _addOrOverwriteComponent: () => TO.j,
+       _apps: () => TO.m,
+       _clearComponents: () => TO.p,
+       _components: () => TO.t,
+       _getProvider: () => TO.v,
+       _registerComponent: () => TO.z,
+       _removeServiceInstance: () => TO.B,
+       deleteApp: () => TO.E,
+       getApp: () => TO.I,
+       getApps: () => TO.G,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L32-L1233` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/345.js#L26-L27) · [Before (L32-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/345.js#L32-L1233)

```diff
-     const pI = function(II) {
-         const JI = [];
-         let iI = 0;
-         for (let pI = 0; pI < II.length; pI++) {
-           let rI = II.charCodeAt(pI);
-           rI < 128 ? JI[iI++] = rI : rI < 2048 ? (JI[iI++] = rI >> 6 | 192, JI[iI++] = 63 & rI | 128) : 55296 === (64512 & rI) && pI + 1 < II.length && 56320 === (64512 & II.charCodeAt(pI + 1)) ? (rI = 65536 + ((1023 & rI) << 10) + (1023 & II.charCodeAt(++pI)), JI[iI++] = rI >> 1 … [truncated]
-         }
-         return JI
-       },
-       rI = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (1186 more removed lines; see GitHub link above)
+     var TO = MO(43728);
+     (0, TO.O)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L1)

```diff
- /*! For license information please see kqlyxh.346.5700c824.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.346.0f925a01.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L5-L18` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L5-L30) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L5-L18)

```diff
-   44159: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       getAnalytics: () => RJ,
-       getGoogleAnalyticsClientId: () => vJ,
-       initializeAnalytics: () => QJ,
-       isSupported: () => UJ,
-       logEvent: () => ii,
-       setAnalyticsCollectionEnabled: () => Ii,
-       setConsent: () => ri,
-       setCurrentScreen: () => lJ,
-       setDefaultEventParameters: () => Ji,
-       setUserId: () => zJ,
-       setUserProperties: () => BJ,
-       settings: () => OJ
+   43739: (OO, DO, MO) => {
+     MO.d(DO, {
+       B: () => QO,
+       F: () => gO,
+       G: () => rO,
+       H: () => EO,
+       L: () => xO,
+       P: () => AO,
+       S: () => pO,
+       U: () => wO,
+       W: () => PO,
+       Z: () => XO,
+       ab: () => yO,
+       b: () => zO,
+       c: () => UO,
+       cb: () => eO,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L20-L23` → after: `L32-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L32-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L32-L438) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L20-L23)

```diff
-     var pI = iI(44130),
-       rI = iI(44150),
-       mI = iI(44142),
-       EI = iI(44133);
+     const TO = function(OO) {
+         const DO = [];
+         let MO = 0;
+         for (let TO = 0; TO < OO.length; TO++) {
+           let SO = OO.charCodeAt(TO);
+           SO < 128 ? DO[MO++] = SO : SO < 2048 ? (DO[MO++] = SO >> 6 | 192, DO[MO++] = 63 & SO | 128) : 55296 === (64512 & SO) && TO + 1 < OO.length && 56320 === (64512 & OO.charCodeAt(TO + 1)) ? (SO = 65536 + ((1023 & SO) << 10) + (1023 & OO.charCodeAt(++TO)), DO[MO++] = SO >> 1 … [truncated]
+         }
+         return DO
+       },
+       SO = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (391 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L124-L129` → after: `L539-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L539-L583) · [Before (L124-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L124-L129)

```diff
-     const yI = "@firebase/installations",
-       cI = "0.6.4",
-       nI = 1e4,
-       CI = `w:${cI}`,
-       FI = "FIS_v2",
-       NI = 36e5,
+     class KO {
+       constructor(OO) {
+         this.container = OO
+       }
+       getPlatformInfoString() {
+         return this.container.getProviders().map((OO => {
+           if (function(OO) {
+               const DO = OO.getComponent();
+               return "VERSION" === (null === DO || void 0 === DO ? void 0 : DO.type)
+             }(OO)) {
+             const DO = OO.getImmediate();
+             return `${DO.library}/${DO.version}`
+           }
+           return null
+         })).filter((OO => OO)).join(" ")
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L131-L136` → after: `L585-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L585-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L585-L610) · [Before (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L131-L136)

```diff
-         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
-         "not-registered": "Firebase Installation is not registered.",
-         "installation-not-found": "Firebase Installation not found.",
-         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
-         "app-offline": "Could not process request. Application offline.",
-         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
+         [UO]: "fire-core",
+         [RO]: "fire-core-compat",
+         [eO]: "fire-analytics",
+         [jO]: "fire-analytics-compat",
+         [iO]: "fire-app-check",
+         [yO]: "fire-app-check-compat",
+         [YO]: "fire-auth",
+         [WO]: "fire-auth-compat",
+         [fO]: "fire-rtdb",
+         [NO]: "fire-rtdb-compat",
+         [lO]: "fire-fn",
+         [dO]: "fire-fn-compat",
+         [qO]: "fire-iid",
+         [hO]: "fire-iid-compat",
+         [rO]: "fire-fcm",
+         [cO]: "fire-fcm-compat",
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L138` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L612-L613) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L138)

```diff
-       VI = new mI.e("installations", "Installations", AI);
+       OD = new Map,
+       DD = new Map;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L140-L141` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L615-L620) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L140-L141)

```diff
-     function bI(II) {
-       return II instanceof mI.i && II.code.includes("request-failed")
+     function MD(OO, DO) {
+       try {
+         OO.container.rG(DO)
+       } catch (MO) {
+         AO.debug(`Component ${DO.name} failed to register with FirebaseApp ${OO.name}`, MO)
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L144-L148` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L623-L624) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L144-L148)

```diff
-     function WI(II) {
-       let {
-         projectId: JI
-       } = II;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${JI}/installations`
+     function TD(OO, DO) {
+       OO.container.addOrOverwriteComponent(DO)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L152-L167` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L628-L632) · [Before (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L152-L167)

```diff
-       return {
-         token: II.token,
-         requestStatus: 2,
-         expiresIn: (JI = II.expiresIn, Number(JI.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var JI
-     }
-     async function jI(II, JI) {
-       const iI = (await JI.json()).error;
-       return VI.create("request-failed", {
-         requestName: II,
-         serverCode: iI.code,
-         serverMessage: iI.message,
-         serverStatus: iI.status
-       })
+       const DO = OO.name;
+       if (DD.has(DO)) return AO.debug(`There were multiple attempts to register component ${DO}.`), !1;
+       DD.set(DO, OO);
+       for (const MO of OD.values()) MD(MO, OO);
+       return !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L170-L178` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L635-L639) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L170-L178)

```diff
-     function oI(II) {
-       let {
-         apiKey: JI
-       } = II;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": JI
-       })
+     function HD(OO, DO) {
+       const MO = OO.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return MO && MO.triggerHeartbeat(), OO.container.getProvider(DO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L182-L188` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L643-L644) · [Before (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L182-L188)

```diff
-       let {
-         refreshToken: iI
-       } = JI;
-       const pI = oI(II);
-       return pI.append("Authorization", function(II) {
-         return `${FI} ${II}`
-       }(iI)), pI
+       let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GO;
+       HD(OO, DO).clearInstance(MO)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L190-L192` → after: `L646-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L646-L648) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L190-L192)

```diff
-     async function sI(II) {
-       const JI = await II();
-       return JI.status >= 500 && JI.status < 600 ? II() : JI
+ 
+     function uD() {
+       DD.clear()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L196-L198` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L701-L727) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L196-L198)

```diff
-       return new Promise((JI => {
-         setTimeout(JI, II)
-       }))
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         MO = OO;
+       if ("object" !== typeof DO) {
+         DO = {
+           name: DO
+         }
+       }
+       const SO = Object.assign({
+           name: GO,
+           automaticDataCollectionEnabled: !1
+         }, DO),
+         IO = SO.name;
+       if ("string" !== typeof IO || !IO) throw aD.create("bad-app-name", {
+         appName: String(IO)
+       });
+       if (MO || (MO = (0, HO.x)()), !MO) throw aD.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L203-L214` → after: `L731-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L731-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L731-L737) · [Before (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L203-L214)

```diff
-       try {
-         const II = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(II), II[0] = 112 + II[0] % 16;
-         const JI = function(II) {
-           const JI = (iI = II, btoa(String.fromCharCode(...iI)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var iI;
-           return JI.substr(0, 22)
-         }(II);
-         return SI.test(JI) ? JI : ""
-       } catch (II) {
-         return ""
-       }
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
+       const DO = OD.get(OO);
+       if (!DO && OO === GO && (0, HO.x)()) return gD();
+       if (!DO) throw aD.create("no-app", {
+         appName: OO
+       });
+       return DO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L217-L218` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L740-L741) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L217-L218)

```diff
-     function dI(II) {
-       return `${II.appName}!${II.appId}`
+     function ED() {
+       return Array.from(OD.values())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L220-L232` → after: `L743-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L743-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L743-L745) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L220-L232)

```diff
-     const aI = new Map;
- 
-     function OI(II, JI) {
-       const iI = dI(II);
-       YI(iI, JI),
-         function(II, JI) {
-           const iI = QI();
-           iI && iI.postMessage({
-             key: II,
-             fid: JI
-           });
-           UI()
-         }(iI, JI)
+     async function PD(OO) {
+       const DO = OO.name;
+       OD.has(DO) && (OD.delete(DO), await Promise.all(OO.container.getProviders().map((OO => OO.delete()))), OO.isDeleted = !0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L235-L238` → after: `L748-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L748-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L748-L761) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L235-L238)

```diff
-     function YI(II, JI) {
-       const iI = aI.get(II);
-       if (iI)
-         for (const pI of iI) pI(JI)
+     function xD(OO, DO, MO) {
+       var SO;
+       let HO = null !== (SO = nO[OO]) && void 0 !== SO ? SO : OO;
+       MO && (HO += `-${MO}`);
+       const IO = HO.match(/\s|\//),
+         uO = DO.match(/\s|\//);
+       if (IO || uO) {
+         const OO = [`Unable to register library "${HO}" with version "${DO}":`];
+         return IO && OO.push(`library name "${HO}" contains illegal characters (whitespace or "/")`), IO && uO && OO.push("and"), uO && OO.push(`version name "${DO}" contains illegal characters (whitespace or "/")`), void AO.warn(OO.join(" "))
+       }
+       SD(new TO.f(`${HO}-version`, (() => ({
+         library: HO,
+         version: DO
+       })), "VERSION"))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L242-L245` → after: `L764-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L764-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L764-L766) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L242-L245)

```diff
-     function QI() {
-       return !RI && "BroadcastChannel" in self && (RI = new BroadcastChannel("[Firebase] FID Change"), RI.onmessage = II => {
-         YI(II.data.key, II.data.fid)
-       }), RI
+     function XD(OO, DO) {
+       if (null !== OO && "function" !== typeof OO) throw aD.create("invalid-log-argument");
+       (0, SO.n)(OO, DO)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L248-L249` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L769-L770) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L248-L249)

```diff
-     function UI() {
-       0 === aI.size && RI && (RI.close(), RI = null)
+     function pD(OO) {
+       (0, SO.m)(OO)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L251` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L772) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L251)

```diff
-     const lI = "firebase-installations-store";
+     const wD = "firebase-heartbeat-store";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L265-L267` → after: `L786-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L786-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L786-L788) · [Before (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L265-L267)

```diff
-           pI(XI(EI.result), II.oldVersion, II.newVersion, XI(EI.transaction))
-         })), iI && EI.addEventListener("blocked", (() => iI())), gI.then((II => {
-           mI && II.addEventListener("close", (() => mI())), rI && II.addEventListener("versionchange", (() => rI()))
+           TO(xO(IO.result), OO.oldVersion, OO.newVersion, xO(IO.transaction), OO)
+         })), MO && IO.addEventListener("blocked", (OO => MO(OO.oldVersion, OO.newVersion, OO))), uO.then((OO => {
+           HO && OO.addEventListener("close", (() => HO())), SO && OO.addEventListener("versionchange", (OO => SO(OO.oldVersion, OO.newVersion, OO)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L269` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L790) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L269)

```diff
-       }("firebase-installations-database", 1, {
+       }("firebase-heartbeat-database", 1, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L273` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L794-L798) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L273)

```diff
-       })), vI
+       }).catch((OO => {
+         throw aD.create("idb-open", {
+           originalErrorMessage: OO.message
+         })
+       }))), CD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L276-L285` → after: `L801-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L801-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L801-L813) · [Before (L276-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L276-L285)

```diff
-       const iI = dI(II),
-         pI = (await zI()).transaction(lI, "readwrite"),
-         rI = pI.objectStore(lI),
-         mI = await rI.get(iI);
-       return await rI.put(JI, iI), await pI.done, mI && mI.fid === JI.fid || OI(II, JI.fid), JI
-     }
-     async function IJ(II) {
-       const JI = dI(II),
-         iI = (await zI()).transaction(lI, "readwrite");
-       await iI.objectStore(lI).delete(JI), await iI.done
+       try {
+         const MO = (await ZD()).transaction(wD, "readwrite"),
+           TO = MO.objectStore(wD);
+         await TO.put(DO, UD(OO)), await MO.done
+       } catch (MO) {
+         if (MO instanceof HO.f) AO.warn(MO.message);
+         else {
+           const OO = aD.create("idb-set", {
+             originalErrorMessage: null === MO || void 0 === MO ? void 0 : MO.message
+           });
+           AO.warn(OO.message)
+         }
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L287-L293` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L815-L817) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L287-L293)

```diff
-     async function JJ(II, JI) {
-       const iI = dI(II),
-         pI = (await zI()).transaction(lI, "readwrite"),
-         rI = pI.objectStore(lI),
-         mI = await rI.get(iI),
-         EI = JI(mI);
-       return void 0 === EI ? await rI.delete(iI) : await rI.put(EI, iI), await pI.done, !EI || mI && mI.fid === EI.fid || OI(II, EI.fid), EI
+ 
+     function UD(OO) {
+       return `${OO.name}!${OO.options.appId}`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L295-L310` → after: `L819-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L819-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L819-L851) · [Before (L295-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L295-L310)

```diff
-     async function iJ(II) {
-       let JI;
-       const iI = await JJ(II.appConfig, (iI => {
-         const pI = function(II) {
-             const JI = II || {
-               fid: TI(),
-               registrationStatus: 0
-             };
-             return mJ(JI)
-           }(iI),
-           rI = function(II, JI) {
-             if (0 === JI.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: JI,
-                   registrationPromise: Promise.reject(VI.create("app-offline"))
+     class sD {
+       constructor(OO) {
+         this.container = OO, this._heartbeatsCache = null;
+         const DO = this.container.getProvider("app").getImmediate();
+         this.HSO = new RD(DO), this._heartbeatsCachePromise = this.HSO.read().then((OO => (this._heartbeatsCache = OO, OO)))
+       }
+       async triggerHeartbeat() {
+         const OO = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           DO = AD();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== DO && !this._heartbeatsCache.heartbeats.some((OO => OO.date === DO))) return this._heartbeatsCache.heartbeats.push({
+           date: DO,
+           agent: OO
+         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((OO => {
+           const DO = new Date(OO.date).valueOf();
+           return Date.now() - DO <= 2592e6
+         })), this.HSO.overwrite(this._heartbeatsCache)
+ ... (17 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L313-L370` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L860) · [Before (L313-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L313-L370)

```diff
-               const iI = {
-                   fid: JI.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 pI = async function(II, JI) {
-                   try {
-                     const iI = await async function(II, JI) {
-                       let {
-                         appConfig: iI,
-                         heartbeatServiceProvider: pI
-                       } = II, {
-                         fid: rI
-                       } = JI;
-                       const mI = WI(iI),
-                         EI = oI(iI),
- ... (42 more removed lines; see GitHub link above)
+               TO = TO.slice(1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L372-L376` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L862-L864) · [Before (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L372-L376)

```diff
-             return 1 === JI.registrationStatus ? {
-               installationEntry: JI,
-               registrationPromise: pJ(II)
-             } : {
-               installationEntry: JI
+             return {
+               heartbeatsToSend: MO,
+               unsentEntries: TO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L378-L385` → after: `L866-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L866-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L866-L871) · [Before (L378-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L378-L385)

```diff
-           }(II, pI);
-         return JI = rI.registrationPromise, rI.installationEntry
-       }));
-       return "" === iI.fid ? {
-         installationEntry: await JI
-       } : {
-         installationEntry: iI,
-         registrationPromise: JI
+           }(this._heartbeatsCache.heartbeats),
+           TO = (0, HO.k)(JSON.stringify({
+             version: 2,
+             heartbeats: DO
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = OO, MO.length > 0 ? (this._heartbeatsCache.heartbeats = MO, await this.HSO.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.HSO.overwrite(this._heartbeatsCache)), TO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L408-L413` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L875-L876) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L408-L413)

```diff
-     function mJ(II) {
-       return 1 === (JI = II).registrationStatus && JI.registrationTime + nI < Date.now() ? {
-         fid: II.fid,
-         registrationStatus: 0
-       } : II;
-       var JI
+     function AD() {
+       return (new Date).toISOString().substring(0, 10)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L415-L432` → after: `L878-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L878-L880) · [Before (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L415-L432)

```diff
-     async function EJ(II, JI) {
-       let {
-         appConfig: iI,
-         heartbeatServiceProvider: pI
-       } = II;
-       const rI = function(II, JI) {
-           let {
-             fid: iI
-           } = JI;
-           return `${WI(II)}/${iI}/authTokens:generate`
-         }(iI, JI),
-         mI = fI(iI, JI),
-         EI = pI.getImmediate({
-           optional: !0
-         });
-       if (EI) {
- ... (2 more removed lines; see GitHub link above)
+     class RD {
+       constructor(OO) {
+         this.app = OO, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L434-L447` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L882-L883) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L434-L447)

```diff
-       const gI = {
-           installation: {
-             sdkVersion: CI,
-             appId: iI.appId
-           }
-         },
-         wI = {
-           method: "POST",
-           headers: mI,
-           body: JSON.stringify(gI)
-         },
-         MI = await sI((() => fetch(rI, wI)));
-       if (MI.ok) {
-         return GI(await MI.json())
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, HO.U)() && (0, HO.gb)().then((() => !0)).catch((() => !1))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L449-L479` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L885-L887) · [Before (L449-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L449-L479)

```diff
-       throw await jI("Generate Auth Token", MI)
-     }
-     async function gJ(II) {
-       let JI, iI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const pI = await JJ(II.appConfig, (pI => {
-         if (!MJ(pI)) throw VI.create("not-registered");
-         const rI = pI.authToken;
-         if (!iI && function(II) {
-             return 2 === II.requestStatus && ! function(II) {
-               const JI = Date.now();
-               return JI < II.creationTime || II.creationTime + II.expiresIn < JI + NI
-             }(II)
-           }(rI)) return pI;
-         if (1 === rI.requestStatus) return JI = async function(II, JI) {
-           let iI = await wJ(II.appConfig);
-           for (; 1 === iI.authToken.requestStatus;) await tI(100), iI = await wJ(II.appConfig);
- ... (15 more removed lines; see GitHub link above)
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(OO) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L481-L485` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L889-L890) · [Before (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L481-L485)

```diff
-               const iI = await EJ(II, JI),
-                 pI = Object.assign(Object.assign({}, JI), {
-                   authToken: iI
-                 });
-               return await BI(II.appConfig, pI), iI
+               const DO = await ZD();
+               return await DO.transaction(wD).objectStore(wD).get(UD(OO))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L487-L491` → after: `L892-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L892-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L892-L895) · [Before (L487-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L487-L491)

```diff
-               if (!bI(iI) || 401 !== iI.customData.serverCode && 404 !== iI.customData.serverCode) {
-                 const iI = Object.assign(Object.assign({}, JI), {
-                   authToken: {
-                     requestStatus: 0
-                   }
+               if (DO instanceof HO.f) AO.warn(DO.message);
+               else {
+                 const OO = aD.create("idb-get", {
+                   originalErrorMessage: null === DO || void 0 === DO ? void 0 : DO.message
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L493-L495` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L897-L898) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L493-L495)

```diff
-                 await BI(II.appConfig, iI)
-               } else await IJ(II.appConfig);
-               throw iI
+                 AO.warn(OO.message)
+               }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L497-L509` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L900-L901) · [Before (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L497-L509)

```diff
-           }(II, iI), iI
-         }
-       }));
-       return JI ? await JI : pI.authToken
-     }
- 
-     function wJ(II) {
-       return JJ(II, (II => {
-         if (!MJ(II)) throw VI.create("not-registered");
-         const JI = II.authToken;
-         return 1 === (iI = JI).requestStatus && iI.requestTime + nI < Date.now() ? Object.assign(Object.assign({}, II), {
-           authToken: {
-             requestStatus: 0
+           }(this.app) || {
+             heartbeats: []
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L563-L571` → after: `L905-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L905-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L905-L925) · [Before (L563-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L563-L571)

```diff
-           getId: () => async function(II) {
-             const JI = II,
-               {
-                 installationEntry: iI,
-                 registrationPromise: pI
-               } = await iJ(JI);
-             return pI ? pI.catch(console.error) : gJ(JI).catch(console.error), iI.fid
-           }(iI),
-           getToken: II => uJ(iI, II)
+           heartbeats: []
+         }
+       }
+       async overwrite(OO) {
+         var DO;
+         if (await this._canUseIndexedDBPromise) {
+           const MO = await this.read();
+           return KD(this.app, {
+             lastSentHeartbeatDate: null !== (DO = OO.lastSentHeartbeatDate) && void 0 !== DO ? DO : MO.lastSentHeartbeatDate,
+             heartbeats: OO.heartbeats
+           })
+         }
+       }
+       async add(OO) {
+         var DO;
+         if (await this._canUseIndexedDBPromise) {
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L605-L617` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L931-L934) · [Before (L605-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L605-L617)

```diff
-       return Promise.all(II.map((II => II.catch((II => II)))))
-     }
- 
-     function KJ(II, JI) {
-       const iI = function(II, JI) {
-           let iI;
-           return window.trustedTypes && (iI = window.trustedTypes.createPolicy(II, JI)), iI
-         }("firebase-js-sdk-policy", {
-           createScriptURL: hJ
-         }),
-         pI = document.createElement("script"),
-         rI = `${LJ}?l=${II}&id=${JI}`;
-       pI.src = iI ? null === iI || void 0 === iI ? void 0 : iI.createScriptURL(rI) : rI, pI.async = !0, document.head.appendChild(pI)
+       return (0, HO.k)(JSON.stringify({
+         version: 2,
+         heartbeats: OO
+       })).length
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L619-L675` → after: `L936-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L936-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L936-L947) · [Before (L619-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L619-L675)

```diff
- 
-     function yJ(II, JI, iI, pI) {
-       return async function(rI) {
-         try {
-           for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
-           if ("event" === rI) {
-             const [pI, rI] = EI;
-             await async function(II, JI, iI, pI, rI) {
-               try {
-                 let mI = [];
-                 if (rI && rI.send_to) {
-                   let II = rI.send_to;
-                   Array.isArray(II) || (II = [II]);
-                   const pI = await ZJ(iI);
-                   for (const iI of II) {
-                     const II = pI.find((II => II.measurementId === iI)),
- ... (41 more removed lines; see GitHub link above)
+     var eD;
+     eD = "", SD(new TO.f("platform-logger", (OO => new KO(OO)), "PRIVATE")), SD(new TO.f("heartbeat", (OO => new sD(OO)), "PRIVATE")), xD(UO, sO, eD), xD(UO, sO, "esm2017"), xD("fire-js", "")
+   },
+   43732: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO,
+       f: () => SO
+     });
+     var TO = MO(43739);
+     class SO {
+       constructor(OO, DO, MO) {
+         this.name = OO, this.instanceFactory = DO, this.type = MO, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L677-L682` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L949-L950) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L677-L682)

```diff
-     }
-     const cJ = new class {
-       constructor() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = II, this.intervalMillis = JI
+       setInstantiationMode(OO) {
+         return this.instantiationMode = OO, this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L684-L685` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L952-L953) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L684-L685)

```diff
-       getThrottleMetadata(II) {
-         return this.throttleMetadata[II]
+       setMultipleInstances(OO) {
+         return this.multipleInstances = OO, this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L687-L688` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L955-L956) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L687-L688)

```diff
-       setThrottleMetadata(II, JI) {
-         this.throttleMetadata[II] = JI
+       setServiceProps(OO) {
+         return this.serviceProps = OO, this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L690-L691` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L958-L959) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L690-L691)

```diff
-       deleteThrottleMetadata(II) {
-         delete this.throttleMetadata[II]
+       setInstanceCreatedCallback(OO) {
+         return this.onInstanceCreated = OO, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L730-L758` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L962-L965) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L730-L758)

```diff
-     async function FJ(II, JI, iI) {
-       let {
-         throttleEndTimeMillis: pI,
-         backoffCount: rI
-       } = JI, EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cJ;
-       var gI;
-       const {
-         appId: wI,
-         measurementId: MI
-       } = II;
-       try {
-         await
-         function(II, JI) {
-           return new Promise(((iI, pI) => {
-             const rI = Math.max(JI - Date.now(), 0),
-               mI = setTimeout(iI, rI);
- ... (13 more removed lines; see GitHub link above)
+     const HO = "[DEFAULT]";
+     class IO {
+       constructor(OO, DO) {
+         this.name = OO, this.container = DO, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L760-L771` → after: `L967-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L967-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L967-L1012) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L760-L771)

```diff
-       try {
-         const JI = await async function(II) {
-           var JI;
-           const {
-             appId: iI,
-             apiKey: pI
-           } = II, rI = {
-             method: "GET",
-             headers: nJ(pI)
-           }, mI = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", iI), EI = await fetch(mI, rI);
-           if (200 !== EI.status && 304 !== EI.status) {
-             let II = "";
+       get(OO) {
+         const DO = this.normalizeInstanceIdentifier(OO);
+         if (!this.instancesDeferred.has(DO)) {
+           const OO = new TO.b;
+           if (this.instancesDeferred.set(DO, OO), this.isInitialized(DO) || this.shouldAutoInitialize()) try {
+             const MO = this.getOrInitializeService({
+               instanceIdentifier: DO
+             });
+             MO && OO.resolve(MO)
+           } catch (MO) {}
+         }
+         return this.instancesDeferred.get(DO).promise
+       }
+       getImmediate(OO) {
+         var DO;
+         const MO = this.normalizeInstanceIdentifier(null === OO || void 0 === OO ? void 0 : OO.identifier),
+ ... (30 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L773-L774` → after: `L1014-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1014-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1014-L1017) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L773-L774)

```diff
-               const iI = await EI.json();
-               (null === (JI = iI.error) || void 0 === JI ? void 0 : JI.message) && (II = iI.error.message)
+               const OO = this.getOrInitializeService({
+                 instanceIdentifier: TO
+               });
+               MO.resolve(OO)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L804-L807` → after: `L1022-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1022-L1024) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L804-L807)

```diff
-     }
-     class NJ {
-       constructor() {
-         this.listeners = []
+       clearInstance() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         this.instancesDeferred.delete(OO), this.instancesOptions.delete(OO), this.instances.delete(OO)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L809-L810` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1026-L1028) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L809-L810)

```diff
-       addEventListener(II) {
-         this.listeners.push(II)
+       async delete() {
+         const OO = Array.from(this.instances.values());
+         await Promise.all([...OO.filter((OO => "INTERNAL" in OO)).map((OO => OO.INTERNAL.delete())), ...OO.filter((OO => "_delete" in OO)).map((OO => OO._delete()))])
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L812-L813` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1030-L1031) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((II => II()))
+       isComponentSet() {
+         return null != this.component
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L815-L840` → after: `L1033-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1033-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1033-L1053) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L815-L840)

```diff
-     }
-     let AJ, VJ;
- 
-     function bJ(II) {
-       VJ = II
-     }
- 
-     function WJ(II) {
-       AJ = II
-     }
-     async function GJ(II, JI, iI, pI, rI, EI, gI) {
-       var wI;
-       const MI = CJ(II);
-       MI.then((JI => {
-         iI[JI.measurementId] = JI.appId, II.options.measurementId && JI.measurementId !== II.options.measurementId && XJ.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${JI.measurement … [truncated]
-       })).catch((II => XJ.error(II))), JI.push(MI);
- ... (10 more removed lines; see GitHub link above)
+       isInitialized() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         return this.instances.has(OO)
+       }
+       getOptions() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HO;
+         return this.instancesOptions.get(OO) || {}
+       }
+       initialize() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         const {
+           options: DO = {}
+         } = OO, MO = this.normalizeInstanceIdentifier(OO.instanceIdentifier);
+         if (this.isInitialized(MO)) throw Error(`${this.name}(${MO}) has already been initialized`);
+         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
+         const TO = this.getOrInitializeService({
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L842-L851` → after: `L1055-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1055-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1055-L1094) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L842-L851)

```diff
-         return !0
-       }().then((II => II ? pI.getId() : void 0)), [xI, kI] = await Promise.all([MI, uI]);
-       (function(II) {
-         const JI = window.document.getElementsByTagName("script");
-         for (const iI of Object.values(JI))
-           if (iI.src && iI.src.includes(LJ) && iI.src.includes(II)) return iI;
-         return null
-       })(EI) || KJ(EI, xI.measurementId), VJ && (rI("consent", "default", VJ), bJ(void 0)), rI("js", new Date);
-       const eI = null !== (wI = null === gI || void 0 === gI ? void 0 : gI.config) && void 0 !== wI ? wI : {};
-       return eI.origin = "firebase", eI.update = !0, null != kI && (eI.firebase_id = kI), rI("config", xI.measurementId, eI), AJ && (rI("set", AJ), WJ(void 0)), xI.measurementId
+         return TO
+       }
+       dL(OO, DO) {
+         var MO;
+         const TO = this.normalizeInstanceIdentifier(DO),
+           SO = null !== (MO = this.onInitCallbacks.get(TO)) && void 0 !== MO ? MO : new Set;
+         SO.add(OO), this.onInitCallbacks.set(TO, SO);
+         const HO = this.instances.get(TO);
+         return HO && OO(HO, TO), () => {
+           SO.delete(OO)
+         }
+       }
+       invokeOnInitCallbacks(OO, DO) {
+         const MO = this.onInitCallbacks.get(DO);
+         if (MO)
+           for (const SO of MO) try {
+ ... (24 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L855` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1098) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L855)

```diff
-         this.app = II
+         this.name = OO, this.providers = new Map
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L857-L858` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1100-L1103) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L857-L858)

```diff
-       _delete() {
-         return delete oJ[this.app.options.appId], Promise.resolve()
+       rG(OO) {
+         const DO = this.getProvider(OO.name);
+         if (DO.isComponentSet()) throw new Error(`Component ${OO.name} has already been registered with ${this.name}`);
+         DO.setComponent(OO)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L860-L911` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1105-L1106) · [Before (L860-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L860-L911)

```diff
-     }
-     let oJ = {},
-       fJ = [];
-     const sJ = {};
-     let tJ, SJ, TJ = "dataLayer",
-       dJ = "gtag",
-       aJ = !1;
- 
-     function OJ(II) {
-       if (aJ) throw qJ.create("already-initialized");
-       II.dataLayerName && (TJ = II.dataLayerName), II.gtagName && (dJ = II.gtagName)
-     }
- 
-     function YJ(II, JI, iI) {
-       ! function() {
-         const II = [];
- ... (36 more removed lines; see GitHub link above)
+       addOrOverwriteComponent(OO) {
+         this.getProvider(OO.name).isComponentSet() && this.providers.delete(OO.name), this.rG(OO)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L913-L943` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1108-L1114) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L913-L943)

```diff
-       oJ[pI] = GJ(II, fJ, sJ, JI, tJ, TJ, iI);
-       return new jJ(II)
-     }
- 
-     function RJ() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.J)();
-       II = (0, mI.O)(II);
-       const JI = (0, pI.w)(II, DJ);
-       return JI.isInitialized() ? JI.getImmediate() : QJ(II)
-     }
- 
-     function QJ(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const iI = (0, pI.w)(II, DJ);
-       if (iI.isInitialized()) {
-         const II = iI.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       getProvider(OO) {
+         if (this.providers.has(OO)) return this.providers.get(OO);
+         const DO = new IO(OO, this);
+         return this.providers.set(OO, DO), DO
+       }
+       getProviders() {
+         return Array.from(this.providers.values())
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L946-L999` → after: `L1117-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1117-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1117-L1200) · [Before (L946-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L946-L999)

```diff
- 
-     function lJ(II, JI, iI) {
-       II = (0, mI.O)(II), async function(II, JI, iI, pI) {
-         if (pI && pI.global) return II("set", {
-           screen_name: iI
-         }), Promise.resolve();
-         II("config", await JI, {
-           update: !0,
-           screen_name: iI
-         })
-       }(SJ, oJ[II.app.options.appId], JI, iI).catch((II => XJ.error(II)))
-     }
-     async function vJ(II) {
-       return II = (0, mI.O)(II), async function(II, JI) {
-         const iI = await JI;
-         return new Promise(((JI, pI) => {
- ... (38 more removed lines; see GitHub link above)
+   },
+   43748: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       i: () => aO,
+       m: () => QO,
+       n: () => LO
+     });
+     const TO = [];
+     var SO;
+     ! function(OO) {
+       OO[OO.DEBUG = 0] = "DEBUG", OO[OO.VERBOSE = 1] = "VERBOSE", OO[OO.INFO = 2] = "INFO", OO[OO.WARN = 3] = "WARN", OO[OO.ERROR = 4] = "ERROR", OO[OO.SILENT = 5] = "SILENT"
+     }(SO || (SO = {}));
+     const HO = {
+         debug: SO.DEBUG,
+         verbose: SO.VERBOSE,
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L1003-L1015` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1204-L1206) · [Before (L1003-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L1003-L1015)

```diff
-       SJ ? SJ("set", II) : WJ(II)
-     }
- 
-     function ii(II, JI, iI, pI) {
-       II = (0, mI.O)(II), async function(II, JI, iI, pI, rI) {
-         if (rI && rI.global) II("event", iI, pI);
-         else {
-           const rI = await JI;
-           II("event", iI, Object.assign(Object.assign({}, pI), {
-             send_to: rI
-           }))
-         }
-       }(SJ, oJ[II.app.options.appId], JI, iI, pI).catch((II => XJ.error(II)))
+       TO.forEach((DO => {
+         DO.setLogLevel(OO)
+       }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L1018-L1032` → after: `L1209-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1209-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1209-L1230) · [Before (L1018-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L1018-L1032)

```diff
-     function ri(II) {
-       SJ ? SJ("consent", "update", II) : bJ(II)
-     }
-     const mi = "@firebase/analytics",
-       Ei = "0.10.0";
-     (0, pI.z)(new EI.f(DJ, ((II, JI) => {
-       let {
-         options: iI
-       } = JI;
-       return YJ(II.getProvider("app").getImmediate(), II.getProvider("installations-internal").getImmediate(), iI)
-     }), "PUBLIC")), (0, pI.z)(new EI.f("analytics-internal", (function(II) {
-       try {
-         const JI = II.getProvider(DJ).getImmediate();
-         return {
-           logEvent: (II, iI, pI) => ii(JI, II, iI, pI)
+     function LO(OO, DO) {
+       for (const MO of TO) {
+         let TO = null;
+         DO && DO.level && (TO = HO[DO.level]), MO.userLogHandler = null === OO ? null : function(DO, MO) {
+           for (var HO = arguments.length, IO = new Array(HO > 2 ? HO - 2 : 0), uO = 2; uO < HO; uO++) IO[uO - 2] = arguments[uO];
+           const kO = IO.map((OO => {
+             if (null == OO) return null;
+             if ("string" === typeof OO) return OO;
+             if ("number" === typeof OO || "boolean" === typeof OO) return OO.toString();
+             if (OO instanceof Error) return OO.message;
+             try {
+               return JSON.stringify(OO)
+             } catch (DO) {
+               return null
+             }
+           })).filter((OO => OO)).join(" ");
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L1039` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/346.js#L1233) · [Before (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/346.js#L1039)

```diff
-     }), "PRIVATE")), (0, pI.O)(mi, Ei), (0, pI.O)(mi, Ei, "esm2017")
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L1)

```diff
- /*! For license information please see kqlyxh.347.8907144f.chunk.js.LICENSE.txt */
+ /*! For license information please see kq0h7.347.eacdcae6.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L3074` → after: `L5-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L5-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L229) · [Before (L5-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L3074)

```diff
-     44161: (II, JI, iI) => {
-         iI.r(JI), iI.d(JI, {
-           ActionCodeOperation: () => kI,
-           ActionCodeURL: () => vJ,
-           AuthCredential: () => sJ,
-           AuthErrorCodes: () => XI,
-           EmailAuthCredential: () => YJ,
-           EmailAuthProvider: () => BJ,
-           FacebookAuthProvider: () => ri,
-           FactorId: () => wI,
-           GithubAuthProvider: () => Ei,
-           GoogleAuthProvider: () => mi,
-           OAuthCredential: () => QJ,
-           OAuthProvider: () => ii,
-           OperationType: () => xI,
-           PhoneAuthCredential: () => lJ,
- ... (3054 more removed lines; see GitHub link above)
+   43754: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getAnalytics: () => tD,
+       getGoogleAnalyticsClientId: () => bD,
+       initializeAnalytics: () => oD,
+       isSupported: () => vD,
+       logEvent: () => MM,
+       setAnalyticsCollectionEnabled: () => OM,
+       setConsent: () => TM,
+       setCurrentScreen: () => VD,
+       setDefaultEventParameters: () => DM,
+       setUserId: () => GD,
+       setUserProperties: () => nD,
+       settings: () => mD
+     });
+     var TO = MO(43728),
+ ... (209 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3076-L3228` → after: `L231-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L231-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L231-L301) · [Before (L3076-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3076-L3228)

```diff
-           return new Gp(pI).toPromise()
-         }
- 
-         function sp(II, JI) {
-           const iI = jp(II, !0).delete(JI);
-           return new Gp(iI).toPromise()
-         }
-         class tp {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
-           }
-           async _openDb() {
-             return this.db || (this.db = await op()), this.db
-           }
-           async _withRetries(II) {
-             let JI = 0;
- ... (137 more removed lines; see GitHub link above)
+           vO()
+         }(MO, DO)
+     }
+ 
+     function FO(OO, DO) {
+       const MO = BO.get(OO);
+       if (MO)
+         for (const TO of MO) TO(DO)
+     }
+     let tO = null;
+ 
+     function oO() {
+       return !tO && "BroadcastChannel" in self && (tO = new BroadcastChannel("[Firebase] FID Change"), tO.onmessage = OO => {
+         FO(OO.data.key, OO.data.fid)
+       }), tO
+     }
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3230-L3375` → after: `L303-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L303-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L303-L311) · [Before (L3230-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3230-L3375)

```diff
-             const pI = "string" === typeof II ? document.getElementById(II) : II;
-             nI(pI, "argument-error", {
-               appName: JI
-             }), this.container = pI, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
-           getResponse() {
-             return this.checkIfDeleted(), this.responseToken
-           }
-           delete() {
-             this.checkIfDeleted(), this.deleted = !0, this.timerId && (clearTimeout(this.timerId), this.timerId = null), this.container.removeEventListener("click", this.clickHandler)
-           }
-           execute() {
-             this.checkIfDeleted(), this.timerId || (this.timerId = window.setTimeout((() => {
-               this.responseToken = function(II) {
-                 const JI = [],
-                   iI = "1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
- ... (130 more removed lines; see GitHub link above)
+             return HD(DO)
+           }(MO),
+           SO = function(OO, DO) {
+             if (0 === DO.registrationStatus) {
+               if (!navigator.onLine) {
+                 return {
+                   installationEntry: DO,
+                   registrationPromise: Promise.reject(iO.create("app-offline"))
+                 }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3377-L3458` → after: `L313-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L313-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L313-L364) · [Before (L3377-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3377-L3458)

```diff
-               this.widgetId = this.getAssertedRecaptcha().render(II, this.parameters)
-             }
-             return this.widgetId
-           }
-           async init() {
-             nI(AI() && !Ap(), this.auth, "internal-error"), await
-             function() {
-               let II = null;
-               return new Promise((JI => {
-                 "complete" !== document.readyState ? (II = () => JI(), window.addEventListener("load", II)) : JI()
-               })).catch((JI => {
-                 throw II && window.removeEventListener("load", II), JI
-               }))
-             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
-             const II = await async function(II) {
-               return (await sI(II, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
- ... (66 more removed lines; see GitHub link above)
+               const MO = {
+                   fid: DO.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 TO = async function(OO, DO) {
+                   try {
+                     const MO = await async function(OO, DO) {
+                       let {
+                         appConfig: MO,
+                         heartbeatServiceProvider: TO
+                       } = OO, {
+                         fid: SO
+                       } = DO;
+                       const HO = WO(MO),
+                         IO = lO(MO),
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3460-L3461` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L366-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L366-L369) · [Before (L3460-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3460-L3461)

```diff
-                 });
-                 return EI.phoneResponseInfo.sessionInfo
+                 }(OO, MO);
+               return {
+                 installationEntry: MO,
+                 registrationPromise: TO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3474-L3556` → after: `L372-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L372-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L372-L422) · [Before (L3474-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3474-L3556)

```diff
-           } finally {
-             iI._reset()
-           }
-         }
-         async function pr(II, JI) {
-           await Hi((0, pI.O)(II), JI)
-         }
-         class rr {
-           constructor(II) {
-             this.providerId = rr.PROVIDER_ID, this.auth = bJ(II)
-           }
-           verifyPhoneNumber(II, JI) {
-             return ir(this.auth, II, (0, pI.O)(JI))
-           }
-           static credential(II, JI) {
-             return lJ._fromVerification(II, JI)
- ... (67 more removed lines; see GitHub link above)
+             return 1 === DO.registrationStatus ? {
+               installationEntry: DO,
+               registrationPromise: TD(OO)
+             } : {
+               installationEntry: DO
+             }
+           }(OO, TO);
+         return DO = SO.registrationPromise, SO.installationEntry
+       }));
+       return "" === MO.fid ? {
+         installationEntry: await DO
+       } : {
+         installationEntry: MO,
+         registrationPromise: DO
+       }
+     }
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3558-L3587` → after: `L424-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L424-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L424-L470) · [Before (L3558-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3558-L3587)

```diff
-           return nI(iI, JI, "internal-error"), Hi(iI, new Er(II), II.bypassAuthState)
-         }
-         class ur {
-           constructor(II, JI, iI, pI) {
-             let rI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-             this.auth = II, this.resolver = iI, this.user = pI, this.bypassAuthState = rI, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(JI) ? JI : [JI]
-           }
-           execute() {
-             return new Promise((async (II, JI) => {
-               this.pendingPromise = {
-                 resolve: II,
-                 reject: JI
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (iI) {
- ... (14 more removed lines; see GitHub link above)
+           return `${WO(OO)}/${MO}/authTokens:generate`
+         }(MO, DO),
+         HO = dO(MO, DO),
+         IO = TO.getImmediate({
+           optional: !0
+         });
+       if (IO) {
+         const OO = await IO.getHeartbeatsHeader();
+         OO && HO.append("x-firebase-client", OO)
+       }
+       const uO = {
+           installation: {
+             sdkVersion: RO,
+             appId: MO.appId
+           }
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3589-L3595` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L472-L473) · [Before (L3589-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3589-L3595)

```diff
-               auth: this.auth,
-               requestUri: JI,
-               sessionId: iI,
-               tenantId: rI || void 0,
-               postBody: pI || void 0,
-               user: this.user,
-               bypassAuthState: this.bypassAuthState
+               requestStatus: 1,
+               requestTime: Date.now()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3598` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L481-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L481-L485) · [Before (L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3598)

```diff
-               this.resolve(await this.getIdpTask(EI)(gI))
+               const MO = await ID(OO, DO),
+                 TO = Object.assign(Object.assign({}, DO), {
+                   authToken: MO
+                 });
+               return await nO(OO.appConfig, TO), MO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3600-L3618` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L487-L495) · [Before (L3600-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3600-L3618)

```diff
-               this.reject(wI)
-             }
-           }
-           onError(II) {
-             this.reject(II)
-           }
-           getIdpTask(II) {
-             switch (II) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return gr;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return Mr;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
- ... (3 more removed lines; see GitHub link above)
+               if (!YO(MO) || 401 !== MO.customData.serverCode && 404 !== MO.customData.serverCode) {
+                 const MO = Object.assign(Object.assign({}, DO), {
+                   authToken: {
+                     requestStatus: 0
+                   }
+                 });
+                 await nO(OO.appConfig, MO)
+               } else await OD(OO.appConfig);
+               throw MO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3620-L3709` → after: `L497-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L497-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L497-L549) · [Before (L3620-L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3620-L3709)

```diff
-           }
-           resolve(II) {
-             FI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(II), this.unregisterAndCleanUp()
-           }
-           reject(II) {
-             FI(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(II), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const xr = new bI(2e3, 1e4);
-         async function kr(II, JI, iI) {
-           const pI = bJ(II);
-           yI(II, JI, Ii);
-           const rI = mr(pI, iI);
- ... (74 more removed lines; see GitHub link above)
+           }(OO, MO), MO
+         }
+       }));
+       return DO ? await DO : TO.authToken
+     }
+ 
+     function kD(OO) {
+       return DD(OO, (OO => {
+         if (!aD(OO)) throw iO.create("not-registered");
+         const DO = OO.authToken;
+         return 1 === (MO = DO).requestStatus && MO.requestTime + AO < Date.now() ? Object.assign(Object.assign({}, OO), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : OO;
+         var MO
+ ... (37 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3854-L3884` → after: `L552-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L552-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L552-L602) · [Before (L3854-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3854-L3884)

```diff
-           for (const pI of JI) try {
-             if (or(pI)) return
-           } catch (iI) {}
-           hI(II, "unauthorized-domain")
-         }
- 
-         function or(II) {
-           const JI = NI(),
-             {
-               protocol: iI,
-               hostname: pI
-             } = new URL(JI);
-           if (II.startsWith("chrome-extension://")) {
-             const rI = new URL(II);
-             return "" === rI.hostname && "" === pI ? "chrome-extension:" === iI && II.replace("chrome-extension://", "") === JI.replace("chrome-extension://", "") : "chrome-extension:" === iI && rI.hostname === pI
-           }
- ... (15 more removed lines; see GitHub link above)
+         return {
+           app: DO,
+           appConfig: MO,
+           heartbeatServiceProvider: (0, TO.v)(DO, "heartbeat"),
+           _delete: () => Promise.resolve()
+         }
+       },
+       ED = OO => {
+         const DO = OO.getProvider("app").getImmediate(),
+           MO = (0, TO.v)(DO, gD).getImmediate();
+         return {
+           getId: () => async function(OO) {
+             const DO = OO,
+               {
+                 installationEntry: MO,
+                 registrationPromise: TO
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3886-L3889` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L604-L606) · [Before (L3886-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3886-L3889)

```diff
-         function Sr(II) {
-           return tr = tr || function(II) {
-             return new Promise(((JI, iI) => {
-               var pI, rI, mI;
+     function ZD(OO) {
+       return Promise.all(OO.map((OO => OO.catch((OO => OO)))))
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3891-L3900` → after: `L608-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L608-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L608-L645) · [Before (L3891-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3891-L3900)

```diff
-               function EI() {
-                 sr(), gapi.load("gapi.iframes", {
-                   callback: () => {
-                     JI(gapi.iframes.getContext())
-                   },
-                   ontimeout: () => {
-                     sr(), iI(ZI(II, "network-request-failed"))
-                   },
-                   timeout: fr.get()
-                 })
+     function KD(OO, DO) {
+       const MO = function(OO, DO) {
+           let MO;
+           return window.trustedTypes && (MO = window.trustedTypes.createPolicy(OO, DO)), MO
+         }("firebase-js-sdk-policy", {
+           createScriptURL: CD
+         }),
+         TO = document.createElement("script"),
+         SO = `${xD}?l=${OO}&id=${DO}`;
+       TO.src = MO ? null === MO || void 0 === MO ? void 0 : MO.createScriptURL(SO) : SO, TO.async = !0, document.head.appendChild(TO)
+     }
+ 
+     function UD(OO, DO, MO, TO) {
+       return async function(SO) {
+         try {
+           for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3902-L3908` → after: `L647-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L647-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L647-L656) · [Before (L3902-L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3902-L3908)

```diff
-               if (null === (rI = null === (pI = Np().gapi) || void 0 === pI ? void 0 : pI.iframes) || void 0 === rI ? void 0 : rI.Iframe) JI(gapi.iframes.getContext());
-               else {
-                 if (!(null === (mI = Np().gapi) || void 0 === mI ? void 0 : mI.load)) {
-                   const JI = CJ("iframefcb");
-                   return Np()[JI] = () => {
-                     gapi.load ? EI() : iI(ZI(II, "network-request-failed"))
-                   }, nJ(`https://apis.google.com/js/api.js?onload=${JI}`).catch((II => iI(II)))
+             }(OO, DO, MO, TO, SO)
+           } else if ("config" === SO) {
+             const [SO, HO] = IO;
+             await async function(OO, DO, MO, TO, SO, HO) {
+               const IO = TO[SO];
+               try {
+                 if (IO) await DO[IO];
+                 else {
+                   const OO = (await ZD(MO)).find((OO => OO.measurementId === SO));
+                   OO && await DO[OO.appId]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3910` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L658-L659) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3910)

```diff
-                 EI()
+               } catch (uO) {
+                 XD.error(uO)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3912-L3913` → after: `L661-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L661-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L661-L749) · [Before (L3912-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3912-L3913)

```diff
-             })).catch((II => {
-               throw tr = null, II
+               OO("config", SO, HO)
+             }(OO, DO, MO, TO, SO, HO)
+           } else if ("consent" === SO) {
+             const [DO] = IO;
+             OO("consent", "update", DO)
+           } else if ("get" === SO) {
+             const [DO, MO, TO] = IO;
+             OO("get", DO, MO, TO)
+           } else if ("set" === SO) {
+             const [DO] = IO;
+             OO("set", DO)
+           } else OO(SO, ...IO)
+         } catch (kO) {
+           XD.error(kO)
+         }
+       }
+ ... (73 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3915-L3952` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L751-L756) · [Before (L3915-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3915-L3952)

```diff
-           }(II), tr
-         }
-         const Tr = new bI(5e3, 15e3),
-           dr = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           ar = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
- ... (22 more removed lines; see GitHub link above)
+           }))
+         }(MO, TO)
+       } catch (QO) {
+         if (aO) return XD.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${aO} provided in the "measurementId" field in the local Firebase config. [${null===QO||void 0===QO?void 0:QO.message}]`), {
+           appId: kO,
+           measurementId: aO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3954-L3960` → after: `L758-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L758-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L758-L774) · [Before (L3954-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3954-L3960)

```diff
-         class Rr {
-           constructor(II) {
-             this.window = II, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
+         throw QO
+       }
+       try {
+         const DO = await async function(OO) {
+           var DO;
+           const {
+             appId: MO,
+             apiKey: TO
+           } = OO, SO = {
+             method: "GET",
+             headers: AD(TO)
+           }, HO = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", MO), IO = await fetch(HO, SO);
+           if (200 !== IO.status && 304 !== IO.status) {
+             let OO = "";
+             try {
+               const MO = await IO.json();
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3964-L3997` → after: `L797-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L797-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L797-L1013) · [Before (L3964-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3964-L3997)

```diff
- 
-         function Qr(II, JI, iI) {
-           let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const EI = Math.max((window.screen.availHeight - mI) / 2, 0).toString(),
-             gI = Math.max((window.screen.availWidth - rI) / 2, 0).toString();
-           let wI = "";
-           const MI = Object.assign(Object.assign({}, Yr), {
-               width: rI.toString(),
-               height: mI.toString(),
-               top: EI,
-               left: gI
-             }),
-             uI = (0, pI.P)().toLowerCase();
-           iI && (wI = eJ(uI) ? "_blank" : iI), xJ(uI) && (JI = JI || "http://localhost", MI.scrollbars = "yes");
-           const xI = Object.entries(MI).reduce(((II, JI) => {
- ... (18 more removed lines; see GitHub link above)
+         const TO = 503 === Number(null === (uO = null === DO || void 0 === DO ? void 0 : DO.customData) || void 0 === uO ? void 0 : uO.httpStatus) ? (0, HO.o)(SO, IO.intervalMillis, 30) : (0, HO.o)(SO, IO.intervalMillis),
+           LO = {
+             throttleEndTimeMillis: Date.now() + TO,
+             backoffCount: SO + 1
+           };
+         return IO.setThrottleMetadata(kO, LO), XD.debug(`Calling attemptFetch again in ${TO} millis`), jD(OO, LO, MO, IO)
+       }
+     }
+     class eD {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(OO) {
+         this.listeners.push(OO)
+       }
+       abort() {
+ ... (201 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L3999-L4026` → after: `L1015-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L1015-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/347.js#L1015-L1043) · [Before (L3999-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/347.js#L3999-L4026)

```diff
-         const Ur = "__/auth/handler",
-           lr = "emulator/auth/handler",
-           vr = encodeURIComponent("fac");
-         async function zr(II, JI, iI, mI, EI, gI) {
-             nI(II.config.authDomain, II, "auth-domain-config-required"), nI(II.config.apiKey, II, "invalid-api-key");
-             const wI = {
-               apiKey: II.config.apiKey,
-               appName: II.name,
-               authType: iI,
-               redirectUrl: mI,
-               v: rI.g,
-               eventId: EI
-             };
-             if (JI instanceof Ii) {
-               JI.setDefaultLanguage(II.languageCode), wI.providerId = JI.providerId || "", (0, pI.U)(JI.getCustomParameters()) || (wI.customParameters = JSON.stringify(JI.getCustomParameters()));
-               for (const [II, JI] of Object.entries(gI || {})) wI[II] = JI
- ... (12 more removed lines; see GitHub link above)
+       }(rD, lD[OO.app.options.appId], DO, MO, TO).catch((OO => XD.error(OO)))
+     }
+ 
+     function TM(OO) {
+       rD ? rD("consent", "update", OO) : YD(OO)
+     }
+     const SM = "@firebase/analytics",
+       HM = "0.10.0";
+     (0, TO.z)(new IO.f(PD, ((OO, DO) => {
+       let {
+         options: MO
+       } = DO;
+       return FD(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), MO)
+     }), "PUBLIC")), (0, TO.z)(new IO.f("analytics-internal", (function(OO) {
+       try {
+         const DO = OO.getProvider(PD).getImmediate();
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L47` → after: `L5-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L5-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/348.js#L5-L536) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L47)

```diff
-   44170: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       VenatusHashedEmailId: () => xI,
-       hashEmailForVenatus: () => uI,
-       normaliseEmailForVenatus: () => MI,
-       startVenatusHashedEmailId: () => kI
-     });
-     var pI = iI(1108),
-       rI = iI(1222),
-       mI = iI(1821),
-       EI = iI(6252),
-       gI = iI(19),
-       wI = iI(1488);
- 
-     function MI(II) {
-       const JI = II.trim().toLowerCase(),
- ... (28 more removed lines; see GitHub link above)
+     43759: (OO, DO, MO) => {
+         MO.r(DO), MO.d(DO, {
+           ActionCodeOperation: () => gO,
+           ActionCodeURL: () => bD,
+           AuthCredential: () => qD,
+           AuthErrorCodes: () => XO,
+           EmailAuthCredential: () => FD,
+           EmailAuthProvider: () => nD,
+           FacebookAuthProvider: () => TM,
+           FactorId: () => kO,
+           GithubAuthProvider: () => HM,
+           GoogleAuthProvider: () => SM,
+           OAuthCredential: () => oD,
+           OAuthProvider: () => MM,
+           OperationType: () => LO,
+           PhoneAuthCredential: () => VD,
+ ... (516 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L49-L51` → after: `L538-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L538-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/348.js#L538-L1173) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/348.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((II, JI) => {
-             JI.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }
+         async function hO(OO, DO, MO) {
+           OO._canInitEmulator = !1;
+           const SO = Object.assign(Object.assign({}, NO), DO);
+           try {
+             const DO = new JO(OO),
+               TO = await Promise.race([MO(), DO.promise]);
+             DO.clearNetworkTimeout();
+             const HO = await TO.json();
+             if ("needConfirmation" in HO) throw BO(OO, "account-exists-with-different-credential", HO);
+             if (TO.ok && !("errorMessage" in HO)) return HO;
+             {
+               const DO = TO.ok ? HO.errorMessage : HO.error.message,
+                 [MO, IO] = DO.split(" : ");
+               if ("FEDERATED_USER_ID_ALREADY_LINKED" === MO) throw BO(OO, "credential-already-in-use", HO);
+               if ("EMAIL_EXISTS" === MO) throw BO(OO, "email-already-in-use", HO);
+ ... (620 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L53-L56` → after: `L1175-L3068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L1175-L3068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/348.js#L1175-L3068) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/348.js#L53-L56)

```diff
-         })),
-         JI = JI => {
-           II.onLogin(JI.type).catch((II => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", II)
+         }
+ 
+         function RD(OO) {
+           return `__${OO}${Math.floor(1e6*Math.random())}`
+         }
+         class jD {
+           constructor(OO) {
+             this.type = "recaptcha-enterprise", this.auth = YD(OO)
+           }
+           async verify() {
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
+               DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ 
+             function MO(DO, MO, TO) {
+               const SO = window.grecaptcha;
+               UD(SO) ? SO.enterprise.ready((() => {
+ ... (1878 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L58-L65` → after: `L3070-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L3070-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/348.js#L3070-L4026) · [Before (L58-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/348.js#L58-L65)

```diff
-         },
-         iI = wI.userContextManager.peekCurrentUserContext();
-       null !== iI && JI(iI), gI.p.subscribe("userContextUpdated", JI)
-     }
-   }
- };
- Object.freeze(modules);
- for (const II in modules) Object.freeze(modules[II]);
+         }
+         async function fT(OO, DO, MO) {
+           const TO = YT(OO, !0).put({
+             [yT]: DO,
+             value: MO
+           });
+           return new iT(TO).toPromise()
+         }
+ 
+         function NT(OO, DO) {
+           const MO = YT(OO, !0).delete(DO);
+           return new iT(MO).toPromise()
+         }
+         class lT {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+ ... (941 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L144` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L9) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/349.js#L4-L144)

```diff
-   44180: (II, JI, iI) => {
-     iI.d(JI, {
-       $: () => vJ,
-       $b: () => RI,
-       $d: () => ZI,
-       $e: () => Vi,
-       $f: () => li,
-       Ab: () => gJ,
-       Ac: () => xJ,
-       Ad: () => wI,
-       Ae: () => ji,
-       Af: () => zi,
-       C: () => RJ,
-       Cc: () => CI,
-       Cd: () => uI,
-       De: () => fi,
- ... (125 more removed lines; see GitHub link above)
+   43768: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       VenatusHashedEmailId: () => LO,
+       hashEmailForVenatus: () => QO,
+       normaliseEmailForVenatus: () => aO,
+       startVenatusHashedEmailId: () => gO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L146-L916` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/349.js#L11-L16) · [Before (L146-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/349.js#L146-L916)

```diff
-     const pI = -2147483648,
-       rI = 12,
-       mI = 12,
-       EI = 4095,
-       gI = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       wI = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (755 more removed lines; see GitHub link above)
+     var TO = MO(1027),
+       SO = MO(1150),
+       HO = MO(1770),
+       IO = MO(6120),
+       uO = MO(18),
+       kO = MO(1415);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L919-L1095` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/349.js#L19-L21) · [Before (L919-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/349.js#L919-L1095)

```diff
-       return xi.buffer !== II.buffer && (xi = new Uint8Array(II.buffer)), xi
-     }
- 
-     function ei(II, JI, iI) {
-       const pI = II.Ax(66, JI, 4);
-       if (pI < 0) return !1;
-       return II.view.setUint8(pI + 0, iI), !0
-     }
- 
-     function Pi(II, JI, iI) {
-       const pI = II.Ax(67, JI, 4);
-       if (pI < 0) return !1;
-       return II.view.setUint32(pI + 0, iI, !0), !0
-     }
- 
-     function Di(II, JI, iI) {
- ... (161 more removed lines; see GitHub link above)
+       const DO = OO.trim().toLowerCase(),
+         MO = DO.lastIndexOf("@");
+       return "gmail.com" !== DO.slice(MO + 1) ? DO : `${DO.slice(0,MO).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1097-L1270` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/349.js#L23-L25) · [Before (L1097-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/349.js#L1097-L1270)

```diff
- 
-     function ti(II, JI, iI, pI) {
-       const rI = II.Ax(390, JI, 8);
-       if (rI < 0) return !1;
-       const mI = II.view;
-       return mI.setInt32(rI + 0, iI, !0), mI.setFloat32(rI + 4, pI, !0), !0
-     }
- 
-     function Si(II, JI, iI, pI, rI, mI) {
-       const EI = II.Ax(391, JI, 12);
-       if (EI < 0) return !1;
-       const gI = II.view;
-       return gI.setFloat32(EI + 0, iI, !0), gI.setFloat32(EI + 4, pI, !0), gI.setUint8(EI + 8, rI), gI.setUint8(EI + 9, mI), !0
-     }
- 
-     function Ti(II, JI, iI) {
- ... (158 more removed lines; see GitHub link above)
+     async function QO(OO) {
+       const DO = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(aO(OO)));
+       return (0, IO.h)(new Uint8Array(DO))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1273-L1419` → after: `L28-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L28-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/349.js#L28-L60) · [Before (L1273-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/349.js#L1273-L1419)

```diff
-       constructor(II, JI) {
-         this.core = II, this.afterCall = JI
-       }
-       canModify(II, JI, iI) {
-         const pI = this.core.w6(II, JI, iI);
-         return this.afterCall(), pI
-       }
-       terrainBlocked(II, JI, iI, pI, rI) {
-         const mI = this.core.PJI(II, JI, iI, pI, rI);
-         return this.afterCall(), mI
-       }
-       hk(II, JI, iI, pI) {
-         const rI = this.core.eD(II, JI, iI, pI);
-         return this.afterCall(), rI
-       }
-       blockData(II, JI, iI) {
- ... (131 more removed lines; see GitHub link above)
+       constructor(OO, DO, MO) {
+         this.firebaseSdk = OO, this.setHashedEmail = DO, this.clearHashedEmail = MO, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(OO) {
+         const DO = ++this.latestUpdate,
+           MO = (0, TO.j)(SO.k, OO) ? await this.emailOf(OO) : null,
+           HO = null === MO ? null : await QO(MO);
+         DO === this.latestUpdate && HO !== this.sentHash && (this.sentHash = HO, null === HO ? this.clearHashedEmail() : this.setHashedEmail(HO))
+       }
+       async emailOf(OO) {
+         var DO, MO;
+         const TO = null !== (DO = await (null === (MO = await this.firebaseSdk()) || void 0 === MO ? void 0 : MO.getCurrentUserEmail(OO))) && void 0 !== DO ? DO : null;
+         return null === TO && console.warn(`AD: The ${OO} login has no email to hash for Venatus`), TO
+       }
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L457` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L457)

```diff
-   44207: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => wI,
-       f: () => gI,
-       g: () => EI
-     });
-     var pI = iI(44212),
-       rI = iI(7856),
-       mI = iI(44220);
- 
-     function EI(II) {
-       return II.payloadKind === rI.qc.Msgpack ? (0, pI.c)(II.payload) : void 0
-     }
- 
-     function gI(II, JI) {
-       if (JI.payloadKind === rI.qc.Bytes || JI.payloadKind === rI.qc.MsgpackBin) return (0, mI.b)(II, JI.payload)
- ... (438 more removed lines; see GitHub link above)
+   43782: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L460` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L10-L31) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L460)

```diff
-       E: () => EI,
+       Ac: () => TD,
+       Ad: () => NO,
+       Bb: () => uD,
+       Be: () => ZM,
+       Bg: () => FM,
+       Cc: () => LD,
+       Cf: () => TT,
+       D: () => SD,
+       Db: () => SO,
+       Df: () => OT,
+       Ed: () => ED,
+       F: () => jO,
+       Fd: () => kO,
+       Fe: () => BM,
+       Fg: () => gM,
+       G: () => yO,
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L462-L466` → after: `L33-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L33-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L33-L61) · [Before (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L462-L466)

```diff
-       M: () => rI,
-       N: () => gI,
-       O: () => eI,
-       Q: () => nI,
-       R: () => cI,
+       Ic: () => aD,
+       Ie: () => vM,
+       Jd: () => xD,
+       Jg: () => EM,
+       Kb: () => VO,
+       Kf: () => ST,
+       L: () => JD,
+       Lc: () => kD,
+       Mc: () => MD,
+       Me: () => tM,
+       Nb: () => OM,
+       Nc: () => AO,
+       Nd: () => FD,
+       Nf: () => VM,
+       Oe: () => WM,
+       P: () => zO,
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L468-L470` → after: `L63-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L63-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L63-L80) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L468-L470)

```diff
-       Z: () => uI,
-       ab: () => xI,
-       c: () => ZI,
+       Ve: () => GM,
+       Vf: () => xM,
+       W: () => vO,
+       Wd: () => vD,
+       X: () => bD,
+       Xb: () => DD,
+       Xc: () => ID,
+       Y: () => GD,
+       Yb: () => PD,
+       Ye: () => YM,
+       Yf: () => bM,
+       _: () => oO,
+       _c: () => xO,
+       _d: () => rD,
+       ac: () => YO,
+       af: () => iM,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L472` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L82-L92) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L472)

```diff
-       e: () => LI,
+       cd: () => PO,
+       cf: () => JM,
+       cg: () => wM,
+       d: () => HO,
+       df: () => cM,
+       ec: () => HD,
+       ef: () => rM,
+       eg: () => mM,
+       fd: () => EO,
+       fe: () => nO,
+       g: () => IO,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L474` → after: `L94-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L94-L101) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L474)

```diff
-       h: () => XI,
+       ge: () => JO,
+       gf: () => uT,
+       hc: () => pO,
+       hf: () => sM,
+       ib: () => TM,
+       id: () => HM,
+       ie: () => ZO,
+       ig: () => PM,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L476-L479` → after: `L103-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L103-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L103-L115) · [Before (L476-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L476-L479)

```diff
-       jb: () => qI,
-       lb: () => DI,
-       n: () => yI,
-       ob: () => wI,
+       k: () => dO,
+       kb: () => SM,
+       kc: () => wO,
+       l: () => aM,
+       le: () => LO,
+       lf: () => eM,
+       lg: () => lM,
+       m: () => uM,
+       mc: () => QD,
+       md: () => IM,
+       nb: () => hO,
+       nc: () => aO,
+       nf: () => AM,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L481` → after: `L117-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L117-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L117-L126) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L481)

```diff
-       sb: () => NI,
+       pe: () => kM,
+       pg: () => UM,
+       q: () => cD,
+       qc: () => mD,
+       qd: () => KO,
+       qf: () => yM,
+       rb: () => MM,
+       re: () => HT,
+       s: () => BD,
+       sg: () => CM,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L484` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L138-L144) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L484)

```diff
-       y: () => kI
+       yc: () => oD,
+       yf: () => IT,
+       zb: () => zD,
+       zd: () => lO,
+       ze: () => XM,
+       zf: () => DT,
+       zg: () => pM
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L486` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L146) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L486)

```diff
-     const pI = 2,
+     const TO = -2147483648,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L488-L503` → after: `L148-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L148-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L148-L251) · [Before (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L488-L503)

```diff
-       mI = 27,
-       EI = 40,
-       gI = 52,
-       wI = 59,
-       MI = 63,
-       uI = 83,
-       xI = 84,
-       kI = 89,
-       eI = 91,
-       PI = 93,
-       DI = 94,
-       LI = 95,
-       XI = 97,
-       HI = 101,
-       qI = 102,
-       hI = 73,
+       HO = 12,
+       IO = 4095,
+       uO = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       kO = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+         Spectating: 16,
+         AttemptingBreak: 32,
+ ... (88 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L505-L512` → after: `L253-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L253-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L253-L805) · [Before (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L505-L512)

```diff
-       KI = 86,
-       yI = 60,
-       cI = 17,
-       nI = 56,
-       CI = 100,
-       FI = 81;
- 
-     function NI(II, JI) {
+       yO = 255,
+       iO = {
+         Off: 0,
+         On: 1,
+         Keep: 2
+       },
+       YO = {
+         AltVeto: 1,
+         AltAction: 2,
+         Click: 3,
+         ChangeBlock: 4,
+         DropItem: 5,
+         Tick: 6,
+         Message: 7,
+         Create: 8,
+         Director: 11
+ ... (537 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L514-L679` → after: `L807-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L807-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L807-L856) · [Before (L514-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L514-L679)

```diff
-         case pI:
-           return function(II) {
-             return {
-               II: UI(II),
-               pI: II.float(),
-               rI: II.long()
-             }
-           }(JI);
-         case rI:
-           return function(II) {
-             return {
-               wr: GI(II),
-               Mr: GI(II)
-             }
-           }(JI);
-         case mI:
- ... (150 more removed lines; see GitHub link above)
+         case 32:
+           return 4 === TO && (null === (HO = SO.tickEnd) || void 0 === HO || HO.call(SO, XD.fL(DO, MO)), !0);
+         case 33:
+           return 12 === TO && (null === (IO = SO.entitySpawned) || void 0 === IO || IO.call(SO, pD.serverId(DO, MO), pD.index(DO, MO), pD.kind(DO, MO)), !0);
+         case 34:
+           return 12 === TO && (null === (uO = SO.entityDespawned) || void 0 === uO || uO.call(SO, pD.serverId(DO, MO), pD.index(DO, MO), pD.kind(DO, MO)), !0);
+         case 39:
+           return !(TO < 20) && (null === (kO = SO.changeBlockFail) || void 0 === kO || kO.call(SO, wD.pos(DO, MO, 0), wD.pos(DO, MO, 1), wD.pos(DO, MO, 2), wD.actual(DO, MO), wD.dataLen(DO, MO), MO + 20, TO - 20), !0);
+         case 46:
+           return 0 === TO && (null === (aO = SO.changeBlockFailEnd) || void 0 === aO || aO.call(SO), !0);
+         case 48:
+           return 20 === TO && (null === (QO = SO.inventoryEvent) || void 0 === QO || QO.call(SO, CD.what(DO, MO), CD.value(DO, MO), CD.pos(DO, MO, 0), CD.pos(DO, MO, 1), CD.pos(DO, MO, 2), CD.block(DO, MO)), !0);
+         case 49:
+           return 4 === TO && (null === (LO = SO.heldItemChanged) || void 0 === LO || LO.call(SO, ZD.item(DO, MO), ZD.slot(DO, MO)), !0);
+         case 50:
+           return 16 === TO && (null === (gO = SO.shotDamage) || void 0 === gO || gO.call(SO, KD.target(DO, MO), KD.damage(DO, MO), KD.distance(DO, MO), KD.crit(DO, MO)), !0);
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L681` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L858) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L681)

```diff
-           throw new Error(`no reader for to-client message ${II}`)
+           return !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L684-L688` → after: `L861-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L861-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L861-L989) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L684-L688)

```diff
- 
-     function AI(II) {
-       return {
-         entityName: II.str()
-       }
+     const aM = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (113 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L691-L693` → after: `L992-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L992-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L992-L995) · [Before (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L691-L693)

```diff
-     function VI(II) {
-       const JI = II.index(4);
-       return 0 === JI ? II.str() : 1 === JI ? II.long() : 2 === JI ? II.bool() : AI(II)
+     function UM(OO, DO, MO) {
+       const TO = OO.AL(258, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint8(TO + 0, MO), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L696-L699` → after: `L998-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L998-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L998-L1005) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L696-L699)

```diff
-     function bI(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return II.map(VI)
-       }(II)
+     function sM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(320, DO, 48 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint16(aO + 4, TO, !0), QO.setUint16(aO + 6, SO, !0), QO.setUint32(aO + 8, HO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 12 + 8 * LO, IO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 36 + 4 * LO, uO[LO], !0);
+       return LM(QO).set(kO, QO.byteOffset + aO + 48), !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L702-L706` → after: `L1008-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1008-L1015) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L702-L706)

```diff
-     function WI(II) {
-       return {
-         translationKey: II.str(),
-         params: bI(II)
-       }
+     function AM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(321, DO, 48 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setInt32(aO + 4, TO, !0), QO.setUint16(aO + 8, SO, !0), QO.setUint16(aO + 10, HO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 12 + 8 * LO, IO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 36 + 4 * LO, uO[LO], !0);
+       return LM(QO).set(kO, QO.byteOffset + aO + 48), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L709-L710` → after: `L1018-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1018-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1018-L1025) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L709-L710)

```diff
-     function GI(II) {
-       return 0 === II.index(2) ? null : II.str()
+     function RM(OO, DO, MO, TO, SO, HO, IO) {
+       const uO = OO.AL(322, DO, 44 + IO.length);
+       if (uO < 0) return !1;
+       const kO = OO.view;
+       kO.setUint32(uO + 0, MO, !0), kO.setUint32(uO + 4, TO, !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat64(uO + 8 + 8 * aO, SO[aO], !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat32(uO + 32 + 4 * aO, HO[aO], !0);
+       return LM(kO).set(IO, kO.byteOffset + uO + 44), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L713-L720` → after: `L1028-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1028-L1031) · [Before (L713-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L713-L720)

```diff
-     function jI(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           color: GI(II),
-           colour: GI(II),
-           fontSize: GI(II)
-         }
-       }(II)
+     function jM(OO, DO, MO) {
+       const TO = OO.AL(323, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L723-L727` → after: `L1034-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1034-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1034-L1040) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L723-L727)

```diff
-     function oI(II) {
-       return {
-         icon: II.str(),
-         style: jI(II)
-       }
+     function eM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(324, DO, 32 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       uO.setUint32(IO + 0, MO, !0), uO.setUint32(IO + 4, TO, !0);
+       for (let kO = 0; kO < 3; kO++) uO.setFloat64(IO + 8 + 8 * kO, SO[kO], !0);
+       return LM(uO).set(HO, uO.byteOffset + IO + 32), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L730-L738` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1043-L1044) · [Before (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L730-L738)

```diff
-     function fI(II) {
-       const JI = II.index(3);
-       return 0 === JI ? {
-         string: II.str()
-       } : 1 === JI ? {
-         styledEntityName: AI(II)
-       } : {
-         styledTranslatedText: WI(II)
-       }
+     function yM(OO, DO) {
+       return !(OO.AL(325, DO, 0) < 0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L741-L743` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1047-L1051) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L741-L743)

```diff
-     function sI(II) {
-       const JI = II.index(3);
-       return 0 === JI ? null : 1 === JI ? II.str() : II.long()
+     function iM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(384, DO, 16);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setUint32(IO + 0, MO, !0), uO.setUint32(IO + 4, TO, !0), uO.setFloat32(IO + 8, SO, !0), uO.setFloat32(IO + 12, HO, !0), !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L746-L747` → after: `L1054-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1054-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1054-L1060) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L746-L747)

```diff
-     function tI(II) {
-       return 0 === II.index(2) ? null : II.float()
+     function YM(OO, DO, MO, TO, SO, HO, IO) {
+       const uO = OO.AL(385, DO, 36 + IO.length);
+       if (uO < 0) return !1;
+       const kO = OO.view;
+       kO.setUint32(uO + 0, MO, !0), kO.setUint32(uO + 4, TO, !0);
+       for (let aO = 0; aO < 3; aO++) kO.setFloat64(uO + 8 + 8 * aO, SO[aO], !0);
+       return kO.setUint32(uO + 32, HO, !0), LM(kO).set(IO, kO.byteOffset + uO + 36), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L750-L760` → after: `L1063-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1063-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1063-L1070) · [Before (L750-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L750-L760)

```diff
-     function SI(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           color: GI(II),
-           colour: GI(II),
-           fontWeight: sI(II),
-           fontStyle: GI(II),
-           fontSize: GI(II),
-           opacity: tI(II)
-         }
-       }(II)
+     function WM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(386, DO, 56 + kO.length);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint8(aO + 4, TO);
+       for (let LO = 0; LO < 4; LO++) QO.setFloat32(aO + 8 + 4 * LO, SO[LO], !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 24 + 8 * LO, HO[LO], !0);
+       return QO.setUint32(aO + 48, IO, !0), QO.setUint32(aO + 52, uO, !0), LM(QO).set(kO, QO.byteOffset + aO + 56), !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L763-L768` → after: `L1073-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1073-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1073-L1082) · [Before (L763-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L763-L768)

```diff
-     function TI(II) {
-       return {
-         str: fI(II),
-         style: SI(II),
-         clickableUrl: GI(II)
-       }
+     function fM(OO, DO, MO, TO, SO, HO, IO, uO, kO) {
+       const aO = OO.AL(387, DO, 56);
+       if (aO < 0) return !1;
+       const QO = OO.view;
+       QO.setUint32(aO + 0, MO, !0), QO.setUint16(aO + 4, TO, !0), QO.setUint8(aO + 6, SO);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat64(aO + 8 + 8 * LO, HO[LO], !0);
+       for (let LO = 0; LO < 2; LO++) QO.setFloat32(aO + 32 + 4 * LO, IO[LO], !0);
+       QO.setFloat32(aO + 40, uO, !0);
+       for (let LO = 0; LO < 3; LO++) QO.setFloat32(aO + 44 + 4 * LO, kO[LO], !0);
+       return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L771-L772` → after: `L1085-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1085-L1088) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L771-L772)

```diff
-     function dI(II) {
-       return II.str()
+     function NM(OO, DO, MO) {
+       const TO = OO.AL(388, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L775-L776` → after: `L1091-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1091-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1091-L1095) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L775-L776)

```diff
-     function aI(II) {
-       return II.Xx(dI)
+     function lM(OO, DO, MO, TO) {
+       const SO = OO.AL(389, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setInt32(SO + 0, MO, !0), HO.setFloat32(SO + 4, TO, !0), !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L779-L780` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1098-L1102) · [Before (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L779-L780)

```diff
-     function OI(II) {
-       return 0 === II.index(2) ? null : aI(II)
+     function dM(OO, DO, MO, TO) {
+       const SO = OO.AL(390, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setInt32(SO + 0, MO, !0), HO.setFloat32(SO + 4, TO, !0), !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L783-L791` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1105-L1109) · [Before (L783-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L783-L791)

```diff
-     function YI(II) {
-       return {
-         type: II.str(),
-         progress: II.float(),
-         width: GI(II),
-         height: GI(II),
-         colours: OI(II),
-         backgroundColour: GI(II)
-       }
+     function qM(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(391, DO, 12);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setFloat32(IO + 0, MO, !0), uO.setFloat32(IO + 4, TO, !0), uO.setUint8(IO + 8, SO), uO.setUint8(IO + 9, HO), !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L794-L799` → after: `L1112-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1112-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1112-L1115) · [Before (L794-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L794-L799)

```diff
-     function RI(II) {
-       return {
-         type: II.str(),
-         action: II.str(),
-         style: SI(II)
-       }
+     function hM(OO, DO, MO) {
+       const TO = OO.AL(392, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L802-L818` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1118-L1122) · [Before (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L802-L818)

```diff
-     function QI(II) {
-       const JI = II.index(7);
-       return 0 === JI ? {
-         string: II.str()
-       } : 1 === JI ? {
-         entityName: AI(II)
-       } : 2 === JI ? {
-         translatedText: WI(II)
-       } : 3 === JI ? {
-         styledIcon: oI(II)
-       } : 4 === JI ? {
-         JI: TI(II)
-       } : 5 === JI ? {
-         styledProgressBar: YI(II)
-       } : {
-         styledKeyBinding: RI(II)
- ... (1 more removed lines; see GitHub link above)
+     function rM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(393, DO, 12);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint32(HO + 0, MO, !0), IO.setUint16(HO + 4, TO, !0), IO.setFloat32(HO + 8, SO, !0), !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L821-L822` → after: `L1125-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1125-L1133) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L821-L822)

```diff
-     function UI(II) {
-       return II.Xx(QI)
+     function cM(OO, DO, MO, TO, SO, HO, IO, uO, kO, aO, QO, LO) {
+       const gO = OO.AL(394, DO, 56 + LO.length);
+       if (gO < 0) return !1;
+       const zO = OO.view;
+       zO.setUint32(gO + 0, MO, !0), zO.setUint16(gO + 4, TO, !0), zO.setUint8(gO + 6, SO), zO.setUint8(gO + 7, HO);
+       for (let EO = 0; EO < 3; EO++) zO.setFloat64(gO + 8 + 8 * EO, IO[EO], !0);
+       zO.setFloat32(gO + 32, uO, !0), zO.setInt32(gO + 36, kO, !0);
+       for (let EO = 0; EO < 3; EO++) zO.setFloat32(gO + 40 + 4 * EO, aO[EO], !0);
+       return zO.setFloat32(gO + 52, QO, !0), LM(zO).set(LO, zO.byteOffset + gO + 56), !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L826-L827` → after: `L1136-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1136-L1139) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L826-L827)

```diff
-     function vI(II) {
-       return lI[II.index(5)]
+     function JM(OO, DO, MO) {
+       const TO = OO.AL(398, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setUint32(TO + 0, MO, !0), !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L830-L831` → after: `L1142-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1142-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1142-L1146) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L830-L831)

```diff
-     function zI(II) {
-       return 0 === II.index(2) ? null : II.double()
+     function BM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(399, DO, 12);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint32(HO + 0, MO, !0), IO.setUint32(HO + 4, TO, !0), IO.setFloat32(HO + 8, SO, !0), !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L834-L846` → after: `L1149-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1149-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1149-L1154) · [Before (L834-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L834-L846)

```diff
-     function BI(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           Qi: zI(II),
-           Ui: II.double(),
-           li: II.double(),
-           zi: II.bool(),
-           description: UI(II),
-           Bi: II.str(),
-           scale: zI(II),
-           rotation: zI(II)
-         }
-       }(II)
+     function mM(OO, DO, MO) {
+       const TO = OO.AL(400, DO, 128);
+       if (TO < 0) return !1;
+       const SO = OO.view;
+       for (let HO = 0; HO < 32; HO++) SO.setFloat32(TO + 0 + 4 * HO, MO[HO], !0);
+       return !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L849-L850` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1157-L1160) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L849-L850)

```diff
-     function IJ(II) {
-       return 0 === II.index(2) ? null : II.bool()
+     function FM(OO, DO, MO) {
+       const TO = OO.AL(448, DO, 4);
+       if (TO < 0) return !1;
+       return OO.view.setFloat32(TO + 0, MO, !0), !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L853-L864` → after: `L1163-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1163-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1163-L1168) · [Before (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L853-L864)

```diff
-     function JJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           Jp: II.double(),
-           icon: II.str(),
-           label: UI(II),
-           pp: II.bool(),
-           scale: zI(II),
-           rotation: zI(II),
-           rp: IJ(II)
-         }
-       }(II)
+     function tM(OO, DO, MO, TO) {
+       const SO = OO.AL(450, DO, 12);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 2; IO++) HO.setFloat32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setUint8(SO + 8, TO), !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L867-L882` → after: `L1171-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1171-L1175) · [Before (L867-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L867-L882)

```diff
-     function iJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           Qi: zI(II),
-           Ep: II.double(),
-           gp: II.double(),
-           wp: II.double(),
-           gravity: II.double(),
-           Mp: II.double(),
-           xp: II.double(),
-           kp: II.double(),
-           zi: II.bool(),
-           description: UI(II),
-           icon: GI(II)
-         }
-       }(II)
+     function oM(OO, DO, MO, TO) {
+       const SO = OO.AL(452, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setFloat32(SO + 0, MO, !0), HO.setUint8(SO + 4, TO), !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L885-L895` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1178-L1182) · [Before (L885-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L885-L895)

```diff
-     function pJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           speed: II.double(),
-           Pp: II.double(),
-           label: UI(II),
-           icon: GI(II),
-           scale: zI(II),
-           rotation: zI(II)
-         }
-       }(II)
+     function vM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(454, DO, 4);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setUint8(HO + 0, MO), IO.setUint8(HO + 1, TO), IO.setUint8(HO + 2, SO), !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L898-L899` → after: `L1185-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1185-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1185-L1190) · [Before (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L898-L899)

```diff
-     function rJ(II) {
-       return 0 === II.index(2) ? null : II.long()
+     function VM(OO, DO, MO, TO) {
+       const SO = OO.AL(455, DO, 40);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 9; IO++) HO.setInt32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setUint32(SO + 36, TO, !0), !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L902-L912` → after: `L1193-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1193-L1197) · [Before (L902-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L902-L912)

```diff
-     function mJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           Lp: II.long(),
-           Xp: II.double(),
-           Hp: II.double(),
-           qp: rJ(II),
-           label: UI(II),
-           icon: GI(II)
-         }
-       }(II)
+     function bM(OO, DO, MO, TO) {
+       const SO = OO.AL(456, DO, 8);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setFloat32(SO + 0, MO, !0), HO.setUint8(SO + 4, TO), !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L915-L923` → after: `L1200-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1200-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1200-L1206) · [Before (L915-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L915-L923)

```diff
-     function EJ(II) {
-       return {
-         type: vI(II),
-         progressBar: BI(II),
-         timedClick: JJ(II),
-         gravityBar: iJ(II),
-         precisionBar: pJ(II),
-         rhythmClick: mJ(II)
-       }
+     function GM(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(457, DO, 16);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       for (let uO = 0; uO < 3; uO++) IO.setInt32(HO + 0 + 4 * uO, MO[uO], !0);
+       for (let uO = 0; uO < 3; uO++) IO.setInt8(HO + 12 + 1 * uO, TO[uO]);
+       return IO.setUint8(HO + 15, SO), !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L927-L930` → after: `L1209-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1209-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1209-L1214) · [Before (L927-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L927-L930)

```diff
-     function wJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return gJ[II.index(2)]
-       }(II)
+     function nM(OO, DO, MO, TO) {
+       const SO = OO.AL(458, DO, 16);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       for (let IO = 0; IO < 3; IO++) HO.setFloat32(SO + 0 + 4 * IO, MO[IO], !0);
+       return HO.setFloat32(SO + 12, TO, !0), !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L933-L934` → after: `L1217-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1217-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1217-L1221) · [Before (L933-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L933-L934)

```diff
-     function MJ(II) {
-       return II.float()
+     function OT(OO, DO, MO, TO) {
+       const SO = OO.AL(530, DO, 4 + TO.length);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setUint8(SO + 0, MO), LM(HO).set(TO, HO.byteOffset + SO + 4), !0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L937-L938` → after: `L1224-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1224-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1224-L1228) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L937-L938)

```diff
-     function uJ(II) {
-       return II.Xx(MJ)
+     function DT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(531, DO, 12 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setFloat32(IO + 0, MO, !0), uO.setFloat32(IO + 4, TO, !0), uO.setUint32(IO + 8, SO, !0), LM(uO).set(HO, uO.byteOffset + IO + 12), !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L941-L942` → after: `L1231-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1231-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1231-L1235) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L941-L942)

```diff
-     function xJ(II) {
-       return 0 === II.index(2) ? null : uJ(II)
+     function MT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(532, DO, 12 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       return uO.setInt32(IO + 0, MO, !0), uO.setInt32(IO + 4, TO, !0), uO.setUint32(IO + 8, SO, !0), LM(uO).set(HO, uO.byteOffset + IO + 12), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L945-L946` → after: `L1238-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1238-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1238-L1242) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L945-L946)

```diff
-     function kJ(II) {
-       return 0 === II.index(2) ? null : UI(II)
+     function TT(OO, DO, MO, TO, SO) {
+       const HO = OO.AL(533, DO, 8 + SO.length);
+       if (HO < 0) return !1;
+       const IO = OO.view;
+       return IO.setInt32(HO + 0, MO, !0), IO.setInt32(HO + 4, TO, !0), LM(IO).set(SO, IO.byteOffset + HO + 8), !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L949-L950` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1245-L1246) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L949-L950)

```diff
-     function eJ(II) {
-       return II.long()
+     function ST(OO, DO) {
+       return !(OO.AL(576, DO, 0) < 0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L953-L956` → after: `L1249-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1249-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1249-L1256) · [Before (L953-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L953-L956)

```diff
-     function PJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return II.Xx(eJ)
-       }(II)
+     function HT(OO, DO, MO, TO, SO, HO) {
+       const IO = OO.AL(577, DO, 36 + HO.length);
+       if (IO < 0) return !1;
+       const uO = OO.view;
+       uO.setUint8(IO + 0, MO);
+       for (let kO = 0; kO < 16; kO++) uO.setUint8(IO + 4 + 1 * kO, TO[kO]);
+       for (let kO = 0; kO < 16; kO++) uO.setUint8(IO + 20 + 1 * kO, SO[kO]);
+       return LM(uO).set(HO, uO.byteOffset + IO + 36), !0
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L959-L965` → after: `L1259-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1259-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1259-L1263) · [Before (L959-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L959-L965)

```diff
-     function DJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           KI: II.str(),
-           yI: II.long()
-         }
-       }(II)
+     function IT(OO, DO, MO, TO) {
+       const SO = OO.AL(578, DO, 4 + TO.length);
+       if (SO < 0) return !1;
+       const HO = OO.view;
+       return HO.setUint8(SO + 0, MO), LM(HO).set(TO, HO.byteOffset + SO + 4), !0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L968-L970` → after: `L1266-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1266-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1266-L1270) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L968-L970)

```diff
-     function LJ(II) {
-       const JI = II.index(3);
-       return 0 === JI ? null : 1 === JI ? II.str() : WI(II)
+     function uT(OO, DO, MO, TO, SO, HO, IO, uO) {
+       const kO = OO.AL(579, DO, 36);
+       if (kO < 0) return !1;
+       const aO = OO.view;
+       return aO.setFloat64(kO + 0, MO, !0), aO.setFloat64(kO + 8, TO, !0), aO.setFloat64(kO + 16, SO, !0), aO.setFloat64(kO + 24, HO, !0), aO.setUint16(kO + 32, IO, !0), aO.setUint8(kO + 34, uO), !0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L972-L977` → after: `L1272-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1272-L1274) · [Before (L972-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L972-L977)

```diff
- 
-     function XJ(II) {
-       return {
-         mI: II.str(),
-         EI: II.str(),
-         gI: II.str()
+     class kT {
+       constructor(OO, DO) {
+         this.core = OO, this.afterCall = DO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L979-L986` → after: `L1276-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1276-L1278) · [Before (L979-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L979-L986)

```diff
-     }
- 
-     function HJ(II) {
-       return {
-         kJ: II.str(),
-         eJ: GI(II),
-         PJ: GI(II),
-         DJ: aI(II)
+       canModify(OO, DO, MO) {
+         const TO = this.core.I6(OO, DO, MO);
+         return this.afterCall(), TO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L988-L999` → after: `L1280-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1280-L1282) · [Before (L988-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L988-L999)

```diff
-     }
- 
-     function qJ(II) {
-       return II.Xx(HJ)
-     }
- 
-     function hJ(II) {
-       return {
-         jr: II.str(),
-         x: II.long(),
-         y: II.long(),
-         z: II.long()
+       terrainBlocked(OO, DO, MO, TO, SO) {
+         const HO = this.core.tOO(OO, DO, MO, TO, SO);
+         return this.afterCall(), HO
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1001-L1026` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1284-L1286) · [Before (L1001-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1001-L1026)

```diff
-     }
- 
-     function ZJ(II) {
-       return II.Xx(hJ)
-     }
- 
-     function KJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return {
-           gm: II.float(),
-           wm: II.long(),
-           Mm: II.long()
-         }
-       }(II)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       Tg(OO, DO, MO, TO) {
+         const SO = this.core.HP(OO, DO, MO, TO);
+         return this.afterCall(), SO
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1028-L1039` → after: `L1288-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1288-L1290) · [Before (L1028-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1028-L1039)

```diff
-     }
- 
-     function cJ(II) {
-       return 0 === II.index(2) ? null : function(II) {
-         return II.Xx(yJ)
-       }(II)
-     }
- 
-     function nJ(II) {
-       return {
-         Ur: II.str(),
-         lr: cJ(II)
+       blockData(OO, DO, MO) {
+         const TO = this.core.W8(OO, DO, MO);
+         return this.afterCall(), TO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1041-L1046` → after: `L1292-L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1292-L1294) · [Before (L1041-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1041-L1046)

```diff
-     }
- 
-     function CJ(II) {
-       return {
-         blockName: II.str(),
-         frequency: II.float()
+       cameraSweep(OO, DO, MO, TO, SO, HO, IO) {
+         const uO = this.core.H6(OO, DO, MO, TO, SO, HO, IO);
+         return this.afterCall(), uO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1048-L1059` → after: `L1296-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1296-L1298) · [Before (L1048-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1048-L1059)

```diff
-     }
- 
-     function FJ(II) {
-       return II.Xx(CJ)
-     }
- 
-     function NJ(II) {
-       return {
-         km: II.str(),
-         Pm: II.str(),
-         frequency: II.float(),
-         Dm: FJ(II)
+       hasServerTarget(OO) {
+         const DO = this.core.r_(OO);
+         return this.afterCall(), DO
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1061-L1074` → after: `L1300-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1300-L1302) · [Before (L1061-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1061-L1074)

```diff
-     }
- 
-     function AJ(II) {
-       return II.Xx(NJ)
-     }
- 
-     function VJ(II) {
-       return {
-         blockName: II.str(),
-         radius: II.long(),
-         qm: II.long(),
-         Tr: II.long(),
-         dr: II.long(),
-         hm: II.float()
+       entityInteractable(OO) {
+         const DO = this.core.e_(OO);
+         return this.afterCall(), DO
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L1076-L1090` → after: `L1304-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L1304-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/350.js#L1304-L1418) · [Before (L1076-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/350.js#L1076-L1090)

```diff
-     }
- 
-     function bJ(II) {
-       return II.Xx(VJ)
-     }
- 
-     function WJ(II) {
-       return {
-         Tr: II.long(),
-         dr: II.long(),
-         ar: II.long(),
-         Yr: II.bool(),
-         Rr: nJ(II),
-         um: AJ(II),
-         Xm: bJ(II)
+       entityCrouching(OO) {
+         const DO = this.core.A_(OO);
+         return this.afterCall(), DO
+       }
+       entityDrawn(OO) {
+         const DO = this.core.R_(OO);
+         return this.afterCall(), DO
+       }
+       predictServerPosition(OO, DO, MO, TO) {
+         const SO = this.core.kOO(OO, DO, MO, TO);
+         return this.afterCall(), SO
+       }
+       setOtherEntitySetting(OO, DO, MO) {
+         const TO = this.core.YOO(OO, DO, MO);
+         return this.afterCall(), TO
+       }
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L4)

```diff
-   44405: (II, JI, iI) => {
+   43813: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L6-L7)

```diff
-       b: () => rI,
-       d: () => mI
+       c: () => kO,
+       d: () => uO,
+       e: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L9-L12` → after: `L10-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L10-L15) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L9-L12)

```diff
-     let pI = Number.NEGATIVE_INFINITY;
- 
-     function rI() {
-       pI = performance.now()
+     var TO = MO(43816),
+       SO = MO(7734),
+       HO = MO(43824);
+ 
+     function IO(OO) {
+       return OO.payloadKind === SO.hc.Msgpack ? (0, TO.d)(OO.payload) : void 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L16` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L19-L23) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L16)

```diff
-       return JI - pI <= II
+       if (DO.payloadKind === SO.hc.Bytes || DO.payloadKind === SO.hc.MsgpackBin) return (0, HO.e)(OO, DO.payload)
+     }
+ 
+     function kO(OO) {
+       return null !== OO && "object" === typeof OO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L19-L35` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L26) · [Before (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L19-L35)

```diff
-   44385: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => pI
-     });
-     const pI = {
-       stop: () => pI,
-       fade: () => pI,
-       rate: () => pI,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => pI,
-       setPannerAttr: () => pI,
-       setPosition: () => pI,
-       setMuffle: () => pI
-     }
-   },
- ... (1 more removed lines; see GitHub link above)
+   43830: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L39` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L30-L32) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L39)

```diff
-       m: () => wI
+       l: () => zO,
+       n: () => QO,
+       r: () => xO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L41-L49` → after: `L34-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L34-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L34-L68) · [Before (L41-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L41-L49)

```diff
-     var pI = iI(7864),
-       rI = iI(4343),
-       mI = iI(7724);
-     let EI = !1,
-       gI = !1;
- 
-     function wI(II) {
-       EI = !0;
-       try {
+     var TO = MO(7734),
+       SO = MO(41494);
+     const HO = new Map,
+       IO = new Set,
+       uO = new Set;
+     let kO = 0,
+       aO = 0;
+ 
+     function QO(OO, DO) {
+       let MO = HO.get(OO);
+       return MO || (MO = new Set, HO.set(OO, MO)), MO.add(DO), () => {
+         MO.delete(DO)
+       }
+     }
+ 
+     function LO() {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L51-L77` → after: `L70-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L70-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L70-L91) · [Before (L51-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L51-L77)

```diff
-       } finally {
-         EI = !1
-       }
-     }
- 
-     function MI(II, JI) {
-       if (EI) return !1;
-       switch (II) {
-         case pI.L.MouseDown:
-         case pI.L.MouseUp:
-         case pI.L.TouchStart:
-         case pI.L.TouchEnd:
-         case pI.L.TouchCancel:
-         case pI.L.TouchButton:
-           return !0;
-         case pI.L.KeyDown:
- ... (11 more removed lines; see GitHub link above)
+       } catch (MO) {
+         OO ? (0, SO.o)(MO, EO) : console.error(EO, MO)
+       }
+     }
+     const xO = {
+       fire: function(OO) {
+         if ("connection" === OO.type) {
+           const DO = OO.phase === TO.D.Activated && OO.conn !== kO && OO.conn > aO,
+             MO = (OO.phase === TO.D.Left || OO.phase === TO.D.Closed) && OO.conn === kO;
+           return void(DO || MO ? (kO = DO ? OO.conn : 0, PO(!0)) : OO.phase === TO.D.Resumed && 0 !== kO && OO.conn > aO && (kO = OO.conn, PO(!0, uO)))
+         }
+         const DO = HO.get(OO.xu);
+         if (DO && OO.conn === kO && 0 !== kO)
+           for (const TO of DO) try {
+             TO(OO)
+           } catch (MO) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L80` → after: `L94-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L94-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L94-L345) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L80)

```diff
-   44494: (II, JI, iI) => {
+   43816: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO,
+       h: () => QO
+     });
+     const TO = new TextDecoder;
+ 
+     function SO(OO) {
+       const DO = new HO(OO),
+         MO = DO.value();
+       if (DO.at !== OO.length) throw new Error(`msgpack: ${OO.length-DO.at} bytes after the value`);
+       return MO
+     }
+     class HO {
+       constructor(OO) {
+         this.bytes = OO, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(OO.buffer, OO.byteOffset, OO.byteLength)
+ ... (236 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L84` → after: `L349-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L349-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L349-L455) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L84)

```diff
-     const pI = 2e3
+     var TO = MO(43807);
+     const SO = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class HO {
+       constructor(OO) {
+         this.buf = OO, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+       long() {
+         let OO = this.u8(),
+           DO = 127 & OO,
+           MO = 128;
+         for (; 128 & OO;) {
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L86` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L457) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L86)

```diff
-   44501: (II, JI, iI) => {
+   43807: (OO, DO, MO) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L88-L90` → after: `L459-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L459-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L459-L484) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L88-L90)

```diff
-       b: () => EI,
-       c: () => mI,
-       g: () => rI
+       $: () => wO,
+       A: () => SO,
+       E: () => uO,
+       G: () => zO,
+       I: () => AO,
+       L: () => sO,
+       O: () => KO,
+       P: () => QO,
+       Q: () => LO,
+       T: () => RO,
+       X: () => EO,
+       bb: () => PO,
+       cb: () => kO,
+       e: () => ZO,
+       gb: () => eO,
+       h: () => xO,
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L92-L107` → after: `L486-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L486-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L486-L511) · [Before (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L92-L107)

```diff
-     let pI = null;
- 
-     function rI(II) {
-       pI = II
-     }
- 
-     function mI(II) {
-       pI === II && (pI = null)
-     }
- 
-     function EI() {
-       var II;
-       null === (II = pI) || void 0 === II || II()
-     }
-   },
-   44388: (II, JI, iI) => {
+     const TO = 2,
+       SO = 12,
+       HO = 27,
+       IO = 40,
+       uO = 52,
+       kO = 59,
+       aO = 63,
+       QO = 83,
+       LO = 84,
+       gO = 89,
+       zO = 91,
+       EO = 93,
+       PO = 94,
+       xO = 95,
+       XO = 97,
+       pO = 101,
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L109-L123` → after: `L513-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L513-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/351.js#L513-L1122) · [Before (L109-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/351.js#L109-L123)

```diff
-       if (!Object.prototype.hasOwnProperty.call(II, JI)) throw new TypeError("attempted to use private field on non-instance");
-       return II
-     }
-     iI.d(JI, {
-       e: () => pI
-     })
-   },
-   44390: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => rI
-     });
-     var pI = 0;
- 
-     function rI(II) {
-       return "__private_" + pI++ + "_" + II
+       switch (OO) {
+         case TO:
+           return function(OO) {
+             return {
+               vD: vO(OO),
+               GD: OO.float(),
+               nD: OO.long()
+             }
+           }(DO);
+         case SO:
+           return function(OO) {
+             return {
+               DO: fO(OO),
+               MO: fO(OO)
+             }
+           }(DO);
+ ... (594 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44530: (II, JI, iI) => {
+   44085: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L7) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L8)

```diff
-       i: () => uI
+       h: () => HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L14` → after: `L9-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L9-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L42) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L14)

```diff
-     var pI = iI(2687),
-       rI = iI(1683),
-       mI = iI(44199),
-       EI = iI(44207),
-       gI = iI(44227);
+     var TO = MO(2988),
+       SO = MO(685);
+ 
+     function HO(OO, DO) {
+       return null !== OO.gameSource && (0, TO.m)(DO, OO.gameSource)
+     }
+ 
+     function IO(OO, DO) {
+       if (null === OO.gameSource || "" === OO.gameSource || null === DO) return !0;
+       const MO = (0, SO.m)(DO) ? (0, SO.w)(DO) : null;
+       return null !== MO && HO(OO, MO)
+     }
+   },
+   44037: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L19` → after: `L45-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L45-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L45-L265) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L17-L19)

```diff
-         this.members = new Map
-       }
-       apply(II) {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO,
+           DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO.k;
+         this.decode = OO, this.register = DO, this.decoded = new Map
+       }
+       warm() {
+         for (let OO = 0; OO < TO.e.length; OO++) this.part(OO).catch((DO => {
+           console.warn(`The grayscale armour ${TO.e[OO]} image didn't decode ahead of use`, DO)
+         }))
+       }
+       async load(OO, DO) {
+         const {
+           width: MO,
+           height: HO,
+           pixels: IO
+         } = await this.part(OO), uO = new ImageData(function(OO, DO) {
+           const MO = new Uint8ClampedArray(OO.length);
+ ... (205 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L21-L23` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L267) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L21-L23)

```diff
-           added: [],
-           removed: [],
-           settingChanges: []
+           key: OO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L25-L36` → after: `L269-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L269-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L269-L327) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L25-L36)

```diff
-         for (const pI of II.xJ) {
-           let II = this.members.get(pI.kJ);
-           if (II || (II = {
-               name: null,
-               settings: {}
-             }, this.members.set(pI.kJ, II), JI.added.push(pI.kJ)), null !== pI.eJ && (II.name = pI.eJ), null !== pI.PJ || pI.DJ.length > 0) {
-             const iI = null === pI.PJ ? {} : JSON.parse(pI.PJ);
-             Object.assign(II.settings, iI);
-             for (const JI of pI.DJ) delete II.settings[JI], iI[JI] = void 0;
-             JI.settingChanges.push({
-               playerId: pI.kJ,
-               settings: iI
+         this.loading.set(DO, MO), this.loadKey(OO).then((TO => {
+           this.Vg || this.loading.get(DO) !== MO ? this.release(TO.id) : (this.loading.delete(DO), this.answered.set(TO.id, OO), this.ready.push({
+             record: CO(OO, zO, TO),
+             key: OO,
+             id: TO.id
+           }))
+         }), (TO => {
+           if (this.Vg || this.loading.get(DO) !== MO) return;
+           this.loading.delete(DO), this.onFailure({
+             key: OO,
+             error: TO
+           });
+           const SO = TO instanceof IO.c && "decode" === TO.stage ? EO : PO;
+           this.ready.push({
+             record: CO(OO, SO, null),
+             key: OO,
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L39-L47` → after: `L330-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L330-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L330-L335) · [Before (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L39-L47)

```diff
-         }
-         for (const pI of II.LJ) {
-           const II = this.members.get(pI);
-           var iI;
-           if (II) this.members.delete(pI), JI.removed.push({
-             playerId: pI,
-             name: null !== (iI = II.name) && void 0 !== iI ? iI : void 0
-           })
-         }
+           this.glbTakenCount.get(OO.word) === DO && this.glbImages.set(OO.word, MO)
+         }
+         const TO = null === (DO = MO) || void 0 === DO ? void 0 : DO[OO.index];
+         if (!TO) throw new IO.c("decode", `image ${OO.index} of file ${2147483647&OO.word}`, {
+           cause: null
+         });
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L50-L60` → after: `L338-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L338-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L338-L482) · [Before (L50-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L50-L60)

```diff
-       has(II) {
-         return this.members.has(II)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(II) {
-         var JI, iI;
-         return null !== (JI = null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : void 0
-       }
-       getSettings(II) {
+     }
+ 
+     function pO(OO) {
+       let {
+         kind: DO,
+         index: MO,
+         word: TO
+       } = OO;
+       return `${DO}:${MO}:${TO}`
+     }
+ 
+     function wO(OO, DO) {
+       if (null === OO) throw new IO.c("fetch", `no URL for image ${pO(DO)}`, {
+         cause: null
+       });
+       return OO
+ ... (129 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L62-L93` → after: `L484-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L484-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L484-L639) · [Before (L62-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L62-L93)

```diff
-         return null === (JI = this.members.get(II)) || void 0 === JI ? void 0 : JI.settings
-       }
-       getSetting(II, JI) {
-         var iI;
-         return null === (iI = this.members.get(II)) || void 0 === iI ? void 0 : iI.settings[JI]
-       }
-       clear() {
-         this.members.clear()
-       }
-     };
-     let MI = {};
- 
-     function uI(II) {
-       return MI[II]
-     }
-     const xI = new rI.b;
- ... (16 more removed lines; see GitHub link above)
+         const MO = await uO(),
+           TO = null === MO ? null : DO(MO),
+           SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.slice(TO.lastIndexOf("/") + 1)) && void 0 !== OO ? OO : null;
+         return "Player_Atlas" === SO ? null : SO
+       }), MO)
+     }
+     async function aO(OO, DO, MO) {
+       if (null !== OO) {
+         const MO = await DO(),
+           TO = null === MO ? null : OO.textureUrl(MO);
+         if (null !== TO) return TO
+       }
+       return MO()
+     }
+     const QO = 0;
+ 
+ ... (140 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L96-L274` → after: `L871-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L871-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/352.js#L871-L904) · [Before (L96-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/352.js#L96-L274)

```diff
-           added: rI,
-           removed: gI,
-           settingChanges: MI
-         } = wI.apply(JI),
-         uI = new Set;
-       for (const pI of MI)
-         for (const II in pI.settings) uI.add(II);
-       const xI = iI || rI.length > 0 || gI.length > 0;
-       (xI || uI.has("hideNameSeed")) && function() {
-         const II = new Map;
-         for (const JI of wI.ids()) {
-           const iI = wI.getName(JI),
-             pI = wI.getSetting(JI, "hideNameSeed");
-           void 0 !== iI && void 0 !== pI && null !== pI && II.set(iI, pI)
-         }
-         pI.b.replaceAll(II)
- ... (163 more removed lines; see GitHub link above)
+           width: QO,
+           height: gO
+         } = aO,
+         zO = XO++;
+       return TO && QO * gO * 4 >= ((0, SO.k)() ? IO : HO) && pO.set(zO, {
+         bytes: kO.slice(),
+         url: uO,
+         orientation: MO,
+         decoding: !1,
+         failures: 0
+       }), sO(zO, aO), {
+         id: zO,
+         width: QO,
+         height: gO
+       }
+     }
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L9)

```diff
-   44597: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       iconPackKib: () => kI,
-       loadIconPack: () => wI,
-       packedBlockTexture: () => uI,
-       packedItemSprite: () => xI
+   44006: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO,
+       h: () => HO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L11-L15` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L9) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L15)

```diff
-     let pI = null,
-       rI = null,
-       mI = null;
-     const EI = new Map,
-       gI = new Set;
+     let TO = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L18-L55` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L12) · [Before (L18-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L18-L55)

```diff
-       const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return mI ??= (async () => {
-         const JI = await fetch(`${iI.p}${II}`, {
-           priority: "low"
-         });
-         if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
-         const mI = await JI.blob(),
-           EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           gI = JSON.parse(await mI.slice(4, 4 + EI).text());
-         let wI = 4 + EI;
-         const MI = II => {
-             const JI = new Map;
-             for (const [iI, pI] of II) JI.set(iI, {
-               start: wI,
-               end: wI + pI
-             }), wI += pI;
- ... (22 more removed lines; see GitHub link above)
+       TO = performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L59` → after: `L16-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L16-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L16-L53) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L59)

```diff
-       return MI("blocks", II, JI)
+       return DO - TO <= OO
+     }
+   },
+   43978: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = {
+       stop: () => TO,
+       fade: () => TO,
+       rate: () => TO,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => TO,
+       setPannerAttr: () => TO,
+       setPosition: () => TO,
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L63` → after: `L57-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L57-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L57-L99) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L63)

```diff
-       return MI("items", II, JI)
+       if (IO) return !1;
+       switch (OO) {
+         case TO.L.MouseDown:
+         case TO.L.MouseUp:
+         case TO.L.TouchStart:
+         case TO.L.TouchEnd:
+         case TO.L.TouchCancel:
+         case TO.L.TouchButton:
+           return !0;
+         case TO.L.KeyDown:
+         case TO.L.KeyUp:
+           return 0 === (DO & SO.f.Repeat) && !(0, HO.h)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L67` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/353.js#L103-L123) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/353.js#L67)

```diff
-       return null === pI ? 0 : Math.round(pI.size / 1024)
+       var OO;
+       null === (OO = TO) || void 0 === OO || OO()
+     }
+   },
+   43985: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       if (!Object.prototype.hasOwnProperty.call(OO, DO)) throw new TypeError("attempted to use private field on non-instance");
+       return OO
+     }
+     MO.d(DO, {
+       b: () => TO
+     })
+   },
+   43989: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   44617: (II, JI, iI) => {
+   44133: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => gO,
+       g: () => kO,
+       j: () => QO
+     });
+     var TO = MO(2605),
+       SO = MO(1615),
+       HO = MO(43807),
+       IO = MO(43813),
+       uO = MO(43830);
+     const kO = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(OO) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/354.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/354.js#L6)

```diff
-       default: () => pI
+       packetTapSource: () => gO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L63` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/354.js#L150-L274) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L63)

```diff
-     const pI = {
-       welcome: iI.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: iI.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: iI.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: iI.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: iI.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: iI.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: iI.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: iI.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: iI.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: iI.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: iI.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: iI.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: iI.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: iI.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: iI.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var TO = MO(2627),
+       SO = MO(43782),
+       HO = MO(7725),
+       IO = MO(44133),
+       uO = MO(41535),
+       kO = MO(13),
+       aO = (MO(1779), MO(42042), MO(7734));
+ 
+     function QO(OO) {
+       const DO = OO.host(),
+         MO = [],
+         TO = [NaN, NaN, NaN];
+       let HO = Number.MAX_SAFE_INTEGER,
+         IO = !1;
+       if (null !== DO && void 0 !== DO && DO.isCoreRunning)
+         if (DO.api.readPosition(DO.api.localId, TO)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   44962: (II, JI, iI) => {
+   44206: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9)

```diff
-       AchievementsMenuBody: () => CI,
-       AchievementsTabLabel: () => hI,
-       AchievementsTabShown: () => cI,
-       default: () => KI
+       iconPackKib: () => gO,
+       loadIconPack: () => kO,
+       packedBlockTexture: () => QO,
+       packedItemSprite: () => LO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L64` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L15) · [Before (L11-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L64)

```diff
-     iI(42060);
-     var pI = iI(66),
-       rI = iI(453),
-       mI = iI(1429),
-       EI = iI(1566),
-       gI = iI(2048),
-       wI = iI(44965),
-       MI = iI(45008),
-       uI = iI(45012),
-       xI = iI(45036),
-       kI = iI(45104),
-       eI = iI(45051),
-       PI = iI(45111),
-       DI = iI(42082),
-       LI = iI(45132),
-       XI = iI(38624),
- ... (38 more removed lines; see GitHub link above)
+     let TO = null,
+       SO = null,
+       HO = null;
+     const IO = new Map,
+       uO = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L67-L91` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L18-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L18-L43) · [Before (L67-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L67-L91)

```diff
-       const II = (0, MI.f)(),
-         JI = !0 === II.hidden;
-       (0, pI.useEffect)((() => {
-         JI && mI.b.openPage(rI.r.SETTINGS)
-       }), [JI]);
-       const iI = (0, MI.j)(),
-         EI = (0, eI.i)(),
-         [wI] = (0, pI.useState)(LI.g);
-       (0, pI.useEffect)((() => {
-         (0, gI.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, LI.d)()
-       }), []);
-       const uI = (0, DI.g)(iI ? null : PI.e),
-         xI = (0, PI.i)("loaded" === uI.status ? uI.response : null, PI.d);
-       return iI || null !== xI.snapshot ? (0, HI.jsx)(CI, {
- ... (9 more removed lines; see GitHub link above)
+       const OO = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return HO ??= (async () => {
+         const DO = await fetch(`${MO.p}${OO}`, {
+           priority: "low"
+         });
+         if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
+         const HO = await DO.blob(),
+           IO = new DataView(await HO.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           uO = JSON.parse(await HO.slice(4, 4 + IO).text());
+         let kO = 4 + IO;
+         const aO = OO => {
+             const DO = new Map;
+             for (const [MO, TO] of OO) DO.set(MO, {
+               start: kO,
+               end: kO + TO
+             }), kO += TO;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L94-L113` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L46-L55) · [Before (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L94-L113)

```diff
-     function yI(II) {
-       let {
-         failed: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, EI.D)();
-       return (0, HI.jsx)(XI.e, {
-         className: "AchievementsMenu",
-         children: (0, HI.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, HI.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: JI && (0, HI.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: iI("achievements:loadFailed")
- ... (4 more removed lines; see GitHub link above)
+     function aO(OO, DO, MO) {
+       if (null === MO) return null;
+       const HO = `${OO}/${DO}`;
+       if (null === TO || null === SO) return uO.add(HO), MO;
+       const kO = IO.get(HO);
+       if (void 0 !== kO) return kO;
+       const aO = SO[OO].get(DO);
+       if (void 0 === aO || uO.has(HO)) return MO;
+       const QO = URL.createObjectURL(TO.slice(aO.start, aO.end, "image/png"));
+       return IO.set(HO, QO), QO
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L116-L128` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L58-L59) · [Before (L116-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L116-L128)

```diff
-     function cI(II) {
-       let {
-         children: JI
-       } = II;
-       const {
-         hidden: iI
-       } = (0, MI.f)();
-       return !0 === iI ? null : (0, HI.jsx)(HI.Fragment, {
-         children: JI
-       })
-     }
-     async function nI(II) {
-       if (!wI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
+     function QO(OO, DO) {
+       return aO("blocks", OO, DO)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L131-L193` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L62-L63) · [Before (L131-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L131-L193)

```diff
-     function CI(II) {
-       let {
-         snapshot: JI,
-         canChange: iI,
-         saveShowcase: pI = (iI ? nI : null),
-         claims: rI = (iI ? ZI : null),
-         friends: mI,
-         openOnKey: gI = null,
-         tabsInMenuBar: wI = !0
-       } = II;
-       const {
-         t: eI
-       } = (0, EI.D)(), PI = {
-         claims: rI,
-         saveShowcase: pI,
-         rarities: (0, MI.b)(),
- ... (47 more removed lines; see GitHub link above)
+     function LO(OO, DO) {
+       return aO("items", OO, DO)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L197-L201` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/355.js#L67) · [Before (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/355.js#L197-L201)

```diff
-       return rI && performance.now() - rI.atMs < pI ? rI.key : null
-     }
- 
-     function gI() {
-       rI = null
+       return null === TO ? 0 : Math.round(TO.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L6)

```diff
-   45012: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => BI
+   44318: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => TO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L924` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L63) · [Before (L8-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L924)

```diff
-     var pI = iI(66),
-       rI = iI(88),
-       mI = iI(1427),
-       EI = iI.n(mI),
-       gI = iI(4572),
-       wI = iI(42073),
-       MI = iI(1566),
-       uI = iI(4646),
-       xI = iI(38629),
-       kI = iI(7136),
-       eI = iI(45015),
-       PI = iI(45023),
-       DI = iI(2008),
-       LI = iI(1868),
-       XI = iI(1908),
-       HI = iI(45036),
- ... (901 more removed lines; see GitHub link above)
+     const TO = {
+       welcome: MO.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: MO.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: MO.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: MO.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: MO.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: MO.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: MO.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: MO.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: MO.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: MO.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: MO.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: MO.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: MO.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: MO.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: MO.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L4)

```diff
-   45178: (II, JI, iI) => {
+   44623: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L6)

```diff
-       LobbyManageView: () => WI
+       AchievementsMenuBody: () => RO,
+       AchievementsTabLabel: () => CO,
+       AchievementsTabShown: () => sO,
+       default: () => KO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L34` → after: `L11-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L11-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L11-L117) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L34)

```diff
-     var pI = iI(66),
-       rI = iI(2048),
-       mI = iI(42792),
-       EI = iI(4398),
-       gI = iI(4405),
-       wI = iI(42649),
-       MI = iI(1427),
-       uI = iI.n(MI),
-       xI = iI(1566),
-       kI = iI(39137),
-       eI = iI(1908),
-       PI = iI(2021),
-       DI = iI(45180),
-       LI = iI(45185),
-       XI = iI(45207),
-       HI = iI(45215),
- ... (11 more removed lines; see GitHub link above)
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(1357),
+       IO = MO(1489),
+       uO = MO(1960),
+       kO = MO(44265),
+       aO = MO(44258),
+       QO = MO(44630),
+       LO = MO(44636),
+       gO = MO(44670),
+       zO = MO(44643),
+       EO = MO(44673),
+       PO = MO(41666),
+       xO = MO(44691),
+       XO = MO(38727),
+ ... (91 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L37-L100` → after: `L120-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L120-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L120-L139) · [Before (L37-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L37-L100)

```diff
-       return (0, yI.jsxs)("section", {
-         ref: JI,
-         className: "ScrollSection",
-         "data-pad-initial-area": iI || void 0,
-         children: [pI && (0, yI.jsx)("div", {
-           className: "ScrollSectionHeading",
-           "data-pad-focusable": iI || void 0,
-           "data-pad-unavailable": iI || void 0,
-           children: (0, yI.jsx)(KI.e, {
-             label: pI
-           })
-         }), rI]
-       })
-     }
-     var nI = iI(45015);
-     const CI = {
- ... (48 more removed lines; see GitHub link above)
+       const {
+         hidden: MO
+       } = (0, aO.f)();
+       return !0 === MO ? null : (0, pO.jsx)(pO.Fragment, {
+         children: DO
+       })
+     }
+     async function AO(OO) {
+       if (!kO.achievementClientState.setShowcase(OO)) throw new Error("The showcase request wasn't sent")
+     }
+ 
+     function RO(OO) {
+       let {
+         snapshot: DO,
+         canChange: MO,
+         saveShowcase: TO = (MO ? AO : null),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L104-L156` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L143-L150) · [Before (L104-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L104-L156)

```diff
-       } = (0, xI.D)(), pI = CI[JI];
-       return (0, yI.jsxs)(yI.Fragment, {
-         children: [(0, yI.jsx)(eI.d, {
-           name: pI.icon
-         }), " ", iI(pI.title)]
-       })
-     }
- 
-     function VI(II) {
-       var JI;
-       const {
-         t: iI
-       } = (0, xI.D)(), {
-         pages: mI,
-         landing: EI
-       } = II, gI = (0, pI.useRef)(null), wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(null), [eI] = (0, pI.useState)(null !== (JI = null === EI || void 0 === EI ? void 0 : EI.page) && void 0 !== JI ? JI : null), PI = null !== eI && mI.includes(eI) ? [eI, ...mI.filter((II => II  … [truncated]
- ... (37 more removed lines; see GitHub link above)
+       } = (0, IO.E)(), EO = {
+         claims: SO,
+         saveShowcase: TO,
+         rarities: (0, aO.d)(),
+         friends: HO
+       };
+       return (0, pO.jsx)(XO.b, {
+         className: "AchievementsMenu",
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L158-L191` → after: `L152-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L152-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L152-L174) · [Before (L158-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L158-L191)

```diff
-           ref: gI,
-           className: "LobbyManage",
-           ...jI.scrollerProps,
-           children: [mI.length > 1 && (0, yI.jsx)(hI.c, {
-             tabs: mI.map((II => ({
-               value: II,
-               icon: CI[II].icon,
-               label: iI(CI[II].title)
-             }))),
-             value: jI.lit,
-             ariaLabel: iI("lobbyManageEntry:manageLobby"),
-             reselectable: !0,
-             onChange: oI,
-             rowRef: MI
-           }), (0, yI.jsx)(kI.d, {}), (0, yI.jsx)("div", {
-             ref: wI,
- ... (18 more removed lines; see GitHub link above)
+           className: "AchievementsMenuInner",
+           children: [(0, pO.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, pO.jsx)(gO.d, {
+               level: DO.level,
+               wide: !0
+             }), SO && (0, pO.jsx)(LO.b, {
+               snapshot: DO,
+               claims: SO,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !DO.hasRecord && (0, pO.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: zO("achievements:noRecordYet")
+             }), !MO && 0 === DO.claimable.length && DO.unclaimed.length > 0 && (0, pO.jsx)("span", {
+               className: "AchievementsMenuNotice",
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L196-L200` → after: `L179-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L179-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L179-L192) · [Before (L196-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L196-L200)

```diff
- 
-     function bI(II) {
-       return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
-         page: II.page,
-         seq: II.seq
+   },
+   44691: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => uO,
+       g: () => IO,
+       h: () => HO
+     });
+     const TO = 5e3;
+     let SO = null;
+ 
+     function HO(OO) {
+       SO = {
+         key: OO,
+         atMs: performance.now()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L204-L327` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/357.js#L196-L201) · [Before (L204-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/357.js#L204-L327)

```diff
-     function WI(II) {
-       let {
-         leaderboard: JI
-       } = II;
-       const iI = (0, wI.b)(),
-         MI = (0, gI.g)((0, mI.d)()),
-         uI = (0, EI.l)(),
-         [xI, kI] = (0, pI.useState)((() => bI(uI))),
-         [eI, PI] = (0, pI.useState)(null);
-       return (0, pI.useEffect)((() => {
-         null === uI && (0, rI.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, pI.useEffect)((() => {
-         null !== uI && (kI((II => (null === II || void 0 === II ? void 0 : II.seq) === uI.seq ? II : bI(uI))), void 0 !== uI.focusName && "players" === uI.page ? PI({
- ... (108 more removed lines; see GitHub link above)
+     function IO() {
+       return SO && performance.now() - SO.atMs < TO ? SO.key : null
+     }
+ 
+     function uO() {
+       SO = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   45036: (II, JI, iI) => {
+   44630: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L6-L223` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L6) · [Before (L6-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L6-L223)

```diff
-       c: () => xI,
-       d: () => uI,
-       h: () => MI
-     });
-     var pI = iI(66),
-       rI = iI(1566),
-       mI = iI(2008),
-       EI = iI(45023),
-       gI = iI(42071),
-       wI = iI(1453);
- 
-     function MI(II) {
-       const [JI, iI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)(null);
-       return {
-         claiming: JI === II,
-         failed: rI === II,
- ... (202 more removed lines; see GitHub link above)
+       d: () => WD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L225` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L10) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L225)

```diff
-     var pI = iI(1427),
+     var TO = MO(63),
+       SO = MO(80),
+       HO = MO(1348),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L227-L231` → after: `L12-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L12-L26) · [Before (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L227-L231)

```diff
-       mI = iI(66),
-       EI = iI(756),
-       gI = iI(1566),
-       wI = iI(1908),
-       MI = iI(139);
+       uO = MO(4412),
+       kO = MO(41661),
+       aO = MO(1489),
+       QO = MO(4464),
+       LO = MO(38733),
+       gO = MO(7035),
+       zO = MO(44632),
+       EO = MO(44301),
+       PO = MO(1940),
+       xO = MO(1812),
+       XO = MO(1844),
+       pO = MO(44636),
+       wO = MO(44296),
+       CO = MO(654),
+       ZO = MO(115);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L237-L242` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L32-L37) · [Before (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L237-L242)

```diff
-     var kI = iI(5608),
-       eI = iI(5038),
-       PI = iI(1481),
-       DI = iI(2253),
-       LI = iI(45051),
-       XI = iI(1453);
+     var sO = MO(5443),
+       AO = MO(4853),
+       RO = MO(1410),
+       jO = MO(2160),
+       eO = MO(44643),
+       yO = MO(1386);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L253` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L48) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L253)

```diff
-       } = (0, gI.D)(), {
+       } = (0, aO.E)(), {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L255` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L50) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L255)

```diff
-       } = (0, PI.b)(), [HI, ZI] = (0, mI.useState)(null), [KI, yI] = (0, mI.useState)(null), cI = (0, mI.useRef)(!0);
+       } = (0, RO.d)(), [QO, LO] = (0, TO.useState)(null), [gO, zO] = (0, TO.useState)(null), EO = (0, TO.useRef)(!0);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L260` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L55) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L260)

```diff
-         const pI = (0, MI.b)(II.achHeld, JI);
+         const TO = (0, ZO.e)(OO.achHeld, DO);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L277-L278` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L72-L73) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L277-L278)

```diff
-         FI = CI && CI.length > 0 ? CI : null,
-         NI = null !== FI && void 0 !== FI ? FI : nI.named,
+         pO = xO && xO.length > 0 ? xO : null,
+         wO = null !== pO && void 0 !== pO ? pO : PO.named,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L285` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L80) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L285)

```diff
-           children: [(0, XI.jsx)(wI.d, {
+           children: [(0, yO.jsx)(XO.b, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L301` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L96) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L301)

```diff
-               yI(II), (0, LI.e)(eI, II).then((JI => {
+               zO(OO), (0, eO.b)(kO, OO).then((DO => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L307` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L102) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L307)

```diff
-                 console.error("Failed to load an achievement's friends", II), cI.current && DI.k.showMessage({
+                 console.error("Failed to load an achievement's friends", OO), EO.current && jO.g.showMessage({
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L336` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L131) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L336)

```diff
-         eI.b.release(iI)
+         AO.c.release(MO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L341` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L136) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L341)

```diff
-         [eI.f]: !0,
+         [AO.g]: !0,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L343-L345` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L138-L140) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L343-L345)

```diff
-           const II = (0, kI.e)(JI.achName);
-           eI.b.toggle(iI, {
-             playerSocialPreview: null !== II && void 0 !== II ? II : ZI(JI),
+           const OO = (0, sO.c)(DO.achName);
+           AO.c.toggle(MO, {
+             playerSocialPreview: null !== OO && void 0 !== OO ? OO : fO(DO),
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L362` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L157) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L362)

```diff
-         nameColour: EI.e,
+         nameColour: CO.c,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L368-L379` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L163-L169) · [Before (L368-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L368-L379)

```diff
-   },
-   45104: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => uI
-     });
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(41661),
-       EI = iI(1566),
-       gI = iI(1908),
-       wI = iI(42071),
-       MI = iI(1453);
+     var NO = MO(38485),
+       lO = MO(44299),
+       dO = MO(44649),
+       qO = MO(44284),
+       hO = MO(44309),
+       rO = MO(41655),
+       cO = MO(1564);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L383-L385` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L173-L179) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L383-L385)

```diff
-         level: JI,
-         totalXp: iI,
-         wide: pI = !1
+         badge: DO,
+         snapshot: MO,
+         context: SO,
+         shownKey: HO,
+         onShowTier: uO,
+         onClose: kO,
+         nowMs: QO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L390-L399` → after: `L184-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L184-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L184-L197) · [Before (L390-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L390-L399)

```diff
-       } = (0, EI.D)();
-       if (!mI.b) return null;
-       const kI = xI.code,
-         eI = (0, wI.R)(uI, kI, JI);
-       let PI;
-       return pI ? PI = eI : void 0 !== iI && (PI = uI("achievements:xp", {
-         xp: iI.toLocaleString(kI)
-       })), (0, MI.jsxs)("div", {
-         className: rI()("AchievementLevelChip", {
-           Wide: pI
+       } = (0, aO.E)(), xO = (0, EO.A)(DO, HO), CO = (0, EO.v)(DO, xO), ZO = null === xO.unlockedAt, KO = (0, rO.m)(LO, xO), UO = ZO ? xO : DO.next, sO = null === UO || null === UO.countsIn || UO.hidden ? null : (0, rO.j)(LO, UO.countsIn, UO.scope, UO.countsInMaxPerMinute), AO = S … [truncated]
+         after: WO
+       } = (0, gO.e)(eO, "y", xO.key), fO = (0, TO.useRef)(!0);
+       return (0, TO.useEffect)((() => {
+         var OO;
+         null === HO || fO.current || (null === (OO = YO.current) || void 0 === OO || OO.focus());
+         fO.current = !1
+       }), [HO]), (0, yO.jsxs)(cO.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: eO,
+         className: IO()("AchievementCabinetDetail", (0, wO.d)(xO.difficulty), {
+           MoreBelow: WO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L401-L410` → after: `L199-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L199-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L199-L237) · [Before (L401-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L401-L410)

```diff
-         title: eI,
-         children: [(0, MI.jsxs)("span", {
-           className: "AchievementLevelChipBadge",
-           style: {
-             color: (0, mI.d)(JI.level)
-           },
-           children: [(0, MI.jsx)(gI.d, {
-             name: "trophy"
-           }), uI("achievements:accountLevel", {
-             level: JI.level.toLocaleString(kI)
+         children: [(0, yO.jsx)(PO.R, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: LO("notifications:close"),
+           onClick: kO,
+           children: (0, yO.jsx)(XO.b, {
+             name: "xmark"
+           })
+         }), (0, yO.jsxs)("div", {
+           ref: YO,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, yO.jsx)(NO.c, {
+             className: "AchievementCabinetDetailIcon",
+             scope: xO.scope,
+             id: xO.id,
+             locked: ZO,
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L412-L419` → after: `L239-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L239-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L239-L280) · [Before (L412-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L412-L419)

```diff
-         }), (pI || void 0 !== PI) && (0, MI.jsxs)("span", {
-           className: "AchievementLevelChipBody",
-           children: [pI && (0, MI.jsx)("span", {
-             className: "AchievementLevelChipBar",
-             children: (0, MI.jsx)("span", {
-               className: "AchievementLevelChipFill",
-               style: {
-                 width: 100 * JI.xpIntoLevel / JI.xpForNextLevel + "%"
+         }), (KO || null !== sO) && (0, yO.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [KO, null !== sO && (0, yO.jsx)(FO, {
+             text: sO
+           })]
+         }), (0, yO.jsx)(BO, {
+           view: xO
+         }), AO && (0, yO.jsx)(hO.b, {
+           rarity: AO
+         }), null !== xO.companion && (0, yO.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, yO.jsx)(XO.b, {
+             name: "user-group"
+           }), LO("achievements:earnedWith", {
+             name: xO.companion
+           })]
+ ... (26 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L422-L425` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L283) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L422-L425)

```diff
-           }), void 0 !== PI && (0, MI.jsx)("span", {
-             className: "AchievementLevelChipText",
-             children: PI
-           })]
+           }, OO.key)))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L429-L462` → after: `L287-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L287-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L287-L307) · [Before (L429-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L429-L462)

```diff
-   },
-   45119: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => wI
-     });
-     const pI = 64;
-     var rI = iI(2066),
-       mI = iI(1488),
-       EI = iI(5426),
-       gI = iI(42082);
-     async function wI(II) {
-       const JI = await mI.userContextManager.getCurrentUserContext(),
-         iI = [];
-       try {
-         for (let mI = 0; mI < II.length; mI += pI) {
-           const gI = {
- ... (18 more removed lines; see GitHub link above)
+ 
+     function BO(OO) {
+       let {
+         view: DO
+       } = OO;
+       const {
+         t: MO,
+         selectedLanguage: TO
+       } = (0, aO.E)();
+       return null !== DO.unlockedAt ? (0, yO.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: DO.undated ? MO("achievements:earned") : MO("achievements:unlockedOn", {
+           date: (0, rO.e)(TO.code, DO.unlockedAt)
+         })
+       }) : DO.hidden ? (0, yO.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L478-L479` → after: `L311-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L311-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L311-L359) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L478-L479)

```diff
-       gI = II;
-       for (const JI of wI) JI()
+       let {
+         view: DO,
+         next: MO,
+         onPick: TO
+       } = OO;
+       const {
+         t: SO,
+         selectedLanguage: HO
+       } = (0, aO.E)(), uO = null === DO.unlockedAt, kO = uO ? (0, rO.W)(SO, HO.code, DO.xp) : DO.undated ? SO("achievements:earned") : (0, rO.e)(HO.code, DO.unlockedAt);
+       return (0, yO.jsxs)("button", {
+         type: "button",
+         className: IO()("AchievementCabinetTier", (0, wO.d)(DO.difficulty), {
+           Locked: uO,
+           Next: MO
+         }),
+         onClick: TO,
+ ... (33 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L482-L491` → after: `L362-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L362-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L362-L382) · [Before (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L482-L491)

```diff
-     function uI() {
-       const [II, JI] = (0, pI.useState)(gI > 0);
-       return (0, pI.useEffect)((() => {
-         const II = () => {
-           JI(gI > 0)
-         };
-         return II(), wI.add(II), () => {
-           wI.delete(II)
-         }
-       }), []), II
+     function FO(OO) {
+       let {
+         text: DO
+       } = OO;
+       return (0, yO.jsx)(xO.d, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, yO.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: DO
+         }),
+         children: (0, yO.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": DO,
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L493-L505` → after: `L384-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L384-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L384-L418) · [Before (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L493-L505)

```diff
-     async function xI(II) {
-       MI(gI + 1);
-       try {
-         const JI = {
-             achKeys: [...II]
-           },
-           iI = await rI.e.makeSocialApiRequest("/social/set-achievement-showcase", await mI.userContextManager.getCurrentUserContext(), JI, {
-             retries: 0
-           });
-         return (0, EI.f)(), iI.achShowcase
-       } finally {
-         MI(gI - 1)
-       }
+ 
+     function tO(OO) {
+       let {
+         badge: DO,
+         snapshot: MO,
+         save: SO
+       } = OO;
+       const {
+         t: HO
+       } = (0, aO.E)(), [IO, uO] = (0, TO.useState)(!1), QO = (0, dO.f)(), [LO, gO] = (0, TO.useState)(null), zO = OO => (0, EO.b)(DO, OO), pO = MO.showcase.some(zO), wO = !pO && MO.showcase.length >= kO.d;
+       return (0, yO.jsxs)(yO.Fragment, {
+         children: [(0, yO.jsx)(xO.d, {
+           tooltipInner: HO("achievements:showcaseFull"),
+           hideTooltip: !wO,
+           children: (0, yO.jsxs)(PO.X, {
+             className: "AchievementCabinetDetailAction",
+ ... (19 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L507-L513` → after: `L420-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L420-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L420-L478) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L507-L513)

```diff
-   },
-   45091: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI,
-       c: () => mI
-     });
-     var pI = iI(4566);
+     var oO = MO(390);
+     const vO = (0, TO.memo)((function(OO) {
+       let {
+         badge: DO,
+         rarities: MO,
+         picked: TO,
+         onPick: SO,
+         dragProps: HO,
+         endsIn: uO = null,
+         caption: kO = null
+       } = OO;
+       const {
+         t: QO,
+         selectedLanguage: LO
+       } = (0, aO.E)(), {
+         face: gO
+ ... (43 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L516-L521` → after: `L481-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L481-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L481-L488) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L516-L521)

```diff
-       let iI = 0;
-       for (const mI in II.unlocks) {
-         var rI;
-         (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
-       }
-       return iI
+       let {
+         endsIn: MO = null,
+         ...TO
+       } = OO, {
+         endsIn: SO = null,
+         ...HO
+       } = DO;
+       return (0, oO.Ad)(TO, HO) && (0, oO.Ad)(MO, SO)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L526-L564` → after: `L507-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L507-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L507-L510) · [Before (L526-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L526-L564)

```diff
-         creatorSet: JI
-       } = II, iI = [];
-       if (JI) {
-         const {
-           scope: mI,
-           name: EI
-         } = JI.game, gI = JI.achievements.map((JI => {
-           const iI = (0, pI.e)(mI, JI.id),
-             rI = Object.hasOwn(II.unlocks, iI) ? II.unlocks[iI] : null,
-             EI = Object.hasOwn(II.counters, iI) ? II.counters[iI] : 0;
-           return {
-             key: iI,
-             scope: mI,
-             id: JI.id,
-             title: JI.title,
-             description: JI.description,
- ... (23 more removed lines; see GitHub link above)
+         t: EO,
+         selectedLanguage: PO
+       } = (0, aO.E)(), xO = PO.code, pO = (0, bO.t)(DO, MO.scope), wO = null === HO || SO.mastered ? null : (0, lO.b)(HO, uO), CO = EO("achievements:toClaim", {
+         count: SO.toClaim.toLocaleString(xO)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L566` → after: `L512-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L512-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L512-L559) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L566)

```diff
-       return iI
+       return (0, yO.jsxs)("section", {
+         ref: zO,
+         className: "AchievementCabinetShelf",
+         children: [(0, yO.jsxs)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: [SO.mastered && (0, yO.jsx)(XO.b, {
+             name: "crown"
+           }), (0, yO.jsx)("span", {
+             children: (0, rO.z)(EO, MO.scope)
+           }), pO > 0 && (0, yO.jsx)("span", {
+             className: "AchievementCabinetShelfSecrets",
+             children: 1 === pO ? EO("achievements:secretsEarnedOne") : EO("achievements:secretsEarnedMany", {
+               count: pO.toLocaleString(xO)
+             })
+           }), wO && (0, yO.jsx)("span", {
+             className: "AchievementCabinetShelfEndsIn",
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L569-L576` → after: `L562-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L562-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L562-L610) · [Before (L569-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L569-L576)

```diff
-     function EI(II, JI) {
-       const iI = (0, pI.j)(JI);
-       if (!iI || !(0, pI.i)(iI.scope)) return null;
-       const [rI] = mI(II), EI = null !== rI && void 0 !== rI && rI.current && rI.scope === iI.scope ? rI.achievements.find((II => II.key === JI)) : void 0;
-       return EI ? {
-         ...EI,
-         gameName: rI.name
-       } : null
+     function nO(OO) {
+       let {
+         groups: DO,
+         rarities: MO,
+         picked: TO,
+         onPick: SO,
+         dragProps: HO
+       } = OO;
+       const {
+         t: IO,
+         selectedLanguage: uO
+       } = (0, aO.E)();
+       return (0, yO.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, yO.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+ ... (33 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L578-L588` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L612-L613) · [Before (L578-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L578-L588)

```diff
-   },
-   45051: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => uI,
-       i: () => wI
-     });
-     var pI = iI(66),
-       rI = iI(2066),
-       mI = iI(1481);
-     const EI = 6e4;
-     let gI = null;
+     var OD = MO(44656),
+       DD = MO(38739);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L590` → after: `L615-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L615-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L615-L671) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L590)

```diff
-     function wI() {
+     function MD(OO) {
+       let {
+         tabs: DO,
+         onPick: MO
+       } = OO;
+       const SO = (0, TO.useRef)(null),
+         HO = DO.map((OO => OO.value)).join(),
+         {
+           before: uO,
+           after: kO
+         } = (0, gO.e)(SO, "x", HO),
+         aO = (OO, DO) => {
+           const MO = SO.current,
+             TO = OO * MO.clientWidth * .75,
+             HO = (0, gO.c)(MO, "x", MO.scrollLeft + TO),
+             IO = OO < 0 ? MO.firstElementChild : MO.lastElementChild;
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L592-L618` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L673-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L673-L686) · [Before (L592-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L592-L618)

```diff
-         userContext: II,
-         isUserContextUpdating: JI
-       } = (0, mI.b)(), [iI, wI] = (0, pI.useState)(null);
-       return (0, pI.useEffect)((() => {
-         if (JI) return;
-         let iI = !0;
-         return wI(null),
-           function(II, JI) {
-             var iI;
-             if ((null === (iI = gI) || void 0 === iI ? void 0 : iI.userContext) === II && JI - gI.requestedAtMs < EI) return gI.response;
-             const pI = rI.e.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
-               mI = {
-                 userContext: II,
-                 response: pI,
-                 requestedAtMs: JI
-               };
- ... (11 more removed lines; see GitHub link above)
+         t: TO
+       } = (0, aO.E)();
+       return (0, yO.jsx)("button", {
+         type: "button",
+         className: IO()("AchievementSetPickerArrow", DO < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": TO(DO < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: OO => {
+           MO(DO, OO.currentTarget)
+         },
+         children: (0, yO.jsx)(XO.b, {
+           name: DO < 0 ? "caret-left" : "caret-right"
+         })
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L620` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L688) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L620)

```diff
-     let MI = null;
+     var SD = MO(44665);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L622-L772` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L690-L692) · [Before (L622-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L622-L772)

```diff
-     function uI(II, JI) {
-       if (MI) return MI(JI);
-       const iI = {
-         achKey: JI
-       };
-       return rI.e.makeSocialApiRequest("/social/get-achievement-friends", II, iI).then((II => II.achFriends))
-     }
-   },
-   45111: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => uI,
-       e: () => xI,
-       i: () => kI
-     });
-     var pI = iI(66),
-       rI = iI(38357),
- ... (135 more removed lines; see GitHub link above)
+     function HD(OO, DO, MO) {
+       const TO = [...OO];
+       return MO < TO.length ? [TO[DO], TO[MO]] = [TO[MO], TO[DO]] : TO.push(...TO.splice(DO, 1)), TO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L791` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L711) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L791)

```diff
-       return pI.length === II.length && pI.every(((JI, iI) => JI === II[iI])) || pI.length > rI.e ? null : pI
+       return TO.length === OO.length && TO.every(((DO, MO) => DO === OO[MO])) || TO.length > kO.d ? null : TO
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L829` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L749) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L829)

```diff
-     var ZI = iI(12527);
+     var CD = MO(12777);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L835` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L755) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L835)

```diff
-       return "off" === (rI = null === (iI = document.elementFromPoint(II, JI)) || void 0 === iI || null === (pI = iI.closest(`[${PI}]`)) || void 0 === pI ? void 0 : pI.getAttribute(PI)) || "row" === rI ? rI : null !== rI && void 0 !== rI && /^\d+$/.test(rI) ? Number(rI) : null
+       return "off" === (SO = null === (MO = document.elementFromPoint(OO, DO)) || void 0 === MO || null === (TO = MO.closest(`[${zD}]`)) || void 0 === TO ? void 0 : TO.getAttribute(zD)) || "row" === SO ? SO : null !== SO && void 0 !== SO && /^\d+$/.test(SO) ? Number(SO) : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L915` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L835) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L915)

```diff
-               return ZI.e.play("badgePickedUp"), KI = function(II) {
+               return CD.f.play("badgePickedUp"), LO = function(OO) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L917` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L837) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L917)

```diff
-                 const pI = null !== (JI = II.querySelector(".AchievementIcon")) && void 0 !== JI ? JI : II,
+                 const TO = null !== (DO = OO.querySelector(".AchievementIcon")) && void 0 !== DO ? DO : OO,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L919` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L839) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L919)

```diff
-                 rI.className = "AchievementShowcaseTouchDragBadge", rI.style.fontSize = getComputedStyle(II).fontSize, rI.append(pI.cloneNode(!0)), (null !== (iI = II.closest(".AchievementCabinetView")) && void 0 !== iI ? iI : document.body).append(rI);
+                 SO.className = "AchievementShowcaseTouchDragBadge", SO.style.fontSize = getComputedStyle(OO).fontSize, SO.append(TO.cloneNode(!0)), (null !== (MO = OO.closest(".AchievementCabinetView")) && void 0 !== MO ? MO : document.body).append(SO);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L924` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L844) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L924)

```diff
-                     rI.style.transform = `translate(${II-mI.left-mI.width/2}px, ${JI-mI.top-mI.height/2}px)`
+                     SO.style.transform = `translate(${OO-HO.left-HO.width/2}px, ${DO-HO.top-HO.height/2}px)`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L1152` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/358.js#L1072) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/358.js#L1152)

```diff
-           wI(null !== iI && null !== gI(II, JI, iI) ? iI : null)
+           uO(null !== MO && null !== ID(OO, DO, MO) ? MO : null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L8)

```diff
-   45132: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => gI,
-       g: () => EI,
-       i: () => mI
+   44698: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdInformation: () => zO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L10-L11` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L16) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/359.js#L10-L11)

```diff
-     const pI = 5e3;
-     let rI = null;
+     var TO = MO(1489),
+       SO = MO(63),
+       HO = MO(96),
+       IO = MO(1940),
+       uO = MO(761),
+       kO = MO(1844),
+       aO = MO(1386);
+     const QO = (0, SO.lazy)((() => Promise.all([MO.e(189), MO.e(725)]).then((() => MO(9969))))),
+       LO = (0, SO.lazy)((() => MO.e(192).then((() => MO(9991)))));
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L13-L17` → after: `L18-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/359.js#L18-L80) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/359.js#L13-L17)

```diff
-     function mI(II) {
-       rI = {
-         key: II,
-         atMs: performance.now()
-       }
+     function gO() {
+       return (0, aO.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, aO.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, aO.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, aO.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, aO.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, aO.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L114-L123` → after: `L86-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L86-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/359.js#L86-L141) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/359.js#L114-L123)

```diff
-       } = (0, gI.D)();
-       return (0, HI.jsx)("div", {
-         className: "AchievementsMenu",
-         children: (0, HI.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, HI.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: JI && (0, HI.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: iI("achievements:loadFailed")
+       } = (0, TO.E)(), [DO, MO] = (0, SO.useState)("partnersAndCredits"), zO = {
+         partnersAndCredits: {
+           title: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits"),
+           content: (0, aO.jsxs)(aO.Fragment, {
+             children: [(0, aO.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: HO.featureFlags.usePartnerLinks ? OO("homePage:partnersAndCredits") : OO("homePage:credits")
+             }), HO.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: OO("homePage:bloxdIngameRules"),
+           content: (0, aO.jsxs)(aO.Fragment, {
+             children: [(0, aO.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: OO("homePage:bloxdIngameRules")
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L190` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/359.js#L144-L150) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/359.js#L190)

```diff
-         })
+         }), (0, aO.jsx)("div", {
+           className: "BloxdInformationContentWrapper",
+           children: zO[DO].content
+         }), (0, aO.jsxs)("div", {
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", uO.siteUsed, " | SubSiteUsed: ", uO.subsiteUsed]
+         })]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   45134: (II, JI, iI) => {
+   44707: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/360.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/360.js#L6)

```diff
-       BloxdInformation: () => eI
+       blankPhotoCode: () => kO,
+       reportBlankPhoto: () => aO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L16` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/360.js#L9-L13) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L16)

```diff
-     var pI = iI(1566),
-       rI = iI(66),
-       mI = iI(114),
-       EI = iI(2008),
-       gI = iI(870),
-       wI = iI(1908),
-       MI = iI(1453);
-     const uI = (0, rI.lazy)((() => Promise.all([iI.e(179), iI.e(728)]).then((() => iI(9778))))),
-       xI = (0, rI.lazy)((() => iI.e(182).then((() => iI(9797)))));
+     var TO = MO(2386),
+       SO = MO(1624),
+       HO = MO(96),
+       IO = MO(915),
+       uO = MO(6862);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L18-L80` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/360.js#L15-L16) · [Before (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/360.js#L18-L80)

```diff
-     function kI() {
-       return (0, MI.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, MI.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, MI.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, MI.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, MI.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, MI.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, TO, SO) {
+       return `${OO}-${DO}-${null===MO?"noloss":MO>=TO?"loss_photo":`loss_${(0,uO.f)(TO-MO)}`}-${SO}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L83-L151` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/360.js#L19-L24) · [Before (L83-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/360.js#L83-L151)

```diff
-     function eI() {
-       const {
-         t: II
-       } = (0, pI.D)(), [JI, iI] = (0, rI.useState)("partnersAndCredits"), eI = {
-         partnersAndCredits: {
-           title: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits"),
-           content: (0, MI.jsxs)(MI.Fragment, {
-             children: [(0, MI.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits")
-             }), mI.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: II("homePage:bloxdIngameRules"),
-           content: (0, MI.jsxs)(MI.Fragment, {
- ... (53 more removed lines; see GitHub link above)
+     function aO(OO, DO, MO, uO) {
+       var aO, QO;
+       const LO = (0, HO.getOperatingSystem)(),
+         gO = "ios" === LO ? `ios_${(0,IO.b)()}` : LO,
+         zO = kO(null !== (aO = null === (QO = (0, SO.fb)().gameRender()) || void 0 === QO ? void 0 : QO.renderer) && void 0 !== aO ? aO : "unknown", gO, uO, MO, DO);
+       (0, TO.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${OO} times on ${(0,HO.getBrowserName)()}, then ${DO}`), zO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L7)

```diff
-   45140: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       blankPhotoCode: () => wI,
-       reportBlankPhoto: () => MI
+   44901: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => aO,
+       d: () => kO,
+       h: () => uO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L9-L13` → after: `L10-L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L10-L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/361.js#L10-L3964) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/361.js#L9-L13)

```diff
-     var pI = iI(2462),
-       rI = iI(1689),
-       mI = iI(114),
-       EI = iI(998),
-       gI = iI(6920);
+     var TO = MO(115);
+     const SO = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let HO = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       IO = SO;
+     new Map, new Map, new Map;
+ 
+     function uO(OO) {
+       var DO;
+       return null !== (DO = (0, TO.e)(HO, OO)) && void 0 !== DO ? DO : null
+     }
+ 
+     function kO(OO) {
+       var DO;
+       return null !== (DO = (0, TO.e)(IO, OO)) && void 0 !== DO ? DO : null
+     }
+ 
+ ... (3939 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L16` → after: `L3967-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L3967-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/361.js#L3967-L3971) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/361.js#L16)

```diff
-       return `${II}-${JI}-${null===iI?"noloss":iI>=pI?"loss_photo":`loss_${(0,gI.m)(pI-iI)}`}-${rI}`
+       var kO;
+       let QO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : OO(DO[0], DO[1], DO[2]);
+       if (!(aO[QO - IO] & 1 << MO)) return null;
+       const [LO, gO, zO] = SO.y[uO][MO], EO = [DO[0] + LO, DO[1] + gO, DO[2] + zO], PO = OO(EO[0], EO[1], EO[2]), xO = null === (kO = TO.j[PO]) || void 0 === kO ? void 0 : kO.meta;
+       return (null === xO || void 0 === xO ? void 0 : xO.rootId) === HO && xO.rot === uO && aO[PO - IO] & 1 << (1 ^ MO) ? EO : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L20-L24` → after: `L3975-L5031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L3975-L5031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/361.js#L3975-L5031) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/361.js#L20-L24)

```diff
-       var MI, uI;
-       const xI = (0, mI.getOperatingSystem)(),
-         kI = "ios" === xI ? `ios_${(0,EI.e)()}` : xI,
-         eI = wI(null !== (MI = null === (uI = (0, rI.$)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== MI ? MI : "unknown", kI, gI, iI, JI);
-       (0, pI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,mI.getBrowserName)()}, then ${JI}`), eI)
+       const IO = OO(DO, MO, HO);
+       if (!kO(IO)) return null;
+       const {
+         rootId: uO,
+         rot: aO
+       } = TO.j[IO].meta, LO = (DO, MO) => {
+         let TO = DO,
+           SO = 1;
+         for (let HO = wO(OO, TO, MO, uO, aO); HO && SO < QO; HO = wO(OO, TO, MO, uO, aO)) TO = HO, SO++;
+         return {
+           end: TO,
+           cells: SO
+         }
+       }, xO = LO(LO([DO, MO, HO], gO).end, EO).end, XO = LO(xO, zO).cells, [pO, , CO] = SO.y[aO][zO];
+       let ZO = 1;
+       OO: for (; ZO < QO; ZO++)
+ ... (1041 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L4)

```diff
-   45207: (II, JI, iI) => {
+   45565: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L6)

```diff
-       b: () => WI
+       e: () => LO,
+       i: () => TO,
+       l: () => aO,
+       m: () => SO,
+       n: () => IO,
+       q: () => uO,
+       t: () => kO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L28` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L14-L21) · [Before (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L28)

```diff
-     var pI = iI(66),
-       rI = iI(7172),
-       mI = iI(1566),
-       EI = iI(2734),
-       gI = iI(2243),
-       wI = iI(2048),
-       MI = iI(5605),
-       uI = iI(2008),
-       xI = iI(2021),
-       kI = iI(2640),
-       eI = iI(42526),
-       PI = iI(42542),
-       DI = iI(42538),
-       LI = iI(42530),
-       XI = iI(3112),
-       HI = iI(42649),
- ... (5 more removed lines; see GitHub link above)
+     const TO = 1.001,
+       SO = .501,
+       HO = .025,
+       IO = .75,
+       uO = .375,
+       kO = 1 - (1 - IO) / (1 - uO);
+     const aO = .08,
+       QO = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L30-L32` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L23-L37) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L30-L32)

```diff
-     function cI(II) {
-       const JI = new Set;
-       for (const iI of II) JI.add(iI.toLowerCase());
+     function LO() {
+       const OO = SO,
+         DO = HO,
+         MO = OO - DO / 2,
+         TO = (2 * OO - 2 * DO) / (2 * QO - 1),
+         IO = [];
+       for (const SO of [-MO, MO])
+         for (const HO of [-MO, MO])
+           for (let MO = 0; MO < QO; MO++) {
+             const uO = -OO + DO + TO * (2 * MO + .5);
+             IO.push([TO, DO, DO, uO, SO, HO]), IO.push([DO, TO, DO, SO, uO, HO]), IO.push([DO, DO, TO, SO, HO, uO])
+           }
+       for (const SO of [-MO, MO])
+         for (const OO of [-MO, MO])
+           for (const TO of [-MO, MO]) IO.push([DO, DO, DO, SO, OO, TO]);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L35-L38` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L40-L60) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L35-L38)

```diff
-     var nI = iI(45190),
-       CI = iI(45199),
-       FI = iI(5701),
-       NI = iI(1453);
+   },
+   45603: (OO, DO, MO) => {
+     MO.d(DO, {
+       D: () => UO,
+       E: () => ZO,
+       F: () => CO,
+       J: () => gO,
+       K: () => PO,
+       O: () => XO,
+       Q: () => SO,
+       c: () => QO,
+       e: () => kO,
+       h: () => wO,
+       l: () => aO,
+       o: () => uO,
+       q: () => IO,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L41-L151` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L63) · [Before (L41-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L41-L151)

```diff
-       var JI, iI;
-       let {
-         state: rI,
-         lobbyName: wI,
-         listed: uI,
-         isListed: xI,
-         oq: kI,
-         mC: eI,
-         statusOf: PI
-       } = II;
-       const {
-         t: DI,
-         selectedLanguage: XI
-       } = (0, mI.D)(), HI = (0, gI.l)(), AI = (0, EI.n)("players"), VI = null === AI.localId ? null : null !== (JI = null === (iI = AI.byId[AI.localId]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : null, bI = (0, pI.useMemo)((() => (0, LI.h)(HI.friends, wI, rI.her … [truncated]
-         let {
-           refused: JI,
- ... (95 more removed lines; see GitHub link above)
+       return Math.floor(OO).toLocaleString("en-US")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L155-L215` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/362.js#L74-L75) · [Before (L155-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/362.js#L155-L215)

```diff
-       let {
-         manage: JI,
-         listing: iI
-       } = II;
-       const {
-         t: pI
-       } = (0, mI.D)(), rI = (II, iI) => ((0, wI.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: II
-       }), JI.send({
-         type: "setListing",
-         field: II,
-         value: iI
-       }, `listing:${II}`)), EI = II => {
-         const iI = JI.statusOf(`listing:${II}`);
-         return iI && !iI.ok && (0, NI.jsx)("div", {
- ... (45 more removed lines; see GitHub link above)
+       const DO = OO.split("|")[0];
+       return (0, TO.l)(DO) ? DO === TO.d ? "cryo" : "water" : null
```
