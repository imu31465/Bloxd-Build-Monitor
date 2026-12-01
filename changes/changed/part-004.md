# Changed — Bundle Modifications Report (Part 004 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `4 / 77` (**258** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (420 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 204. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6558-L6561` → after: `L20619-L20633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20619-L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20619-L20633) · [Before (L6558-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6558-L6561)

```diff
-     function XP(CC, DC) {
-       var lC;
-       const oC = null !== (lC = iP(DC)) && void 0 !== lC ? lC : 0;
-       (429 === DC.status || rP(oC) && 0 === yP(DC, "ratelimit-remaining")) && QP.markFull(CC, Date.now(), oC)
+     function tF(FF) {
+       let {
+         column: jF
+       } = FF;
+       const pF = jF.icon;
+       return void 0 === pF ? null : "item" in pF ? (0, WF.jsx)("span", {
+         className: "PostMatchStatIcon PostMatchItemIcon",
+         children: (0, WF.jsx)(oF.c, {
+           itemName: pF.item,
+           amount: 0
+         })
+       }) : (0, WF.jsx)(HF.e, {
+         className: "PostMatchStatIcon",
+         name: pF.icon
+       })
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6564-L6567` → after: `L20636-L20650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20636-L20650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20636-L20650) · [Before (L6564-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6564-L6567)

```diff
-     function RP(CC) {
-       const DC = Date.now(),
-         lC = QP.freeAt(CC, DC) - DC;
-       return lC <= 0 ? null : rP(lC) ? "unavailable" : "busy"
+     function KF(FF) {
+       let {
+         column: jF
+       } = FF;
+       return (0, WF.jsxs)("span", {
+         className: "PostMatchStatLabel",
+         children: [(0, WF.jsx)(tF, {
+           column: jF
+         }), (0, WF.jsx)("span", {
+           className: "PostMatchStatName",
+           children: (0, WF.jsx)(vF.d, {
+             text: jF.label
+           })
+         })]
+       })
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6570-L6586` → after: `L20672-L20680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20672-L20680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20672-L20680) · [Before (L6570-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6570-L6586)

```diff
-     function EP(CC, DC) {
-       return `${function(CC){var DC;if("string"===typeof CC)return CC;if(429!==CC.status)return`http-${CC.status}`;if(rP(null!==(DC=iP(CC))&&void 0!==DC?DC:0))return"yearly-limit";const lC=yP(CC,"retry-after");return null===lC?"busy":`busy-ra${lC}`}(DC)}__${CC.replace(/[^A-Za-z0- … [truncated]
-     }
-     const xP = new class {
-         constructor(CC) {
-           this.loadReporter = CC, this.reportedCodes = new Set
-         }
-         Pc(CC, DC) {
-           const lC = EP(CC, DC);
-           "undefined" === typeof window || this.reportedCodes.has(lC) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(lC), this.loadReporter().then((DC => {
-             let {
-               reportCappedWasmFailure: oC
-             } = DC;
-             oC("ai_helper_failed", `World Code AI: ${CC} failed`, lC)
-           })).catch((CC => {
-             console.error("World Code AI: couldn't report a failure", CC)
- ... (1 more removed lines; see GitHub link above)
+     function ZF(FF) {
+       const jF = ++iF;
+       return (0, WF.c)("post_match_screen_v1", {
+         maxAgeMs: FF
+       }).catch((FF => (console.warn("Couldn't read the post-match screen's live flag", FF), null))).then((FF => {
+         if (null !== FF && jF > lF) {
+           lF = jF;
+           const pF = qF !== FF;
+           qF = FF, pF && vF.d.Hq(CF, !FF, !0)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6588-L6627` → after: `L20682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20682) · [Before (L6588-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6588-L6627)

```diff
-       }((() => lC.e(221).then((() => lC(35644))))),
-       nP = /\n{3,}/,
-       wP = /<tool_call\b|<function=/;
- 
-     function uP(CC) {
-       const DC = CC.trimStart(),
-         lC = nP.exec(DC),
-         oC = wP.exec(DC);
-       if (null === lC || null !== oC && oC.index < lC.index) return null;
-       const aC = DC.slice(lC.index + lC[0].length);
-       return "" === aC.trim() ? null : aC
-     }
-     const jP = [{
-       name: "Qwen3.8-27B",
-       temperature: .6,
-       nativeTools: !0,
- ... (24 more removed lines; see GitHub link above)
+       }))
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6630-L6632` → after: `L20685-L20686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20685-L20686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20685-L20686) · [Before (L6630-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6630-L6632)

```diff
-     function sP(CC) {
-       var DC, lC;
-       return null !== (DC = null === (lC = BP(CC)) || void 0 === lC ? void 0 : lC.callFormat) && void 0 !== DC ? DC : "simple"
+     function yF() {
+       HF && ZF(null === JF ? sF : 0)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6635-L6640` → after: `L20690-L20696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20690-L20696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20690-L20696) · [Before (L6635-L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6635-L6640)

```diff
-     function ZP(CC) {
-       var DC;
-       return {
-         format: null !== (DC = CC.callFormat) && void 0 !== DC ? DC : "simple",
-         nativeTools: !0 === CC.nativeTools
-       }
+     function RF(FF) {
+       var jF;
+       return (null === (jF = JF) || void 0 === jF ? void 0 : jF.matchKey) !== FF && (JF = {
+         matchKey: FF,
+         off: qF,
+         noted: !1
+       }), JF
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6643-L6644` → after: `L20699-L20703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20699-L20703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20699-L20703) · [Before (L6643-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6643-L6644)

```diff
-     function UP(CC, DC) {
-       return "function" === typeof CC ? CC(DC) : CC
+     function DF(FF) {
+       if (gF) return !0;
+       if (!HF || "results" !== oF.d.post_match_screen_v1) return !1;
+       const jF = null === FF ? qF : RF(FF).off;
+       return void 0 === jF ? void 0 : !jF
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6646-L6653` → after: `L20705-L20710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20705-L20710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20705-L20710) · [Before (L6646-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6646-L6653)

```diff
-     const TP = "TOO_COMPLEX",
-       dP = `\n\nYou are the quick helper: answer only small requests yourself, and pass everything else to a bigger model by replying with exactly ${TP} and nothing else.\nAnswer yourself only when the whole change is a few lines doing one or two simple things, such as giving an  … [truncated]
-       MP = 24e4,
-       IP = ["tooLarge", "busy", "timeout", "turnedAway", "failed", "unavailable"];
-     class eP extends Error {
-       constructor(CC) {
-         super(`World Code AI ${CC}`), this.reason = CC
-       }
+ 
+     function hF() {
+       var FF, jF;
+       const pF = null !== (FF = null === (jF = (0, zF.h)("postMatchReport")) || void 0 === jF ? void 0 : jF.matchKey) && void 0 !== FF ? FF : null,
+         HF = (0, KF.e)();
+       return (0, tF.h)(CF, HF), DF(pF)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6656-L6662` → after: `L20713-L20714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20713-L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20713-L20714) · [Before (L6656-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6656-L6662)

```diff
-     function qP(CC, DC) {
-       var lC, oC, aC, PC, AC;
-       const KC = CC[null !== (lC = DC.index) && void 0 !== lC ? lC : 0] ??= {
-         name: "",
-         args: ""
-       };
-       KC.name += null !== (oC = null === (aC = DC.function) || void 0 === aC ? void 0 : aC.name) && void 0 !== oC ? oC : "", KC.args += null !== (PC = null === (AC = DC.function) || void 0 === AC ? void 0 : AC.arguments) && void 0 !== PC ? PC : ""
+     function bF(FF) {
+       FF.off || (0, oF.s)("post_match_screen_v1")
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6665-L6666` → after: `L20717-L20725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20717-L20725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20717-L20725) · [Before (L6665-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6665-L6666)

```diff
-     function tP(CC) {
-       return "mcp" === CC ? "simple" : CC
+     function OF(FF) {
+       if (!HF) return;
+       const jF = RF(FF);
+       jF.noted || (jF.noted = !0, void 0 === jF.off ? ZF(sF).then((() => {
+         var pF;
+         JF === jF && (jF.off = null !== (pF = qF) && void 0 !== pF && pF, bF(jF), vF.d.Hq(CF, !0 === DF(FF), !0))
+       })).catch((FF => {
+         console.warn("Couldn't apply the post-match screen's live flag", FF)
+       })) : bF(jF))
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6669-L6671` → after: `L20741-L20742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20741-L20742) · [Before (L6669-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6669-L6671)

```diff
-     function FP(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return JP(CC, DC, lC, tP(oC), aC).answer
+     function WF(FF) {
+       return Math.min(FF.winners.length, vF)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6674-L6717` → after: `L20745-L20758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20745-L20758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20745-L20758) · [Before (L6674-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6674-L6717)

```diff
-     function JP(CC, DC, lC, oC, aC) {
-       const PC = lC.flatMap((CC => {
-         const DC = hl(CC.name, CC.args);
-         return null === DC ? [] : [va(ol(oC), DC.name, DC.args)]
-       }));
-       let AC = !1;
-       return 0 !== PC.length || 0 !== Ql(CC, oC).length || CC.includes("```") || (PC.push(...aC ? [] : function(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         const oC = new Map;
-         for (const KC of kl(CC, DC)) {
-           const CC = Object.values(KC.args).some((CC => void 0 !== CC && lC.includes(CC.trim())));
-           var aC, PC, AC;
-           "export_game" === KC.name || "switch_to_world_code" === KC.name || uD(KC.name) || CC || oC.set(`${KC.name} ${null!==(aC=KC.args.path)&&void 0!==aC?aC:""} ${null!==(PC=KC.args.search)&&void 0!==PC?PC:""} ${null!==(AC=KC.args.name)&&void 0!==AC?AC:""}`, KC.source)
-         }
-         return [...new Set(oC.values())]
-       }(DC, oC, xa)), AC = PC.length > 0), {
- ... (28 more removed lines; see GitHub link above)
+     function tF(FF, jF) {
+       var pF;
+       const oF = new Set(FF.winnerIndices),
+         vF = new Set(FF.svpIndices),
+         WF = FF.players.map(((pF, WF) => {
+           var tF;
+           return {
+             ...pF,
+             index: WF,
+             isLocal: null !== jF && pF.id === jF,
+             won: oF.has(WF),
+             isMvp: FF.mvpIndex === WF,
+             isSvp: vF.has(WF),
+             colour: FF.teams && null !== pF.team && null !== (tF = (0, HF.vb)(pF.team)) && void 0 !== tF ? tF : null
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6719-L6720` → after: `L20760-L20790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20760-L20790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20760-L20790) · [Before (L6719-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6719-L6720)

```diff
-           DC(oC)
-         }
+         })),
+         tF = null !== (pF = WF.find((FF => FF.isLocal))) && void 0 !== pF ? pF : null,
+         zF = FF.teams ? function(FF) {
+           const jF = new Map;
+           for (const HF of FF) {
+             var pF;
+             const FF = null !== (pF = HF.team) && void 0 !== pF ? pF : "";
+             let oF = jF.get(FF);
+             void 0 === oF && (oF = {
+               team: FF,
+               colour: HF.colour,
+               won: !1,
+               rows: []
+             }, jF.set(FF, oF)), oF.won ||= HF.won, oF.rows.push(HF)
+           }
+           return [...jF.values()]
+ ... (15 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6724-L6732` → after: `L20794-L20804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20794-L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20794-L20804) · [Before (L6724-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6724-L6732)

```diff
-     function VP(CC) {
-       return CC.map((CC => ({
-         type: "function",
-         function: {
-           name: CC.name,
-           description: CC.description,
-           parameters: CC.inputSchema
-         }
-       })))
+     function KF(FF, jF) {
+       switch (FF.outcome) {
+         case "coop":
+           return "coop";
+         case "draw":
+           return "draw";
+         case "noWinner":
+           return "over";
+         case "teamWin":
+           return null === jF ? "over" : jF.won ? "victory" : "defeat"
+       }
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6735-L6736` → after: `L20807-L20808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20807-L20808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20807-L20808) · [Before (L6735-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6735-L6736)

```diff
-     function HP(CC) {
-       return "object" === typeof CC
+     function zF(FF) {
+       return FF.players.some((FF => null !== FF.place))
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6738-L6805` → after: `L20810-L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20810-L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20810-L20813) · [Before (L6738-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6738-L6805)

```diff
-     async function WP(CC, DC, lC, oC) {
-       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [];
-       const PC = RP(CC.name);
-       if (null !== PC) return PC;
-       QP.record(CC.name);
-       const AC = await fetch(Ha, {
-         method: "POST",
-         headers: {
-           "Content-Type": "application/json"
-         },
-         body: JSON.stringify({
-           model: CC.name,
-           messages: DC,
-           max_tokens: 16e3,
-           temperature: CC.temperature,
-           reasoning_effort: CC.reasoningEffort,
- ... (52 more removed lines; see GitHub link above)
+ 
+     function CF(FF) {
+       var jF;
+       return null !== (jF = FF.place) && void 0 !== jF ? jF : FF.index + 1
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6808-L6822` → after: `L20816-L20819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20816-L20819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20816-L20819) · [Before (L6808-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6808-L6822)

```diff
-     function mP(CC, DC, lC, oC, aC) {
-       var PC;
-       let AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         KC = DC;
-       var LC;
-       CC.nativeTools && AC && (KC = null !== (LC = uP(KC)) && void 0 !== LC ? LC : KC);
-       KC = KC.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-       const vC = JP(KC, lC, oC, null !== (PC = CC.callFormat) && void 0 !== PC ? PC : "simple", aC);
-       return "" === vC.answer ? null : {
-         model: CC.name,
-         answer: vC.answer,
-         reasoning: lC,
-         isCutShort: aC,
-         hasCallsFromReasoning: vC.hasCallsFromReasoning
-       }
+     function qF(FF, jF) {
+       var pF, HF;
+       const vF = null === (pF = jF[FF.id]) || void 0 === pF ? void 0 : pF.cosmetics;
+       return vF ? Object.entries((0, oF.m)(vF)) : null !== (HF = FF.cosmetics) && void 0 !== HF ? HF : []
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6825-L6826` → after: `L20822-L20825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20822-L20825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20822-L20825) · [Before (L6825-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6825-L6826)

```diff
-     function fP(CC) {
-       return CC.replace(/<think>[\s\S]*?(<\/think>|$)/g, "")
+     function gF(FF, jF) {
+       var pF;
+       const HF = null === (pF = jF[FF.id]) || void 0 === pF ? void 0 : pF.cosmetics;
+       return HF || (void 0 !== FF.cosmetics ? Object.fromEntries(FF.cosmetics) : void 0)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6829-L6830` → after: `L20828-L20835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20828-L20835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20828-L20835) · [Before (L6829-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6829-L6830)

```diff
-     function GP(CC) {
-       return HP(CC) && !CC.isCutShort
+     function iF(FF, jF) {
+       return FF.advanced.map((FF => ({
+         ...FF,
+         columns: FF.columns.filter((FF => jF.some((jF => {
+           var pF;
+           return 0 !== (null !== (pF = jF.stats[FF.key]) && void 0 !== pF ? pF : 0)
+         }))))
+       }))).filter((FF => FF.columns.length > 0))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6832-L6871` → after: `L20837-L20858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20837-L20858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20837-L20858) · [Before (L6832-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6832-L6871)

```diff
-     async function gP(CC, DC, lC, oC, aC) {
-       const PC = CC.map((() => new AbortController)),
-         AC = () => {
-           for (const CC of PC) CC.abort()
-         };
-       null !== lC && void 0 !== lC && lC.aborted && AC(), null === lC || void 0 === lC || lC.addEventListener("abort", AC, {
-         once: !0
-       });
-       const KC = CC.map((() => {})),
-         LC = CC.map((() => {}));
-       let vC = null;
-       const bC = CC => void 0 !== CC && ("" !== fP(CC.answer).trim() || !0 === CC.isCalling);
-       let cC = () => {};
-       CC.forEach(((CC, lC) => {
-         const AC = (0, XC.e)(MP, PC[lC].signal);
-         WP(CC, UP(DC, CC), AC.signal, (CC => {
- ... (24 more removed lines; see GitHub link above)
+   },
+   6043: (FF, jF, pF) => {
+     pF.d(jF, {
+       h: () => RF,
+       d: () => JF
+     });
+     var HF = pF(51),
+       oF = pF(1659),
+       vF = pF(6045),
+       WF = pF(2200),
+       tF = pF(6053),
+       KF = pF(1429);
+     const zF = (0, HF.memo)((function(FF) {
+       let {
+         initialParameters: jF
+       } = FF;
+ ... (6 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6873-L6877` → after: `L20860-L20874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20860-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20860-L20874) · [Before (L6873-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6873-L6877)

```diff
-           const CC = KC.findIndex(((CC, DC) => void 0 === CC && bC(LC[DC])));
-           if (-1 !== CC) {
-             vC = CC;
-             const DC = LC[CC];
-             DC && (null === oC || void 0 === oC || oC(DC))
+           scale: gF,
+           rotation: iF
+         } = null !== jF && void 0 !== jF ? jF : {},
+         lF = (0, tF.d)();
+       return (0, HF.useEffect)((() => {
+         const FF = lF.onFrame((() => {
+           const FF = lF.getState();
+           if (!FF.isActive || !pF.current || !oF.current) return;
+           const jF = FF.state;
+           if (pF.current.value = jF.progress, jF.clickCount > vF.current) {
+             vF.current = jF.clickCount;
+             const FF = oF.current;
+             FF.classList.add("pulse"), zF.current = setTimeout((() => {
+               FF.classList.remove("pulse")
+             }), 100)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6880-L6889` → after: `L20880-L20888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20880-L20888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20880-L20888) · [Before (L6880-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6880-L6889)

```diff
-       };
-       try {
-         for (;;) {
-           if (null !== lC && void 0 !== lC && lC.aborted) throw new DOMException("The World Code AI request was stopped", "AbortError");
-           const CC = hC();
-           if (CC) {
-             const DC = KC.filter((CC => "string" === typeof CC));
-             return {
-               reply: CC.reply,
-               failures: DC
+       }), [lF]), (0, KF.jsx)(KF.Fragment, {
+         children: (0, KF.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== gF && {
+               "--scale": gF
+             },
+             ...null !== iF && {
+               "--rotation": `${iF}deg`
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6892-L6936` → after: `L20946-L21023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR20946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L20946-L21023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L20946-L21023) · [Before (L6892-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6892-L6936)

```diff
-           await new Promise((CC => {
-             cC = CC
-           }))
-         }
-       } finally {
-         null === lC || void 0 === lC || lC.removeEventListener("abort", AC), AC()
-       }
-     }
- 
-     function zP() {
-       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       const DC = QP.firstFreeAt(jP.map((CC => CC.name)), CC);
-       return rP(DC - CC) ? CC : DC
-     }
-     async function YP(CC) {
-       var DC;
- ... (29 more removed lines; see GitHub link above)
+         }), [yF, iF]), (0, KF.jsxs)("div", {
+           className: "QTETimedClick",
+           ref: pF,
+           style: {
+             ...null !== lF && {
+               "--scale": lF
+             },
+             ...null !== sF && {
+               "--rotation": `${sF}deg`
+             }
+           },
+           children: [(0, KF.jsxs)("div", {
+             className: "QTETimedClickCircleContainer",
+             children: [(0, KF.jsxs)("svg", {
+               className: "QTETimedClickCircularProgress",
+               viewBox: "0 0 200 200",
+ ... (62 more added lines; see GitHub link above)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6938-L6940` → after: `L21025-L21026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21025-L21026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21025-L21026) · [Before (L6938-L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6938-L6940)

```diff
-           return {
-             ...aC && !1 !== lC.canNudge ? await CA(aC, UP(CC, aC), DC.reply, lC.signal, lC.onProgress, lC.tools) : DC.reply,
-             ms: Date.now() - oC
+           return () => {
+             FF()
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6942-L6943` → after: `L21028-L21250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21028-L21250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21028-L21250) · [Before (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6942-L6943)

```diff
-         }
-         AC.push(...DC.failures)
+         }), [gF]), (0, KF.jsxs)("div", {
+           className: "QTEGravityBar",
+           children: [(0, KF.jsx)("div", {
+             className: "QTEGravityBarDescription",
+             children: (0, KF.jsx)(WF.d, {
+               text: CF
+             })
+           }), (0, KF.jsx)("progress", {
+             max: 100,
+             className: "QTEGravityBarProgress",
+             ref: vF
+           }), (0, KF.jsxs)("div", {
+             className: "QTEGravityBarTrack",
+             children: [(0, KF.jsx)("div", {
+               className: "QTEGravityBarCatchZone",
+               ref: pF
+ ... (207 more added lines; see GitHub link above)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6948` → after: `L21253-L21300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21253-L21300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21253-L21300) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6948)

```diff
-     const NP = "You said what you'd change but made no call, so nothing changed. Make the call now, with the code in full.";
+     const RF = (0, HF.memo)((function() {
+       const [FF, jF] = (0, HF.useState)({
+         type: null,
+         parameters: null,
+         state: null,
+         isActive: !1
+       });
+       return (0, oF.h)("qteStateUpdated", (FF => {
+         jF(FF)
+       })), (0, vF.d)(FF.isActive && null !== FF.type), FF.isActive && FF.type ? (0, KF.jsx)("div", {
+         className: "QTE",
+         "data-camera-keeper": "",
+         children: (0, KF.jsx)(JF, {
+           qte: FF
+         })
+       }) : null
+ ... (32 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6950-L6952` → after: `L21302-L21336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21302-L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21302-L21336) · [Before (L6950-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6950-L6952)

```diff
-     function pP(CC) {
-       const DC = CC.trim();
-       return DC.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(DC) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(DC) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+     function CF(FF) {
+       let {
+         loading: jF,
+         schematics: pF,
+         onSchematicPicked: HF,
+         selectedSchematicIdList: oF = [],
+         disableAutoExport: KF
+       } = FF;
+       const {
+         t: CF
+       } = (0, vF.C)();
+       return (0, zF.jsxs)("div", {
+         className: "SchematicList",
+         children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
+           className: "NoSchematicsText",
+           children: CF("worldBuilder:noSavedSchematic")
+ ... (19 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6954-L6976` → after: `L21338-L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21338-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21338-L21378) · [Before (L6954-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6954-L6976)

```diff
-     async function CA(CC, DC, lC, oC, aC, PC) {
-       var AC;
-       let KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : MP;
-       if (! function(CC, DC) {
-           return !CC.isCutShort && pP(CC.answer) && !CC.answer.includes("?") && 0 === Ql(CC.answer, DC).length
-         }(lC, null !== (AC = CC.callFormat) && void 0 !== AC ? AC : "simple")) return lC;
-       const LC = [...DC, {
-           role: "assistant",
-           content: lC.answer
-         }, {
-           role: "user",
-           content: NP
-         }],
-         vC = (0, XC.e)(KC, oC);
-       try {
-         const DC = await WP(CC, LC, vC.signal, aC, PC);
- ... (7 more removed lines; see GitHub link above)
+ 
+     function qF(FF) {
+       let {
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: oF
+       } = FF;
+       const {
+         t: WF
+       } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
+       return (0, zF.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
+           children: [(0, zF.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: WF("worldBuilder:schematicList")
+ ... (25 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6980-L6981` → after: `L21382-L21534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21382-L21534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21382-L21534) · [Before (L6980-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6980-L6981)

```diff
-       const DC = fP(CC);
-       return /too_complex/i.test(DC) || /^\W*too[\s_-]*complex\W*$/i.test(DC.trim())
+       let {
+         ownedSchematics: jF,
+         currentWorldSchematicId: pF,
+         onClose: HF
+       } = FF;
+       oF.NotificationProvider.showCustomPopup({
+         body: FF => (0, zF.jsx)(qF, {
+           ownedSchematics: jF,
+           currentWorldSchematicId: pF,
+           onClose: FF
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: HF,
+         unlockPointerKey: "schematicListPopup"
+       })
+     }
+ ... (137 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6985-L6986` → after: `L21591-L21605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21591-L21605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21591-L21605) · [Before (L6985-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6985-L6986)

```diff
-       const DC = fP(CC).trim();
-       return DC.length > 19 && !/^\W*too[\s_-]*complex/i.test(DC)
+       const jF = "combat" === FF.kind || "explosion" === FF.kind,
+         pF = null !== yF && null !== FF.writtenAngle && function(FF, jF, pF, HF) {
+           const oF = jF.width / 3.8,
+             vF = (HF ? .7 : .35) * oF + 1,
+             WF = (HF ? .175 : .1) * oF + 1,
+             tF = jF.width / 2 - WF,
+             KF = Math.sin(FF),
+             zF = Math.cos(FF),
+             CF = jF.left + jF.width / 2 + KF * tF,
+             qF = jF.top + jF.height / 2 - zF * tF,
+             gF = Math.abs(zF) * vF + Math.abs(KF) * WF,
+             iF = Math.abs(KF) * vF + Math.abs(zF) * WF;
+           return pF.some((FF => CF + gF > FF.left - RF && CF - gF < FF.right + RF && qF + iF > FF.top - RF && qF - iF < FF.bottom + RF))
+         }(FF.writtenAngle, yF, JF, jF);
+       pF !== FF.away && FF.qS && (FF.away = pF, FF.qS.classList.toggle("SoundCueAway", pF))
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L6990-L7056` → after: `L21610-L21611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21610-L21611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21610-L21611) · [Before (L6990-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L6990-L7056)

```diff
-       return CC.map(((CC, DC) => 0 === DC && "system" === CC.role ? {
-         ...CC,
-         content: CC.content + dP
-       } : CC))
-     }
-     async function aA(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       for (const oC of Wa) {
-         const lC = await PA(oC, [{
-           role: "user",
-           content: CC
-         }], DC);
-         if (null !== lC && "busy" !== lC) return ga(lC)
-       }
-       return lC ? "unchecked" : "ok"
-     }
- ... (51 more removed lines; see GitHub link above)
+       var jF;
+       clearTimeout(FF.timeout), null === (jF = FF.fade) || void 0 === jF || jF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.qS && (FF.qS.className = "SoundCue SoundCueIdle", FF.qS.style.rotate = "")
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7062-L7064` → after: `L21614-L21637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21614-L21637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21614-L21637) · [Before (L7062-L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7062-L7064)

```diff
-     function bA() {
-       const CC = KA.i.getItem(vA);
-       return null !== CC && "object" === typeof CC ? CC : {}
+     function OF(FF, jF) {
+       var pF, HF, oF;
+       const vF = performance.now();
+       if (Math.abs((0, WF.y)(hF, jF)) < gF || vF - (null !== (pF = iF.get(FF)) && void 0 !== pF ? pF : -1 / 0) < 250) return;
+       iF.set(FF, vF), null === (HF = ZF) || void 0 === HF || HF();
+       const tF = function(FF, jF) {
+           const pF = sF.find((pF => pF.kind === FF && Math.abs((0, WF.y)(pF.direction, jF)) < lF));
+           if (pF) return pF;
+           return sF.find((FF => null === FF.kind)) || sF.reduce(((FF, jF) => jF.shownAt < FF.shownAt ? jF : FF))
+         }(FF, jF),
+         KF = tF.qS;
+       KF && (clearTimeout(tF.timeout), null === (oF = tF.fade) || void 0 === oF || oF.cancel(), tF.kind = FF, tF.direction = jF, tF.shownAt = vF, KF.className = `SoundCue SoundCue-${FF}`, tF.away = !1, YF(tF, hF), DF(tF), tF.fade = KF.animate([{
+         opacity: 1
+       }, {
+         opacity: 1,
+         offset: .5
+ ... (8 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7113-L7117` → after: `L21641-L21642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21641-L21642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21641-L21642) · [Before (L7113-L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7113-L7117)

```diff
-       if (CC.length <= DC) return CC;
-       const lC = `\n[... ${CC.length-DC} more characters cut]`;
-       let oC = Math.max(0, DC - lC.length);
-       const aC = CC.charCodeAt(oC - 1);
-       return aC >= 55296 && aC <= 56319 && oC--, CC.slice(0, oC) + lC
+       const pF = FF.direction - jF;
+       pF !== FF.writtenAngle && FF.qS && (FF.writtenAngle = pF, FF.qS.style.rotate = `${pF}rad`, DF(FF))
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7123-L7128` → after: `L21646-L21647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21646-L21647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21646-L21647) · [Before (L7123-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7123-L7128)

```diff
-       var DC;
-       return "system" === (null === (DC = CC[0]) || void 0 === DC ? void 0 : DC.role) ? function(CC) {
-         let DC = 2166136261;
-         for (let lC = 0; lC < CC.length; lC++) DC ^= CC.charCodeAt(lC), DC = Math.imul(DC, 16777619);
-         return (DC >>> 0).toString(16).padStart(8, "0")
-       }(CC[0].content.split("\n\n## ")[0]) : ""
+       hF = FF;
+       for (const jF of sF) null !== jF.kind && YF(jF, FF)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7131-L7145` → after: `L21715-L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21715-L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21715-L21736) · [Before (L7131-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7131-L7145)

```diff
-     function nA(CC, DC, lC) {
-       const oC = (aC = DC.input, JSON.stringify({
-         ...aC,
-         prefabs: void 0
-       }));
-       var aC;
-       return oC.length > QA ? null : {
-         sentAt: Date.now(),
-         chatId: CC,
-         responder: DC.responder,
-         promptVersion: DC.promptVersion,
-         clientVersion: String(RA.c),
-         request: oC,
-         responses: [wA(lC)]
-       }
+     function tF(FF) {
+       let {
+         columns: jF,
+         rows: pF,
+         getRowKey: oF,
+         renderRow: tF,
+         className: KF
+       } = FF;
+       return (0, WF.jsxs)("table", {
+         className: vF()("Table", KF),
+         children: [(0, WF.jsx)("thead", {
+           children: (0, WF.jsx)("tr", {
+             children: jF.map((FF => (0, WF.jsx)("th", {
+               children: FF.header
+             }, FF.key)))
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7149-L7152` → after: `L21759-L21762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21759-L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21759-L21762) · [Before (L7149-L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7149-L7152)

```diff
-       return {
-         model: CC.model,
-         text: XA(CC.text, rA)
-       }
+       const [jF, pF] = (0, vF.useState)((() => (0, gF.m)(FF)));
+       return (0, vF.useEffect)((() => (pF((0, gF.m)(FF)), (0, gF.L)((() => {
+         pF((0, gF.m)(FF))
+       })))), [FF]), jF
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7154-L7186` → after: `L21764-L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21764-L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21764-L21766) · [Before (L7154-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7154-L7186)

```diff
-     class uA {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sA;
-         this.Pc = CC, this.chatId = (0, EA.e)(12), this.open = new Map
-       }
-       requestStarted(CC, DC) {
-         const lC = this.open.get(CC);
-         lC && (clearTimeout(lC.timer), DC || (this.open.delete(CC), this.send(lC.Pc)))
-       }
-       answered(CC, DC, lC) {
-         if ("" === lC.text.trim()) return;
-         const oC = this.open.get(CC);
-         if (oC) return void(oC.Pc.responses.length < yA && oC.Pc.responses.push(wA(lC)));
-         const aC = nA(this.chatId, DC, lC);
-         aC && this.open.set(CC, {
-           Pc: aC
- ... (17 more removed lines; see GitHub link above)
+ 
+     function sF(FF, jF) {
+       "function" === typeof FF ? FF(jF) : FF && (FF.current = jF)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7193-L7203` → after: `L21770-L21776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21770-L21776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21770-L21776) · [Before (L7193-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7193-L7203)

```diff
-       (async () => {
-         const DC = await cA.refresh(),
-           lC = cA.getPlayer();
-         "yes" === DC ? await UA([CC]) : null === DC && null !== lC && function(CC, DC) {
-           BA || (BA = !0, cA.subscribe(ZA));
-           jA.push({
-             player: CC,
-             Pc: DC
-           }), jA.length > SA && jA.shift()
-         }(lC, CC)
-       })()
+       let {
+         tutorial: jF,
+         step: pF,
+         enabled: HF = !0
+       } = FF;
+       const oF = lF(jF);
+       return HF && oF === pF
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7206-L7211` → after: `L21779-L21782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21779-L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21779-L21782) · [Before (L7206-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7206-L7211)

```diff
-     function ZA() {
-       const CC = cA.get();
-       if (null === CC) return;
-       const DC = cA.getPlayer(),
-         lC = jA.splice(0).filter((CC => CC.player === DC));
-       "yes" === CC && lC.length > 0 && UA(lC.map((CC => CC.Pc)))
+     function yF(FF, jF) {
+       const pF = (0, gF.p)(FF),
+         HF = pF.indexOf(jF);
+       return !pF.slice(HF + 1).some((jF => (0, gF.z)(FF, jF)))
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7213-L7222` → after: `L21784-L21800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21784-L21800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21784-L21800) · [Before (L7213-L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7213-L7222)

```diff
-     async function UA(CC) {
-       const DC = Promise.resolve().then((() => lC(54342)));
-       for (const lC of CC) try {
-         const {
-           postToGameServer: CC
-         } = await DC;
-         await CC("/ai-helper/turn", lC)
-       } catch (oC) {
-         console.warn("AI Helper: couldn't share a turn", oC)
-       }
+ 
+     function JF(FF, jF, pF, HF) {
+       let {
+         tutorial: oF,
+         step: vF,
+         waitForClick: WF = !1,
+         onPrevious: tF
+       } = FF;
+       const KF = jF && (0, gF.v)(oF, vF),
+         zF = jF && !yF(oF, vF),
+         qF = WF ? HF : pF;
+       let iF = null;
+       KF ? iF = () => {
+         null === tF || void 0 === tF || tF(), (0, gF.t)(oF, vF)
+       } : zF && (iF = () => {
+         (0, gF.j)(oF)
+ ... (1 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7267` → after: `L21804-L21841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21804-L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21804-L21841) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7267)

```diff
-       return CC.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
+       let {
+         tutorial: jF,
+         step: pF,
+         text: HF,
+         waitForClick: oF = !1,
+         onPrevious: vF
+       } = FF;
+       const {
+         t: WF
+       } = (0, qF.C)(), tF = yF(jF, pF);
+       return (0, iF.jsxs)(iF.Fragment, {
+         children: [(0, iF.jsx)("div", {
+           className: "TutorialStepText",
+           children: HF
+         }), (0, iF.jsxs)("div", {
+           className: "TutorialStepButtons",
+ ... (22 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7271` → after: `L21846-L21888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21846-L21888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21846-L21888) · [Before (L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7271)

```diff
-       return CC.startsWith("sk-or-") ? "openrouter" : CC.startsWith("sk-ant-") ? "anthropic" : CC.startsWith("AIza") ? "gemini" : CC.startsWith("sk-") ? "openai" : null
+       let {
+         rect: jF,
+         margin: pF
+       } = FF;
+       const HF = Math.max(0, jF.top - pF),
+         oF = jF.bottom + pF,
+         vF = Math.max(0, jF.left - pF),
+         WF = jF.right + pF;
+       return (0, iF.jsxs)(iF.Fragment, {
+         children: [(0, iF.jsx)("div", {
+           className: "TutorialSpotlightBackdrop",
+           style: {
+             top: 0,
+             left: 0,
+             right: 0,
+             height: HF
+ ... (27 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7275-L7282` → after: `L21892-L21967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21892-L21967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21892-L21967) · [Before (L7275-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7275-L7282)

```diff
-       let DC;
-       try {
-         DC = new URL(CC.trim())
-       } catch {
-         return null
-       }
-       const lC = "localhost" === DC.hostname || "127.0.0.1" === DC.hostname;
-       return "https:" !== DC.protocol && ("http:" !== DC.protocol || !lC) || DC.username || DC.password || DC.search ? null : `${DC.origin}${DC.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
+       let {
+         target: jF,
+         placement: pF,
+         boxRef: HF,
+         className: KF,
+         spotlight: CF = !0,
+         spotlightMargin: qF = DF,
+         children: gF
+       } = FF;
+       const {
+         getArrowProps: lF,
+         getTooltipProps: sF,
+         setTooltipRef: ZF,
+         setTriggerRef: yF,
+         update: JF
+       } = (0, tF.b)({
+ ... (60 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7285-L7287` → after: `L21996-L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR21996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L21996-L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L21996-L22008) · [Before (L7285-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7285-L7287)

```diff
-     function JA(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       return "custom" === CC && DC ? new URL(DC).host : lC ? MA[CC].shortName : MA[CC].name
+     function YF(FF) {
+       const jF = ZF(FF),
+         pF = (0, vF.useRef)(null);
+       return JF(FF, jF, pF, null), jF ? (0, WF.createPortal)((0, iF.jsx)("div", {
+         className: "TutorialCentreBackdrop",
+         children: (0, iF.jsx)("div", {
+           ref: pF,
+           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
+           children: (0, iF.jsx)(RF, {
+             ...FF
+           })
+         })
+       }), (0, zF.k)()) : null
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7289-L7292` → after: `L22010-L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22010-L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22010-L22023) · [Before (L7289-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7289-L7292)

```diff
-     class OA extends Error {
-       constructor(CC, DC, lC, oC) {
-         super(`AI key request: ${CC}`), this.problem = CC, this.retryAfterMs = DC, this.status = lC, this.detail = oC
-       }
+   },
+   6045: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => tF
+     });
+     var HF = pF(51);
+     const oF = {
+         open: 0,
+         interrupting: 0
+       },
+       vF = new Set;
+ 
+     function WF() {
+       for (const FF of vF) FF()
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7295-L7296` → after: `L22026-L22036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22026-L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22026-L22036) · [Before (L7295-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7295-L7296)

```diff
-     function VA(CC, DC) {
-       return ("" === DC ? CC : CC.split(DC).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
+     function tF(FF) {
+       let {
+         interrupts: jF = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       (0, HF.useLayoutEffect)((() => {
+         if (!FF) return;
+         const pF = jF ? "interrupting" : "open";
+         return oF[pF]++, WF(), () => {
+           oF[pF]--, WF()
+         }
+       }), [FF, jF])
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7299-L7318` → after: `L22049-L22050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22049-L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22049-L22050) · [Before (L7299-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7299-L7318)

```diff
-     function HA(CC, DC) {
-       const lC = "custom" === DC ? "That server" : MA[DC].shortName;
-       switch (CC) {
-         case "badKey":
-           return `${lC} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-         case "busy":
-           return "Too many requests right now. Wait a minute and try again.";
-         case "noModel":
-           return `${lC} can't find that model. Check its name.`;
-         case "unreachable":
-           return "anthropic" === DC ? "Claude didn't accept your key: check it, or make a new one." : "custom" === DC ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollam … [truncated]
-         case "noCredit":
-           return "custom" === DC ? "That server stopped your key for now: it has used all it can." : `${lC} stopped your key for now: it has used all it can. Check it on ${lC}'s website.`;
-         case "blocked":
-           return `${lC} doesn't work from where you are.`;
-         case "timeout":
- ... (4 more removed lines; see GitHub link above)
+     function WF() {
+       for (const FF of vF) FF()
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7322-L7335` → after: `L22054-L22065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22054-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22054-L22065) · [Before (L7322-L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7322-L7335)

```diff
-       var DC;
-       const lC = CC.at(-1);
-       if (!lC || null !== hl(lC.name, lC.args) || function(CC) {
-           try {
-             return JSON.parse(CC), !0
-           } catch {
-             return !1
-           }
-         }(lC.args)) return;
-       const oC = null === (DC = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(lC.args)) || void 0 === DC ? void 0 : DC[1];
-       return {
-         name: lC.name || "write_file",
-         path: oC
-       }
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, HF.useEffect)((() => FF ? function() {
+         const FF = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return oF.add(FF), WF(), () => {
+           oF.delete(FF) && WF()
+         }
+       }(jF) : void 0), [FF, jF]), (0, HF.useEffect)((() => {
+         FF && WF()
+       }), [FF, pF])
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7337-L7375` → after: `L22067-L22084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22067-L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22067-L22084) · [Before (L7337-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7337-L7375)

```diff
-     const mA = 1e4,
-       fA = 3e5,
-       GA = 16e3;
-     async function gA(CC, DC, lC, oC) {
-       if ("custom" !== CC && ! function(CC) {
-           return eA.has(new URL(CC).host)
-         }(DC)) throw new Error(`AI key request to an unknown host for ${CC}`);
-       const aC = await fetch(DC, {
-         ...lC,
-         credentials: "omit",
-         referrerPolicy: "no-referrer",
-         signal: oC
-       });
-       if (!aC.ok) {
-         const DC = await aC.text().catch((() => ""));
-         throw console.warn(`AI key request: ${CC} answered ${aC.status}`), new OA(function(CC, DC, lC) {
- ... (23 more removed lines; see GitHub link above)
+ 
+     function KF() {
+       const FF = [];
+       for (const {
+           element: pF
+         }
+         of oF) {
+         var jF;
+         if (null === pF) return {
+           anywhere: !0,
+           boxes: []
+         };
+         const HF = null === (jF = pF.current) || void 0 === jF ? void 0 : jF.getBoundingClientRect();
+         HF && HF.width > 0 && FF.push(HF)
+       }
+       return {
+ ... (2 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7379-L7387` → after: `L22087-L22090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22087-L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22087-L22090) · [Before (L7379-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7379-L7387)

```diff
-     async function zA(CC, DC, lC) {
-       const oC = (0, XC.e)(CC, DC);
-       try {
-         return await lC(oC.signal)
-       } catch (aC) {
-         if (aC instanceof OA || null !== DC && void 0 !== DC && DC.aborted) throw aC;
-         throw oC.signal.aborted || console.warn("AI key request couldn't be read", aC), new OA(oC.signal.aborted ? "timeout" : "unreachable")
-       } finally {
-         oC.clear()
+ 
+     function zF(FF) {
+       return vF.add(FF), () => {
+         vF.delete(FF)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7392-L7406` → after: `L22103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22103) · [Before (L7392-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7392-L7406)

```diff
-       let DC = CC.length;
-       const lC = CC.lastIndexOf("<tool_call"); - 1 === lC || CC.includes("</tool_call>", lC) || (DC = lC);
-       const oC = [...CC.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((DC => null === function(CC, DC) {
-         let lC = 0,
-           oC = !1;
-         for (let aC = DC; aC < CC.length; aC++) {
-           const DC = CC[aC];
-           if (oC) "\\" === DC ? aC++ : '"' === DC && (oC = !1);
-           else if ('"' === DC) oC = !0;
-           else if ("{" === DC) lC++;
-           else if ("}" === DC && (lC--, 0 === lC)) return aC + 1
-         }
-         return null
-       }(CC, DC.index)));
-       return oC && oC.index < DC && (DC = oC.index), CC.slice(0, DC).replace(/```[\w-]*\s*$/, "").trim()
+       return tF(FF, KF)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7409-L7438` → after: `L22106-L22107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22106-L22107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22106-L22107) · [Before (L7409-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7409-L7438)

```diff
-     function NA(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-       const {
-         answer: aC,
-         reasoning: PC,
-         TKC: AC,
-         isCutShort: KC,
-         nativeCalls: LC = []
-       } = DC, vC = aC.replace(/<think>[\s\S]*?<\/think>/g, ""), bC = "" === oC ? vC.trim() : function(CC, DC) {
-         var lC, oC;
-         const aC = DC.trimStart(),
-           PC = CC.trimStart();
-         if (PC.length >= 16 && aC.startsWith(PC.slice(0, 240))) return aC;
-         const AC = null !== (lC = null === (oC = CC.match(/```/g)) || void 0 === oC ? void 0 : oC.length) && void 0 !== lC ? lC : 0,
-           KC = YA(CC) !== CC.trim() || AC % 2 === 1 ? 48 : 16;
- ... (14 more removed lines; see GitHub link above)
+     function vF(FF) {
+       return tF(FF, zF)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7442-L7443` → after: `L22111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22111) · [Before (L7442-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7442-L7443)

```diff
-       const DC = CC.findIndex((CC => "user" === CC.role));
-       return -1 === DC ? [] : CC.slice(DC)
+       return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7447-L7753` → after: `L22115-L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22115-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22115-L22126) · [Before (L7447-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7447-L7753)

```diff
-       var lC;
-       const oC = null !== (lC = DC.tools) && void 0 !== lC ? lC : [];
-       if (0 === oC.length) return {};
-       switch (CC) {
-         case "openai":
-           return {
-             tools: VP(oC)
-           };
-         case "anthropic":
-           return {
-             tools: oC.map((CC => ({
-               name: CC.name,
-               description: CC.description,
-               input_schema: CC.inputSchema
-             })))
-           };
- ... (291 more removed lines; see GitHub link above)
+       const [, pF] = (0, HF.useState)(null);
+       return (0, HF.useEffect)((() => {
+         if (0 === FF) return;
+         const HF = window.setInterval((() => {
+           const HF = jF(FF);
+           pF((jF => (null === jF || void 0 === jF ? void 0 : jF.endsAt) === FF && jF.value === HF ? jF : {
+             endsAt: FF,
+             value: HF
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(HF)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7755-L7770` → after: `L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22128) · [Before (L7755-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7755-L7770)

```diff
-       }
-     }
- 
-     function PK(CC, DC, lC) {
-       switch (CC) {
-         case "openrouter":
-           return new lK(DC);
-         case "anthropic":
-           return new oK(DC);
-         case "gemini":
-           return new aK(DC);
-         case "openai":
-           return new DK("openai", MA.openai.baseUrl, DC);
-         case "custom":
-           return new DK("custom", null !== lC && void 0 !== lC ? lC : "", DC)
-       }
+       }), [FF, jF]), jF(FF)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7885` → after: `L22132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22132) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7885)

```diff
-       return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(CC) ? "mcp" : "simple"
+       return (FF - performance.now()) / 1e3
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7888-L7889` → after: `L22135-L22136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22135-L22136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22135-L22136) · [Before (L7888-L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7888-L7889)

```diff
-     function vK(CC, DC) {
-       return "custom" !== CC && /claude-|gpt-|gemini-/.test(DC)
+     function zF(FF) {
+       return Math.max(0, Math.ceil(KF(FF)))
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7892-L7900` → after: `L22152-L22210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22152-L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22152-L22210) · [Before (L7892-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7892-L7900)

```diff
-     function bK(CC, DC, lC) {
-       var oC;
-       const aC = lC.find((CC => CC.id === DC));
-       return {
-         id: DC,
-         name: null !== (oC = null === aC || void 0 === aC ? void 0 : aC.name) && void 0 !== oC ? oC : DC,
-         callFormat: LK(DC),
-         nativeTools: vK(CC, DC)
-       }
+     function qF(FF) {
+       let {
+         label: jF,
+         icon: pF,
+         placeholder: oF,
+         onSubmit: qF
+       } = FF;
+       const gF = (0, HF.useRef)(null),
+         [iF, lF] = (0, HF.useState)(""),
+         [sF, ZF] = (0, HF.useState)("Enter"),
+         [yF, JF] = (0, HF.useState)(null);
+       (0, HF.useEffect)((() => {
+         if ("Success" !== sF && "Error" !== sF) return;
+         const FF = setTimeout((() => {
+           "Success" === sF && gF.current && (gF.current.value = "", lF("")), ZF("Enter")
+         }), "Success" === sF ? 1e3 : 4e3);
+ ... (43 more added lines; see GitHub link above)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7903-L7914` → after: `L22231-L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22231-L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22231-L22280) · [Before (L7903-L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7903-L7914)

```diff
-     function cK(CC, DC) {
-       return "custom" !== CC ? function(CC, DC) {
-         if ("custom" === CC) return [];
-         const lC = new Set(DC.map((CC => CC.id))),
-           oC = KK[CC];
-         return Object.keys(oC).flatMap((aC => {
-           const PC = oC[aC].find((CC => lC.has(CC.id)));
-           return PC ? [{
-             ...bK(CC, PC.id, DC),
-             name: PC.name,
-             tier: aC
-           }] : []
+     function qF(FF) {
+       let {
+         visibility: jF,
+         onPick: pF
+       } = FF;
+       const {
+         t: oF
+       } = (0, WF.C)(), qF = (0, HF.useRef)([]);
+       return (0, KF.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": oF("worldSocial:whoCanJoin"),
+         children: CF.map(((FF, HF) => {
+           const WF = FF === jF;
+           return (0, KF.jsxs)("button", {
+             ref: FF => {
+ ... (34 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7916` → after: `L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22282) · [Before (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7916)

```diff
-       }(CC, DC) : DC.slice(0, 20).map((lC => bK(CC, lC.id, DC)))
+       })
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7920-L7921` → after: `L22295-L22331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22295-L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22295-L22331) · [Before (L7920-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7920-L7921)

```diff
-       var DC;
-       return null !== (DC = CC.find((CC => "smart" === CC.tier))) && void 0 !== DC ? DC : CC[0]
+       let {
+         Mq: jF,
+         children: pF,
+         ...tF
+       } = FF;
+       const {
+         t: KF
+       } = (0, HF.C)();
+       return (0, WF.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           jF.onChange(!jF.on)
+         },
+         children: (0, WF.jsx)(oF.d, {
+           ...tF,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7925-L7927` → after: `L22351-L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22351-L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22351-L22408) · [Before (L7925-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7925-L7927)

```diff
-       var DC;
-       let lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return null !== (DC = CC.name) && void 0 !== DC ? DC : JA(CC.provider, CC.baseUrl, lC)
+       let {
+         worldCode: jF,
+         message: pF
+       } = FF;
+       const {
+         t: lF
+       } = (0, oF.C)(), {
+         isTouchScreen: sF
+       } = (0, tF.p)(["isTouchScreen"]), ZF = WF.featureFlags.canUseInviteLinks, yF = (0, CF.k)(ZF && null === pF), [JF, RF] = (0, zF.h)(), DF = (0, HF.useRef)(null);
+       if (null !== pF) return (0, iF.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, iF.jsx)(gF.e, {
+           name: "lock"
+         }), (0, iF.jsx)("span", {
+           children: pF
+         })]
+ ... (42 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7929-L7934` → after: `L22410-L22424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22410-L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22410-L22424) · [Before (L7929-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7929-L7934)

```diff
-     const QK = "bloxdAiHelperKeys",
-       rK = {
-         keys: [],
-         selected: null,
-         remember: !1
-       };
+   },
+   39078: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => iF,
+       f: () => gF,
+       i: () => qF
+     });
+     var HF = pF(632),
+       oF = pF(1314),
+       vF = pF(1871),
+       WF = pF(3900),
+       tF = pF(3850),
+       KF = pF(1665),
+       zF = pF(39087),
+       CF = pF(1429);
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L7937-L8174` → after: `L22427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22427) · [Before (L7937-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L7937-L8174)

```diff
-       return CC.id === DC.id || "custom" === CC.provider && "custom" === DC.provider && CC.baseUrl === DC.baseUrl
-     }
- 
-     function iK(CC) {
-       if ("custom" !== CC.provider) return !0;
-       try {
-         var DC;
-         return new URL(null !== (DC = CC.baseUrl) && void 0 !== DC ? DC : "").protocol.startsWith("http")
-       } catch {
-         return !1
-       }
-     }
- 
-     function XK(CC) {
-       try {
-         return "undefined" === typeof window ? null : window[CC]
- ... (222 more removed lines; see GitHub link above)
+       var pF;
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8176-L8190` → after: `L22429-L22435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22429-L22435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22429-L22435) · [Before (L8176-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8176-L8190)

```diff
-         ...CC,
-         active: DC,
-         isSelected: lC => {
-           return (oC = DC ? CC.selected : null) === (aC = lC) || null !== oC && null !== aC && oC.keyId === aC.keyId && oC.modelId === aC.modelId;
-           var oC, aC
-         },
-         select: CC => {
-           RK.select(CC)
-         },
-         removeKey: CC => RK.removeKey(CC),
-         renameKey: (CC, DC) => {
-           RK.renameKey(CC, DC)
-         },
-         setRemember: CC => {
-           RK.setRemember(CC)
+         isError: !1,
+         name: FF,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== jF && void 0 !== jF ? jF : {},
+         nameColour: null !== (pF = null === jF || void 0 === jF ? void 0 : jF.nameColour) && void 0 !== pF ? pF : HF.d,
+         location: {
+           status: "offline"
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8194-L8195` → after: `L22439-L22440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22439-L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22439-L22440) · [Before (L8194-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8194-L8195)

```diff
-     async function xK(CC, DC) {
-       var lC;
+ 
+     function gF(FF) {
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8197-L8200` → after: `L22442-L22449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22442-L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22442-L22449) · [Before (L8197-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8197-L8200)

```diff
-         provider: oC,
-         key: aC,
-         baseUrl: PC,
-         modelName: AC
+         player: jF,
+         isFriend: pF = !1,
+         status: HF,
+         showLocation: KF = void 0 === HF,
+         Mq: qF,
+         onSendFriendRequest: gF,
+         actions: iF,
+         zIndex: lF
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8202-L8240` → after: `L22451-L22473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22451-L22473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22451-L22473) · [Before (L8202-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8202-L8240)

```diff
-       const KC = null !== (lC = null === AC || void 0 === AC ? void 0 : AC.trim()) && void 0 !== lC ? lC : "";
-       let LC = [];
-       try {
-         LC = (await PK(oC, aC, PC).check(DC)).models
-       } catch (vC) {
-         if (!("custom" === oC && vC instanceof OA && ("failed" === vC.problem || "noModel" === vC.problem))) throw vC
-       }
-       if (null !== DC && void 0 !== DC && DC.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
-       return "" !== KC ? [{
-         ...bK(oC, KC, LC),
-         typed: !0
-       }] : cK(oC, LC)
-     }
-     "undefined" !== typeof window && window.addEventListener("storage", (CC => {
-       CC.storageArea === XK("localStorage") && CC.key === QK && RK.otherTabChanged(CC.newValue)
-     }));
- ... (23 more removed lines; see GitHub link above)
+       const {
+         t: sF
+       } = (0, oF.C)();
+       let ZF = HF;
+       null !== qF && void 0 !== qF && qF.on && (ZF = (0, CF.jsxs)(CF.Fragment, {
+         children: [null !== HF && void 0 !== HF ? HF : (0, CF.jsx)(tF.c, {
+           socialPreview: jF
+         }), (0, CF.jsxs)("span", {
+           className: "WorldSocialCanJoin",
+           children: [" \xb7 ", sF("worldSocial:canJoin")]
+         })]
+       }));
+       const yF = {
+         playerSocialPreview: jF,
+         isFriend: pF,
+         hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8242-L8257` → after: `L22475-L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22475-L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22475-L22483) · [Before (L8242-L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8242-L8257)

```diff
-       try {
-         return await PC()
-       } catch (cC) {
-         var AC, KC;
-         if (!((bC = cC) instanceof OA && void 0 !== bC.status && "noCredit" !== bC.problem && (429 === bC.status || 408 === bC.status || bC.status >= 500))) throw cC;
-         return await (LC = Math.min(null !== (AC = null !== (KC = cC.retryAfterMs) && void 0 !== KC ? KC : lC.retryWaitMs) && void 0 !== AC ? AC : 3e3, 2e4), vC = lC.signal, new Promise(((CC, DC) => {
-           if (null !== vC && void 0 !== vC && vC.aborted) return void DC(new DOMException("The AI key request was stopped", "AbortError"));
-           const lC = setTimeout(CC, LC);
-           null === vC || void 0 === vC || vC.addEventListener("abort", (() => {
-             clearTimeout(lC), DC(new DOMException("The AI key request was stopped", "AbortError"))
-           }), {
-             once: !0
-           })
-         }))), PC()
-       }
-       var LC, vC, bC
+       return qF ? (0, CF.jsx)(zF.e, {
+         ...yF,
+         Mq: qF,
+         children: iF
+       }) : (0, CF.jsx)(WF.d, {
+         ...yF,
+         opensProfileCard: !1,
+         children: iF || void 0
+       })
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8279-L8335` → after: `L22487-L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22487-L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22487-L22510) · [Before (L8279-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8279-L8335)

```diff
-       if ("deepseek" !== CC) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(BK)
-       } catch {
-         return !1
-       }
-     }
- 
-     function ZK() {
-       try {
-         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(SK)
-       } catch {
-         return !1
-       }
-     }
-     const UK = new class {
- ... (41 more removed lines; see GitHub link above)
+       let {
+         row: jF,
+         Mq: pF,
+         canInvite: HF,
+         invited: vF,
+         onInvite: WF,
+         zIndex: tF
+       } = FF;
+       const {
+         t: zF
+       } = (0, oF.C)(), qF = "online" === jF.place ? KF.f : KF.g;
+       return (0, CF.jsx)(gF, {
+         player: jF.friend,
+         isFriend: !0,
+         status: "here" === jF.place ? zF("worldSocial:inThisWorld") : void 0,
+         showLocation: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8337-L8357` → after: `L22512-L22523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22512-L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22512-L22523) · [Before (L8337-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8337-L8357)

```diff
-       }
-       async refresh() {
-         return this.refreshing ??= (0, aP.postToGameServer)("/ai-helper/super-bot-xd/status", {}).then((CC => {
-           this.setStatus(CC)
-         })).catch((CC => {
-           console.warn("AI Helper: Super Bot.xd's usage couldn't be checked", CC)
-         })).finally((() => {
-           this.refreshing = null
-         })), this.refreshing
-       }
-       update(CC) {
-         this.state = {
-           ...this.state,
-           ...CC
-         };
-         try {
- ... (5 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   39056: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => KF,
+       e: () => WF,
+       f: () => zF
+     });
+     var HF = pF(51),
+       oF = pF(5744),
+       vF = pF(2150);
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8359-L8363` → after: `L22525-L22533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22525-L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22525-L22533) · [Before (L8359-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8359-L8363)

```diff
-     function TK() {
-       const [CC, DC] = (0, oC.useState)(UK.getState);
-       return (0, oC.useEffect)((() => (DC(UK.getState()), UK.subscribe((() => {
-         DC(UK.getState())
-       })))), []), CC
+     function WF(FF) {
+       const jF = {
+         lobbyName: FF,
+         answer: null,
+         response: oF.c.getSocialSettings(FF)
+       };
+       return jF.response.then((FF => {
+         jF.answer = FF
+       })), jF
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8367-L8381` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22538) · [Before (L8367-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8367-L8381)

```diff
-       var DC;
-       let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       if (null === CC) return "Checking whether Super Bot.xd can answer for you\u2026";
-       switch (CC.availability) {
-         case "ok":
-           return null;
-         case "guest":
-           return "Log in to use Super Bot.xd.";
-         case "tooNew":
-           return `Super Bot.xd opens once your account is a week old: ${OK((null!==(DC=CC.availableFrom)&&void 0!==DC?DC:lC)-lC)} to go.`;
-         case "noUsageLeft":
-           return CC.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(CC,DC){const lC=Math.ceil((CC-DC)/36e5);if(lC<=24)return lC<=1?"within the hour":`in ${lC} hours`;return`in ${OK(CC-DC)}`}(CC.resetsAt,lC)}.` : "0 usage remaining - upgrade to Supe … [truncated]
-         case "unavailable":
-           return "Super Bot.xd can't answer right now. Try again later."
-       }
+       tF.set(FF.lobbyName, FF)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8385` → after: `L22542-L22602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22542-L22602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22542-L22602) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8385)

```diff
-       return null !== CC && !CC.isSuper && "noUsageLeft" === CC.availability
+       const [jF] = (0, HF.useState)((() => function(FF) {
+         var jF;
+         const pF = null !== (jF = tF.get(FF)) && void 0 !== jF ? jF : null;
+         return null !== pF && void 0 !== pF && pF.answer && "error" in pF.answer ? null : pF
+       }(FF))), [pF, WF] = (0, HF.useState)((() => null !== jF && void 0 !== jF && jF.answer && "settings" in jF.answer ? jF.answer.settings : null)), [KF, zF] = (0, HF.useState)(!0), [CF, qF] = (0, HF.useState)(null !== pF), gF = (0, HF.useRef)(pF);
+       gF.current = pF;
+       const iF = (0, HF.useRef)(0),
+         lF = (0, HF.useRef)(0),
+         sF = (0, HF.useRef)(!1),
+         ZF = (0, HF.useRef)(!0),
+         yF = (0, HF.useCallback)((async jF => {
+           const pF = ++iF.current,
+             HF = await (null !== jF && void 0 !== jF ? jF : oF.c.getSocialSettings(FF));
+           ZF.current && pF === iF.current && (qF(!0), zF(!1), "error" in HF || WF(HF.settings))
+         }), [FF]),
+         JF = (0, HF.useCallback)((() => {
+ ... (45 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8389` → after: `L22614-L22616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22614-L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22614-L22616) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8389)

```diff
-       return "ok" === CC.availability || !1 !== DC && MK(CC)
+       var pF;
+       const HF = null !== (pF = oF.get(FF)) && void 0 !== pF ? pF : new Map;
+       HF.set(jF, Date.now()), oF.set(FF, HF)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8393` → after: `L22620-L22624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22620-L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22620-L22624) · [Before (L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8393)

```diff
-       return !0 === CC.canBuySuperRank && MK(CC.status)
+       const jF = oF.get(FF);
+       if (!jF) return [];
+       const pF = Date.now();
+       for (const [oF, vF] of jF) pF - vF >= HF.o && jF.delete(oF);
+       return [...jF.keys()]
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8395-L8397` → after: `L22626-L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22626-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22626-L22632) · [Before (L8395-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8395-L8397)

```diff
- 
-     function qK(CC) {
-       return eK(CC) ? null : dK(CC.status)
+   },
+   39060: (FF, jF, pF) => {
+     function HF(FF, jF) {
+       const pF = jF.toLowerCase();
+       for (const HF of FF)
+         if (HF.toLowerCase() === pF) return !0;
+       return !1
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8400-L8401` → after: `L22635-L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22635-L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22635-L22649) · [Before (L8400-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8400-L8401)

```diff
-     function tK(CC) {
-       return CC.picked && null === qK(CC)
+     function oF(FF, jF, pF) {
+       const oF = [],
+         vF = [],
+         WF = [];
+       for (const tF of FF) !tF.isError && tF.name && ("inGame" === tF.location.status && tF.location.inLobbyName === jF || HF(pF, tF.name) ? vF.push({
+         friend: tF,
+         place: "here"
+       }) : "offline" === tF.location.status ? WF.push({
+         friend: tF,
+         place: "offline"
+       }) : oF.push({
+         friend: tF,
+         place: "online"
+       }));
+       return [...oF, ...vF, ...WF]
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8404-L8405` → after: `L22652-L22656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22652-L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22652-L22656) · [Before (L8404-L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8404-L8405)

```diff
-     function FK(CC) {
-       return CC.picked && eK(CC)
+     function vF(FF, jF, pF) {
+       const oF = [],
+         vF = FF.flatMap((FF => "here" === FF.place ? [FF.friend.name] : []));
+       for (const WF of [...vF, ...jF]) HF(oF, WF) || HF(pF, WF) || oF.push(WF);
+       return oF
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8408-L8409` → after: `L22659-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22659-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22659-L22660) · [Before (L8408-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8408-L8409)

```diff
-     function JK(CC) {
-       return `Usage left: ${CC.left}`
+     function WF(FF, jF) {
+       return null === FF || void 0 === FF || !FF.canManage || HF(FF.whitelist, jF) ? "none" : "whitelist" === FF.visibility ? "required" : "quiet"
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8413-L8414` → after: `L22664-L22668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22664-L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22664-L22668) · [Before (L8413-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8413-L8414)

```diff
-       const DC = Math.max(1, Math.ceil(CC / TA.k));
-       return 1 === DC ? "1 day" : `${DC} days`
+       if (null === FF) return !0;
+       const {
+         visibility: jF
+       } = FF;
+       return "public" === jF || "unlisted" === jF || "whitelist" === jF && FF.canManage
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8417-L8432` → after: `L22671-L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22671-L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22671-L22677) · [Before (L8417-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8417-L8432)

```diff
-     function VK(CC, DC) {
-       const lC = "unavailable" === CC ? dK(DC) : null;
-       if (lC) return `${lC} Bot.xd is answering instead.`;
-       switch (CC) {
-         case "busy":
-           return "Super Bot.xd is busy, so Bot.xd is answering this one.";
-         case "tooLong":
-           return "That message is too big for your Super Bot.xd usage, so Bot.xd is answering this one.";
-         case "tooLarge":
-           return "That request is too large for Super Bot.xd, so Bot.xd is answering this one.";
-         case "unchecked":
-           return "Super Bot.xd's safety check is busy, so Bot.xd is answering this one.";
-         case "contextRefused":
-           return "Something in your code didn't pass Super Bot.xd's safety check, so Bot.xd is answering this one.";
-         default:
-           return "Super Bot.xd couldn't answer, so Bot.xd is answering this one."
+     function KF(FF, jF, pF) {
+       if (pF) {
+         const pF = jF.filter((jF => !HF(FF.whitelist, jF)));
+         return {
+           ...FF,
+           whitelist: [...FF.whitelist, ...pF]
+         }
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8434-L8448` → after: `L22679-L22681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22679-L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22679-L22681) · [Before (L8434-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8434-L8448)

```diff
-     }
-     async function HK(CC) {
-       if (function(CC) {
-           var DC, lC, oC, aC, PC, AC, KC;
-           return CC.messages.length > 12 || CC.messages.some((CC => CC.content.length > oP)) || (null !== (DC = null === (lC = CC.toolsJson) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : 0) > 1e5 || (null !== (oC = null === (aC = CC.request) || void 0 === aC ? vo … [truncated]
-         }(CC)) return {
-         outcome: "tooLarge"
-       };
-       try {
-         return await (0, aP.postToGameServer)("/ai-helper/super-bot-xd/ask", CC)
-       } catch (DC) {
-         if (DC instanceof dA.e && 413 === DC.httpCode) return {
-           outcome: "tooLarge"
-         };
-         throw DC
+       return {
+         ...FF,
+         whitelist: FF.whitelist.filter((FF => !HF(jF, FF)))
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8451-L8461` → after: `L22684-L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22684-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22684-L22688) · [Before (L8451-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8451-L8461)

```diff
-     async function WK(CC, DC) {
-       return DC ? await new Promise(((lC, oC) => {
-         const aC = () => {
-           oC(new DOMException("The Super Bot.xd request was stopped", "AbortError"))
-         };
-         DC.aborted ? aC() : (DC.addEventListener("abort", aC, {
-           once: !0
-         }), CC.then(lC, oC).finally((() => {
-           DC.removeEventListener("abort", aC)
-         })))
-       })) : await CC
+ 
+     function zF(FF, jF) {
+       const pF = [];
+       for (let HF = 0; HF < FF.length; HF += jF) pF.push(FF.slice(HF, HF + jF));
+       return pF
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8463-L8466` → after: `L22690-L22714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22690-L22714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22690-L22714) · [Before (L8463-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8463-L8466)

```diff
-     var mK = lC(29),
-       fK = lC(22),
-       GK = lC(3308);
-     let gK = null;
+     pF.d(jF, {
+       d: () => tF,
+       g: () => vF,
+       i: () => oF,
+       k: () => HF,
+       o: () => zF,
+       q: () => WF,
+       s: () => KF
+     })
+   },
+   10285: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => WF,
+       e: () => vF
+     });
+     var HF = pF(2281);
+ ... (9 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8469-L8518` → after: `L22717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22717) · [Before (L8469-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8469-L8518)

```diff
-       gK ??= Promise.resolve().then((() => lC(3200))), gK.then((CC => {
-         let {
-           purchasesAllowed: DC
-         } = CC;
-         UK.setCanBuySuperRank(DC())
-       }), (CC => {
-         gK = null, console.warn("AI Helper: couldn't find out whether Super rank is sold here", CC)
-       }))
-     }
-     let YK = !1,
-       NK = null;
-     async function pK() {
-       if (YK) return !0;
-       YK = !0;
-       try {
-         var CC;
- ... (34 more removed lines; see GitHub link above)
+       return !HF.e.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8520-L8679` → after: `L22719-L22745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22719-L22745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22719-L22745) · [Before (L8520-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8520-L8679)

```diff
-     const CL = {
-         wood: ["Maple Log"],
-         log: ["Maple Log"],
-         logs: ["Maple Log"],
-         "wood log": ["Maple Log"],
-         "wood block": ["Maple Log"],
-         "wooden block": ["Maple Log"],
-         "tree log": ["Maple Log"],
-         "oak wood": ["Maple Log"],
-         planks: ["Maple Wood Planks"],
-         plank: ["Maple Wood Planks"],
-         "wood planks": ["Maple Wood Planks"],
-         "wood plank": ["Maple Wood Planks"],
-         "wooden planks": ["Maple Wood Planks"],
-         "oak planks": ["Maple Wood Planks"],
-         leaves: ["Maple Leaves"],
- ... (144 more removed lines; see GitHub link above)
+   },
+   10346: (FF, jF, pF) => {
+     pF.d(jF, {
+       A: () => CF,
+       D: () => gF,
+       H: () => iF,
+       c: () => vF,
+       g: () => tF,
+       j: () => zF,
+       l: () => KF,
+       n: () => WF,
+       q: () => oF,
+       u: () => HF,
+       v: () => lF,
+       y: () => qF
+     });
+ ... (11 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8681-L8694` → after: `L22747-L22763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22747-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22747-L22763) · [Before (L8681-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8681-L8694)

```diff
-       aL = new Set("a an and are as at be but by can do does for from get got give go has have he her his how i if in into is it its make me my no not of on or our please so that the their them then there they this to u up us was we what when where which who will with you your wa … [truncated]
- 
-     function PL(CC) {
-       return CC.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z0-9]+/).filter((CC => CC.length > 1))
-     }
- 
-     function AL(CC) {
-       return CC.length > 4 && CC.endsWith("ies") ? `${CC.slice(0,-3)}y` : CC.length > 3 && CC.endsWith("s") && !CC.endsWith("ss") ? CC.slice(0, -1) : CC
-     }
- 
-     function KL(CC) {
-       return new Set(PL(CC).map((CC => AL(CC))))
-     }
-     const LL = /^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|^([A-Za-z_$][\w$]*)\s*=\s*(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)/gm;
+       gF = .5,
+       iF = (FF, jF, pF) => Math.hypot(FF.x, FF.y) < gF ? pF : qF(FF.x, FF.y, jF),
+       lF = (FF, jF, pF, HF, oF) => {
+         const vF = Math.PI / jF,
+           WF = CF(FF, jF),
+           tF = WF - vF,
+           KF = WF + vF,
+           zF = (FF, jF) => `${pF+FF*Math.cos(jF)} ${pF+FF*Math.sin(jF)}`;
+         return [`M ${zF(HF,tF)}`, `L ${zF(oF,tF)}`, `A ${oF} ${oF} 0 0 1 ${zF(oF,KF)}`, `L ${zF(HF,KF)}`, `A ${HF} ${HF} 0 0 0 ${zF(HF,tF)}`, "Z"].join(" ")
+       }
+   },
+   39245: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF
+     });
+     var HF = pF(20),
+ ... (1 more added lines; see GitHub link above)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8696-L8697` → after: `L22765-L22769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22765-L22769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22765-L22769) · [Before (L8696-L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8696-L8697)

```diff
-     function vL(CC) {
-       return CC.split("\n").map((CC => CC.replace(/\/\/.*$/, "").replace(/(["'`])(?:\\.|(?!\1).)*\1/g, '""'))).join("\n").replace(/\/\*[^]*?\*\//g, (CC => CC.replace(/[^\n]/g, ""))).split("\n")
+     function vF() {
+       const {
+         clientEscMenuOptions: FF
+       } = (0, HF.p)(["clientEscMenuOptions"]);
+       return (0, oF.v)() && FF.showChat
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8700-L8708` → after: `L22780-L22785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22780-L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22780-L22785) · [Before (L8700-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8700-L8708)

```diff
-     function bL(CC) {
-       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const lC = [],
-         oC = new Set,
-         aC = vL(DC ? CC : (0, rD.y)(CC, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, rD.o, (() => "projectRequire"))),
-         PC = new Set([...aC.join("\n").matchAll(/\b(?:function\s+|(?:const|let|var)\s+)([\w$]+)/g)].map((CC => CC[1])));
-       return aC.forEach(((CC, DC) => {
-         for (const aC of (0, rD.e)(CC, /(global|window|document|process|require)\b\s*[.([]/g, rD.o)) oC.has(aC[1]) || PC.has(aC[1]) || (oC.add(aC[1]), lC.push(`Line ${DC+1} uses "${aC[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
-       })), lC
+     function WF() {
+       const FF = (0, vF.h)("shopInfo"),
+         [, jF] = (0, HF.useState)((() => (0, oF.c)(FF)));
+       return (0, vF.e)("shopInfo", (FF => {
+         jF((0, oF.c)(FF))
+       })), !(0, oF.c)(FF)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8711-L8726` → after: `L22795-L22808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22795-L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22795-L22808) · [Before (L8711-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8711-L8726)

```diff
-     function cL(CC) {
-       const DC = CC.split("\n"),
-         lC = [];
-       return DC.forEach(((CC, oC) => {
-         var aC, PC, AC, KC, LC;
-         const vC = CC.indexOf("api.setCurrency(");
-         if (-1 === vC) return;
-         const bC = DC.slice(oC, oC + 3).join(" ").slice(vC),
-           cC = bC.slice(0, bC.indexOf("}") + 1 || void 0),
-           hC = null === (aC = /amount\s*:\s*(\d+)/.exec(cC)) || void 0 === aC ? void 0 : aC[1];
-         if (!/persistent\s*:\s*true/.test(cC) || void 0 === hC) return;
-         const kC = [null !== (PC = DC[oC - 2]) && void 0 !== PC ? PC : "", null !== (AC = DC[oC - 1]) && void 0 !== AC ? AC : "", CC.slice(0, vC)].join(" ");
-         if (/\bif\s*\(|\belse\b|\?\s*$|&&\s*$/.test(kC)) return;
-         const QC = null !== (KC = null === (LC = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(cC)) || void 0 === LC ? void 0 : LC[1]) && void 0 !== KC ? KC : "coins";
-         lC.push(`Line ${oC+1} sets the saved "${QC}" back to ${hC} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${QC}") is null.`)
-       })), lC
+     function vF() {
+       const FF = (0, oF.h)("lobbyLeaderboardInfo");
+       return (0, HF.useMemo)((() => function(FF) {
+         if (null === FF) return null;
+         const jF = Object.entries(FF),
+           pF = jF.filter((FF => {
+             let [, jF] = FF;
+             return void 0 !== jF
+           }));
+         if (pF.length === jF.length) return FF;
+         const HF = Object.fromEntries(pF),
+           oF = Object.keys(FF).filter((FF => !Object.hasOwn(HF, FF)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${oF.join(", ")}`), HF
+       }(FF)), [FF])
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8729-L8738` → after: `L22821-L22829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22821-L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22821-L22829) · [Before (L8729-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8729-L8738)

```diff
-     function hL(CC) {
-       var DC, lC;
-       const oC = null !== (DC = null === (lC = CC.split("### Parameters:")[1]) || void 0 === lC ? void 0 : lC.split("###")[0]) && void 0 !== DC ? DC : "",
-         aC = [];
-       for (const PC of oC.split("\n")) {
-         const CC = /^\|\s*([A-Za-z_$][\w$]*)\s*\|(?:\s*`([^`]*)`)?/.exec(PC);
-         CC && "Parameter" !== CC[1] && aC.push({
-           name: CC[1],
-           type: CC[2]
-         })
+     function KF() {
+       const FF = (0, tF.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: jF
+         } = (0, vF.h)("connectedGame");
+       return () => {
+         (0, WF.$)((() => {
+           (0, oF.n)("inGameReplay"), FF((0, HF.c)(jF))
+         }), "video_start")
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8743-L8744` → after: `L22842-L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22842-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22842-L22843) · [Before (L8743-L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8743-L8744)

```diff
-     function kL(CC) {
-       return hL(CC).map((CC => CC.name))
+     function WF() {
+       vF && window.gtag("config", oF)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8748-L8772` → after: `L22846-L22849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22846-L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22846-L22849) · [Before (L8748-L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8748-L8772)

```diff
-     function rL(CC, DC) {
-       const lC = [];
-       let oC = 0,
-         aC = "",
-         PC = "",
-         AC = DC;
-       for (let KC = DC; KC < CC.length; KC++) {
-         const DC = CC[KC];
-         if (aC) "\\" === DC ? KC++ : DC === aC && (aC = "");
-         else if ("/" === DC && "/" === CC[KC + 1]) {
-           PC += CC.slice(AC, KC);
-           const DC = CC.indexOf("\n", KC);
-           KC = -1 === DC ? CC.length : DC, AC = KC
-         } else if ('"' === DC || "'" === DC || "`" === DC) aC = DC;
-         else if ("[" === DC || "{" === DC || "(" === DC) oC++;
-         else if (("]" === DC || "}" === DC || ")" === DC) && oC > 0) oC--;
- ... (9 more removed lines; see GitHub link above)
+     function tF() {
+       vF && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${oF}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8776-L8903` → after: `L22863-L22873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22863-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22863-L22873) · [Before (L8776-L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8776-L8903)

```diff
-       var lC;
-       if (!/^[A-Za-z_$][\w$]*$/.test(DC)) return;
-       const oC = DC.replaceAll("$", "\\$"),
-         aC = `\\((?:[^()]*[\\s,])?${oC}(?![\\w$])[^()]*\\)`,
-         PC = new RegExp(`(?:const|let|var)\\s+${oC}(?![\\w$])|${oC}\\s*(?:\\+?=(?![=>])|=>)|${aC}\\s*=>|function\\s*[\\w$]*\\s*${aC}`, "g");
-       return 1 === (0, rD.e)(CC, PC, rD.o).length ? null === (lC = new RegExp(`\\b(?:const|let|var)\\s+${oC}\\s*=\\s*${QL}\\s*(?:;|//|$)`, "m").exec(CC)) || void 0 === lC ? void 0 : lC[1] : void 0
-     }
- 
-     function iL(CC, DC, lC) {
-       let oC;
-       const aC = function(CC) {
-         const DC = CC.split("\n").slice(1).map((CC => CC.trim())).find((CC => "" !== CC && !CC.startsWith("#") && !CC.startsWith("|") && !CC.startsWith("**") && !CC.startsWith("```")));
-         if (!DC) return "";
-         const lC = DC.search(/\.\s/),
-           oC = -1 === lC ? DC : DC.slice(0, lC + 1);
-         return oC.length > 110 ? `${oC.slice(0,107)}...` : oC
- ... (112 more removed lines; see GitHub link above)
+       const pF = new Date;
+       console.error(`${pF.getUTCHours()}:${pF.getUTCMinutes()}:${pF.getUTCSeconds()}`, FF, jF, null === jF || void 0 === jF ? void 0 : jF.stack), WF.includes(null === jF || void 0 === jF ? void 0 : jF.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0,  … [truncated]
+         reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${jF.message}\n\nPlease refresh the page.`,
+         requiresRefresh: !0,
+         canReconnect: !1,
+         automaticallyReconnect: !1
+       })), (0, vF.logError)("warning", `${FF}\n ${jF} "\n" ${null===jF||void 0===jF?void 0:jF.stack}`);
+       const oF = FF + jF + (null === jF || void 0 === jF ? void 0 : jF.stack);
+       oF in tF || ((0, vF.logError)("error", `${FF}\n ${jF} "\n" ${null===jF||void 0===jF?void 0:jF.stack}`), tF[oF] = !0)
+     }(0, oF.onGameReset)((() => {
+       tF = {}
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L8905-L9072` → after: `L22875-L22922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22875-L22922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22875-L22922) · [Before (L8905-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L8905-L9072)

```diff
-   }
-   return [...lC].map((CC => `"${CC}" isn't an item or block name.${EL(this.suggestNames(CC))}`))
- }
- aliasedItemNames(CC) {
-   const DC = new Set(this.itemAndBlockNames),
-     lC = new Map,
-     oC = /(?:[[,:]|(?:^|[^=!<>])=)\s*(["'])([A-Z][a-z]+(?: [A-Z][a-z]+)+)\1(?=\s*(?:[,\]});]|\/\/|$))/gm;
-   for (const aC of CC.matchAll(oC)) {
-     const CC = aC[2],
-       oC = DC.has(CC) ? void 0 : this.suggestNames(CC);
-     null !== oC && void 0 !== oC && oC.isDecided && oC.isSure && lC.set(CC, oC.names[0])
-   }
-   return [...lC].map((CC => {
-     let [DC, lC] = CC;
-     return `"${DC}" isn't an item or block name, so giving or selling it fails. Did you mean "${lC}"?`
-   }))
- ... (152 more removed lines; see GitHub link above)
+   },
+   6115: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => fF,
+       h: () => xF
+     });
+     var HF = pF(6121),
+       oF = pF(344);
+     const vF = 120,
+       WF = 260,
+       tF = 1.15,
+       KF = 1.2,
+       zF = 2,
+       CF = 1.08,
+       qF = .8,
+       gF = .95,
+ ... (32 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9184-L9281` → after: `L22925-L22934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22925-L22934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22925-L22934) · [Before (L9184-L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9184-L9281)

```diff
- function jL(CC, DC) {
-   const lC = [],
-     oC = aC => {
-       jC().isCallExpression(aC) && aC.expression.getText(CC) === DC && lC.push(aC), jC().forEachChild(aC, oC)
-     };
-   return oC(CC), lC
- }
- const SL = /^"([^"]+)" isn't an item or block name\b.*Did you mean "([^"]+)"\?$/,
-   BL = /^"([^"]+)" isn't a block or item name, so comparing with it\b.*Did you mean "([^"]+)"\?$/,
-   sL = /^"([^"]+)" (?:is an item, not a block|isn't a block or item name, so comparing a block with it)\b.*Did you mean "([^"]+)"\?$/,
-   ZL = /^([\w$]+) can't use "([^"]+)" to stop anything\. Did you mean "([^"]+)"\?$/,
-   UL = /^Line \d+ calls ([\w$]+) without "api\.", so it throws there\. Did you mean (api\.[\w$]+)\?$/,
-   TL = /^Line \d+ uses "([\w$]+)", which is never set, so it throws there\. Did you mean "([\w$]+)"\?$/,
-   dL = /^Line \d+ uses "global", which World Code doesn't have\b/,
-   ML = /^([\w$.]+) has no setting called "([^"]+)"\. Did you mean "([^"]+)"\?$/,
-   IL = /^([\w$.]+) can't take null as [\w$]+ \(value (\d+)\): leave it out,/,
- ... (82 more removed lines; see GitHub link above)
+     function XF(FF) {
+       return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     }
+ 
+     function QF(FF) {
+       const jF = FF.replace(/[^\p{L}]/gu, "");
+       return jF.length >= 2 && jF === jF.toUpperCase() && jF !== jF.toLowerCase()
+     }
+ 
+     function mF(FF, jF) {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9283-L9303` → after: `L22936-L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22936-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22936-L22996) · [Before (L9283-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9283-L9303)

```diff
-       const oC = null === CC || void 0 === CC ? void 0 : CC.namedBindings;
-       return (null === CC || void 0 === CC || null === (lC = CC.name) || void 0 === lC ? void 0 : lC.text) === DC || void 0 !== oC && (jC().isNamespaceImport(oC) ? oC.name.text === DC : oC.elements.some((CC => CC.name.text === DC)))
-     })(CC.importClause)
-   })) : jC().isForStatement(CC) || jC().isForInStatement(CC) || jC().isForOfStatement(CC) ? oC(CC.initializer) : jC().isCatchClause(CC) && void 0 !== CC.variableDeclaration && lC(CC.variableDeclaration.name))
- }
- 
- function VL(CC, DC) {
-   return DC.reduce(((CC, DC) => {
-     if ("setting" === DC.kind) return function(CC, DC, lC, oC) {
-       const aC = Rl(CC).file,
-         PC = (CC, DC) => {
-           const lC = jC().isStringLiteral(CC) ? CC.getText(aC)[0] : "";
-           return {
-             from: CC.getStart(aC),
-             to: CC.getEnd(),
-             text: `${lC}${DC}${lC}`
- ... (5 more removed lines; see GitHub link above)
+       const iF = jF && (0, HF.l)(jF),
+         lF = null !== (pF = null === iF || void 0 === iF ? void 0 : iF.syllableMs) && void 0 !== pF ? pF : HF.d,
+         RF = function(FF) {
+           const jF = [];
+           for (const HF of (0, oF.ec)(FF))
+             if ("string" === typeof HF)
+               for (const FF of HF.split(/(\s+)/)) {
+                 if ("" === FF) continue;
+                 if (/^\s+$/.test(FF)) {
+                   jF.push({
+                     kind: "space",
+                     text: FF
+                   });
+                   continue
+                 }
+                 if (!DF.test(FF)) {
+ ... (45 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9305` → after: `L22998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR22998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L22998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L22998) · [Before (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9305)

```diff
-               name: aC
+               intonation: vF
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9307-L9382` → after: `L23000-L23010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23000-L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23000-L23010) · [Before (L9307-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9307-L9382)

```diff
-             if ((jC().isIdentifier(aC) || jC().isStringLiteral(aC)) && aC.text === lC) {
-               const KC = CC.parent.properties.some((CC => Bl(CC) === oC));
-               AC.push({
-                 edit: PC(aC, jC().isShorthandPropertyAssignment(CC) ? `${oC}: ${lC}` : oC),
-                 depth: DC,
-                 pb: KC
-               })
-             }
-           }
-           jC().isFunctionLike(CC) || jC().isCallExpression(CC) || jC().isNewExpression(CC) || jC().isTaggedTemplateExpression(CC) || jC().isPropertyAccessExpression(CC) || jC().isElementAccessExpression(CC) || jC().forEachChild(CC, (lC => {
-             KC(lC, DC + (jC().isPropertyAssignment(CC) ? 1 : 0))
-           }))
-         },
-         LC = jL(aC, DC);
-       for (const vC of LC)
-         for (const CC of vC.arguments) KC(CC, 0);
- ... (60 more removed lines; see GitHub link above)
+             let WF = RF > 0 ? -vF.declineSemitones * (ZF / RF) : 0;
+             WF += OF(`${XF(yF.text)}|${oF}`) * vF.variationSemitones;
+             const sF = Math.min(1, vF.variationSemitones);
+             let JF = iF.glideSemitones,
+               DF = 1;
+             pF && (WF += vF.exclaimLiftSemitones, DF *= tF), jF && ZF === RF && (WF += vF.questionRiseSemitones * (HF > 1 ? .5 + .5 * oF / (HF - 1) : 1), oF === HF - 1 && (JF = Math.abs(JF) + vF.questionRiseSemitones / 2)), FF && QF(yF.text) && (WF += zF * sF, DF *= KF), HF > 1 & … [truncated]
+               atMs: MF + oF * lF,
+               semitones: WF,
+               glideSemitones: JF,
+               durationMs: oF < HF - 1 ? Math.min(iF.durationMs, lF * gF) : iF.durationMs,
+               level: DF
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9385-L9586` → after: `L23013-L23027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23013-L23027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23013-L23027) · [Before (L9385-L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9385-L9586)

```diff
-           jC().forEachChild(CC, (CC => {
-             AC(CC, LC)
-           }))
-         };
-       return AC(aC, !1), Tl(CC, PC)
-     }(CC, lC, oC, "call" === aC);
-     if ("compared" === aC || "comparedBlock" === aC) {
-       const DC = `(["'])${function(CC){return CC.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(lC)}\\1`;
-       return ("comparedBlock" === aC ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${DC}`, `${DC}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${DC}`, `${DC}\\s*[!=]==?`, `\\bcase\\s+${DC}\\s*:`, `\\.includes\\(\\s*${DC}\\s*\\)`]).reduce(((CC, DC) => CC.replace(new RegExp(DC, "g"), … [truncated]
-     }
-     if (void 0 !== PC) {
-       return HC(CC).filter((CC => CC.name === PC && CC.topLevel)).reduceRight(((CC, DC) => CC.slice(0, DC.from) + JL(CC.slice(DC.from, DC.to), lC, oC) + CC.slice(DC.to)), CC)
-     }
-     return JL(CC, lC, oC)
-   }), CC)
- }
- ... (186 more removed lines; see GitHub link above)
+           MF += HF * lF + (sF.test(yF.text) ? WF : JF.test(yF.text) ? vF : 0)
+         }
+       }
+       return {
+         pieces: RF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
+           kind: "icon",
+           icon: FF.text,
+           delayMs: FF.delayMs
+         } : {
+           kind: "word",
+           text: FF.text,
+           delayMs: FF.delayMs
+         })),
+         blips: IF
+       }
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9588-L9596` → after: `L23029-L23031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23029-L23031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23029-L23031) · [Before (L9588-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9588-L9596)

```diff
-   }
-   close() {
-     return !!this.closePopup && (this.closePopup(), !0)
-   }
- }
- const av = {
-   keyId: "bloxd",
-   modelId: "superbotxd"
- };
+     var IF = pF(1314),
+       MF = pF(1389),
+       TF = pF(2226);
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L9598-L10243` → after: `L23033-L23044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23033-L23044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23033-L23044) · [Before (L9598-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L9598-L10243)

```diff
- function Pv(CC, DC) {
-   const lC = Array.from(CC.querySelectorAll(".WorldCodeAiModelGroup")),
-     oC = lC.findIndex((CC => CC.contains(DC)));
-   if (oC < 0) return !1;
-   const aC = CC.getBoundingClientRect(),
-     PC = DC => CC.scrollTop + DC.top - aC.top,
-     AC = PC(DC.getBoundingClientRect()) + DC.getBoundingClientRect().height,
-     KC = CC.scrollHeight - CC.clientHeight,
-     LC = lC.slice(0, oC + 1).map((CC => PC(CC.getBoundingClientRect()))).filter((CC => AC - CC <= aC.height + 1));
-   if (0 === LC.length) return !1;
-   const vC = LC.filter((CC => CC <= KC + 1)),
-     bC = vC.length > 0 ? Math.max(...vC) : Math.min(...LC);
-   return bC > KC && (CC.style.paddingBottom = (parseFloat(getComputedStyle(CC).paddingBottom) || 0) + bC - KC + "px"), CC.scrollTop = bC, !0
- }
- 
- function Av(CC) {
- ... (630 more removed lines; see GitHub link above)
+     function LF(FF) {
+       if ("string" === typeof FF) return FF;
+       const jF = MF.h.get().getCurrentLanguageCode();
+       return (0, IF.t)(jF, FF.translationKey, (0, IF.r)(FF.params, TF.e.shown))
+     }
+ 
+     function xF(FF) {
+       const jF = void 0 === FF.voice ? null : (0, HF.o)(FF.voice),
+         pF = jF && (0, HF.l)(jF);
+       return {
+         plan: mF(LF(FF.line), pF),
+         synth: pF
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10245-L10354` → after: `L23046-L23051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23046-L23051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23046-L23051) · [Before (L10245-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10245-L10354)

```diff
-     }), [aC]), "custom" === lC) return (0, AC.jsx)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: (0, AC.jsx)("p", {
-       className: "WorldCodeAiAiSettingsNote",
-       children: "Paste the key for that server, or leave it empty if it doesn't need one. It goes only to that server, never to Bloxd."
-     })
-   });
-   const LC = lC ? MA[lC] : null;
-   return (0, AC.jsxs)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: [(0, AC.jsxs)("ul", {
-       ref: KC,
-       id: "WorldCodeAiKeyExplainerLines",
-       className: "WorldCodeAiKeyExplainerLines",
-       children: [(0, AC.jsx)("li", {
-         children: LC ? `An API key works like a password for ${LC.shortName}'s AI (it isn't your ${LC.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
- ... (94 more removed lines; see GitHub link above)
+     }
+ 
+     function fF(FF) {
+       const jF = [];
+       let pF = [];
+       for (const [oF, vF] of FF.entries()) {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10356-L10507` → after: `L23053-L23105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23053-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23053-L23105) · [Before (L10356-L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10356-L10507)

```diff
-         if (!hC || !dC) return;
-         const DC = RK.addKey({
-           provider: hC,
-           key: jC(hC),
-           baseUrl: "custom" === hC && null !== (CC = FA(xC)) && void 0 !== CC ? CC : void 0,
-           models: dC
-         }, IC, null === LC || void 0 === LC ? void 0 : LC.id);
-         ("" !== sC.trim() || LC) && RK.renameKey(DC, sC), vC()
-       })() : (async () => {
-         const DC = qA(yC);
-         iC(DC), VC(null);
-         const lC = null !== hC && void 0 !== hC ? hC : tA(DC),
-           oC = jC(lC, DC);
-         if ("" === oC && "custom" !== lC) return void JC("Paste your key first.");
-         if (!lC) return void JC("Pick the company your key is from.");
-         const aC = "custom" === lC ? FA(xC) : null;
- ... (136 more removed lines; see GitHub link above)
+         "space" === vF.kind && (" " !== vF.text || "icon" !== (null === (HF = FF[oF + 1]) || void 0 === HF ? void 0 : HF.kind)) ? (pF.length > 0 && jF.push(pF), jF.push([vF]), pF = []) : pF.push(vF)
+       }
+       return pF.length > 0 && jF.push(pF), jF
+     }
+   },
+   39047: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => oF
+     });
+     const HF = [{
+       maxDist: 30,
+       timeBetweenSoftChecks: 1e3,
+       softUpdateDist: 2,
+       hardUpdateDist: 10
+     }, {
+       maxDist: 200,
+ ... (37 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10509-L10512` → after: `L23107-L23239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23107-L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23107-L23239) · [Before (L10509-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10509-L10512)

```diff
-         selected: CC.id === IC,
-         radioName: "WorldCodeAiAddKeyModelPick",
-         onSelect: () => {
-           eC(CC.id)
+         zF = await Promise.race([(async () => await oF.f.setItem(tF, pF) && oF.f.setItem(WF, vF))(), (0, HF.Z)(CF).then((() => !1))]);
+       zF || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
+       const qF = {
+         at: pF,
+         Wq: zF
+       };
+       oF.l.setItem(KF, qF)
+     }
+     async function gF() {
+       var FF;
+       const jF = oF.l.getItem(KF);
+       null !== jF && oF.l.removeItem(KF);
+       const pF = Date.now(),
+         HF = await oF.f.getItem(tF),
+         CF = null !== jF && pF - jF.at <= zF,
+         qF = null !== jF && HF === jF.at;
+ ... (117 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10514-L10546` → after: `L23241-L23285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23241-L23285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23241-L23285) · [Before (L10514-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10514-L10546)

```diff
-       }, CC.id))), (0, AC.jsx)("button", {
-         type: "button",
-         className: "WorldCodeAiKeyLearnMore",
-         onClick: () => {
-           TC(!0), GC()
-         },
-         children: "Type a model name yourself"
-       })]
-     }), dC && (0, AC.jsxs)("label", {
-       className: "WorldCodeAiAddKeyField",
-       children: [(0, AC.jsx)("span", {
-         children: "Name it (optional)"
-       }), (0, AC.jsx)("input", {
-         className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyName",
-         value: sC,
-         maxLength: 30,
- ... (17 more removed lines; see GitHub link above)
+         of vF.g) FF[jF] = !0;
+       return FF
+     }
+     let tF = WF();
+ 
+     function KF() {
+       oF.l.Hq("replayViewer|uiVisibilityChanged")
+     }
+ 
+     function zF() {
+       return tF
+     }
+ 
+     function CF(FF, jF) {
+       tF[FF] !== jF && (tF = {
+         ...tF,
+ ... (29 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10548-L10549` → after: `L23287-L23291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23287-L23291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23287-L23291) · [Before (L10548-L10549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10548-L10549)

```diff
-           null === (CC = fC.current) || void 0 === CC || null === (DC = CC.querySelector(".WorldCodeAiAddKeySave")) || void 0 === DC || DC.scrollIntoView({
-             block: "nearest"
+           jF.push({
+             kind: "customButton",
+             id: vF.id,
+             icon: vF.icon,
+             description: vF.description
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10552-L10653` → after: `L23294-L23318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23294-L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23294-L23318) · [Before (L10552-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10552-L10653)

```diff
-       }), (0, AC.jsx)("button", {
-         type: "submit",
-         className: "WorldCodeAiPrimaryButton WorldCodeAiAddKeySave",
-         disabled: qC,
-         children: qC ? HC ? "Testing the connection\u2026" : "Testing your key\u2026" : gC ? `Save and use ${gC.name}` : HC ? "Test connection" : "Test key"
-       })]
-     })]
-   })
- }
- var nv = lC(1312),
-   wv = lC(38943),
-   uv = lC(38939);
- 
- function jv(CC) {
-   let {
-     step: DC,
- ... (86 more removed lines; see GitHub link above)
+         return jF
+       },
+       vF = FF => FF.length >= 2,
+       WF = FF => "specialAction" !== FF.kind,
+       tF = (FF, jF) => {
+         if (null === FF || null === jF) return FF === jF;
+         if (FF.kind !== jF.kind) return !1;
+         switch (FF.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return FF.action === jF.action;
+           case "customButton":
+             return FF.id === jF.id && FF.icon === jF.icon;
+           case "touchButton":
+             return FF.label === jF.label
+ ... (9 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10655-L10662` → after: `L23320-L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23320-L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23320-L23402) · [Before (L10655-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10655-L10662)

```diff
-     const oC = null === (DC = yC.current) || void 0 === DC ? void 0 : DC.querySelector(".WorldCodeAiModelMenuList"),
-       aC = null === lC || void 0 === lC ? void 0 : lC.closest(".WorldCodeAiModelRow");
-     oC && aC && Sv(oC, aC);
-     const PC = () => {
-       oC && Bv(oC)
-     };
-     null === oC || void 0 === oC || oC.addEventListener("scroll", PC, {
-       passive: !0
+     var HF = pF(51),
+       oF = pF(23),
+       vF = pF(1659),
+       WF = pF(10276),
+       tF = pF(10289);
+     let KF = null;
+     const zF = () => KF,
+       CF = FF => {
+         (0, WF.k)(KF, FF) || (KF = FF, oF.l.Hq(tF.d, KF))
+       },
+       qF = () => {
+         const [FF, jF] = (0, HF.useState)(zF);
+         return (0, vF.h)(tF.d, jF), FF
+       };
+     let gF = !1;
+     const iF = FF => {
+ ... (67 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10665-L10666` → after: `L23419-L23423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23419-L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23419-L23423) · [Before (L10665-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10665-L10666)

```diff
-         var DC;
-         null !== (DC = QC.current) && void 0 !== DC && DC.contains(CC.target) || kC(!1)
+         zF = FF
+       },
+       qF = () => {
+         const FF = zF;
+         return zF = null, FF
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10669-L10691` → after: `L23438-L23439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23438-L23439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23438-L23439) · [Before (L10669-L10691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10669-L10691)

```diff
-         "Escape" === CC.key && (CC.stopPropagation(), CC.preventDefault(), bv.close() || iC())
-       };
-     return document.addEventListener("pointerdown", AC), document.addEventListener("keydown", KC, !0), () => {
-       null === oC || void 0 === oC || oC.removeEventListener("scroll", PC), document.removeEventListener("pointerdown", AC), document.removeEventListener("keydown", KC, !0)
-     }
-   }), [hC]);
-   const XC = aC && null !== vC,
-     RC = XC ? "Bot.xd (free) \xb7 once" : vC ? sv(vC) : cC ? uK : "Bot.xd (free)";
-   return (0, AC.jsxs)("div", {
-     ref: QC,
-     className: "WorldCodeAiModelChipRow",
-     onBlur: CC => {
-       var DC;
-       !hC || !CC.relatedTarget || null !== (DC = QC.current) && void 0 !== DC && DC.contains(CC.relatedTarget) || kC(!1)
-     },
-     children: [(0, AC.jsxs)("button", {
- ... (7 more removed lines; see GitHub link above)
+         var jF, pF;
+         return null !== (jF = null === (pF = oF.get(FF)) || void 0 === pF ? void 0 : pF.current) && void 0 !== jF ? jF : null
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10693-L10775` → after: `L23441-L23548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23441-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23441-L23548) · [Before (L10693-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10693-L10775)

```diff
-       children: [vC && !XC && "" !== vC.key && (0, AC.jsx)(mL, {}), (0, AC.jsx)("span", {
-         className: "WorldCodeAiModelChipName",
-         children: RC
-       }), (0, AC.jsx)("span", {
-         className: "WorldCodeAiModelChipCaret",
-         "aria-hidden": "true",
-         children: "\u25be"
-       })]
-     }), null !== lC && (0, AC.jsx)(jv, {
-       step: "aiEdits",
-       placement: "top",
-       children: (0, AC.jsx)("span", {
-         className: PC()("WorldCodeAiEditsTag", !lC && "WorldCodeAiEditsTag-off"),
-         title: `Allow AI to make edits to my code is ${lC?"on":"off"}, in AI settings`,
-         children: lC ? "Edits on" : "Edits off"
-       })
- ... (67 more removed lines; see GitHub link above)
+       WF = (FF, jF) => {
+         const pF = (0, HF.useRef)(jF);
+         pF.current = jF;
+         const vF = (0, HF.useRef)(null);
+         (0, HF.useEffect)((() => {
+           const jF = FF.current,
+             HF = vF.current;
+           jF !== HF && (HF && oF.get(HF) === pF && oF.delete(HF), vF.current = jF, jF && oF.set(jF, pF))
+         })), (0, HF.useEffect)((() => () => {
+           const FF = vF.current;
+           FF && oF.get(FF) === pF && oF.delete(FF), vF.current = null
+         }), [])
+       }
+   },
+   10364: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (92 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10777-L10843` → after: `L23550-L23730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23550-L23730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23550-L23730) · [Before (L10777-L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10777-L10843)

```diff
-       lC(null !== (DC = CC.error) && void 0 !== DC ? DC : new Error("IndexedDB transaction aborted"))
-     }
-   }))
- }
- var dv = lC(38976);
- const Mv = (0, oC.memo)((function(CC) {
-   let {
-     change: DC,
-     marked: lC
-   } = CC;
-   const aC = (0, oC.useMemo)((() => Pa(DC.before, DC.after)), [DC]),
-     KC = [];
-   for (let oC = 0; oC < aC.length; oC++) {
-     if ("same" !== aC[oC].kind) {
-       KC.push(aC[oC]);
-       continue
- ... (51 more removed lines; see GitHub link above)
+       return null === FF ? null : null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
+     }
+ 
+     function vF(FF, jF) {
+       return HF.set(FF, jF), () => {
+         HF.get(FF) === jF && HF.delete(FF)
+       }
+     }
+   },
+   38909: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => CF,
+       g: () => vF,
+       j: () => gF,
+       n: () => tF,
+       p: () => KF,
+ ... (165 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10845-L10846` → after: `L23732-L23740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23732-L23740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23732-L23740) · [Before (L10845-L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10845-L10846)

```diff
-       return oC.addEventListener("message", DC), () => {
-         oC.removeEventListener("message", DC)
+ 
+     function AF(FF, jF) {
+       return {
+         type: "record",
+         name: FF,
+         fields: [{
+           name: "x",
+           type: jF
+         }]
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L10849-L11090` → after: `L23743-L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23743-L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23743-L23758) · [Before (L10849-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L10849-L11090)

```diff
-   }
- }
- 
- function ev(CC) {
-   return Array.isArray(CC) && CC.every((CC => {
-     if ("object" !== typeof CC || null === CC || !("id" in CC) || !("at" in CC) || !("label" in CC) || !("files" in CC)) return !1;
-     const DC = CC.files;
-     return "object" === typeof DC && null !== DC && Object.values(DC).every((CC => "string" === typeof CC))
-   }))
- }
- 
- function qv(CC, DC) {
-   return DC ? function(CC, DC) {
-     if (!DC) return [...CC];
-     const lC = new Map;
-     for (const oC of [...DC, ...CC]) lC.set(oC.id, oC);
- ... (226 more removed lines; see GitHub link above)
+     const UF = {
+         type: "array",
+         items: {
+           type: "record",
+           name: "OtherEntityDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", AF(ZF, "boolean"), AF(yF, "int"), AF(JF, "double"), AF(RF, "string"), AF(DF, {
+               type: "array",
+               items: "string"
+             }), AF(hF, BF)]
+           }]
+         }
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11092-L11102` → after: `L23760-L23845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23760-L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23760-L23845) · [Before (L11092-L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11092-L11102)

```diff
-       children: [(0, AC.jsx)("input", {
-         className: "WorldCodeAiInput WorldCodeAiQuestionInput",
-         value: KC,
-         maxLength: lD,
-         placeholder: "Add a note about your game",
-         "aria-label": "Add a note about your game",
-         onChange: CC => {
-           LC(CC.target.value)
-         },
-         onKeyDown: CC => {
-           CC.stopPropagation()
+       eF = {
+         type: "array",
+         items: {
+           type: "record",
+           name: "EntityDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", AF(zF, "boolean"), AF(CF, "double"), AF(qF, "string"), AF(gF, EF), AF(iF, nF), AF(lF, UF), AF(sF, {
+               type: "map",
+               values: "string"
+             })]
+           }]
+         }
+ ... (70 more added lines; see GitHub link above)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11332-L11337` → after: `L23849-L23860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23849-L23860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23849-L23860) · [Before (L11332-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11332-L11337)

```diff
-         n: "\n",
-         t: "\t",
-         r: "\r",
-         "\\": "\\",
-         '"': '"',
-         "'": "'"
+         type: "array",
+         items: {
+           type: "record",
+           name: "EnvironmentDeltaEntry",
+           fields: [{
+             name: "i",
+             type: "int"
+           }, {
+             name: "v",
+             type: ["null", AF(IF, "string"), AF(MF, "double"), AF(TF, EF), AF(LF, "boolean")]
+           }]
+         }
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11339-L11343` → after: `L23862-L24200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L23862-L24200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L23862-L24200) · [Before (L11339-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11339-L11343)

```diff
-       PC = "u" === CC ? DC.slice(oC + 1, oC + 5) : "x" === CC ? DC.slice(oC + 1, oC + 3) : "";
-     if (CC in aC) lC += aC[CC];
-     else {
-       if ("" === PC || !/^[\da-f]+$/i.test(PC) || PC.length !== ("u" === CC ? 4 : 2)) return null;
-       lC += String.fromCharCode(parseInt(PC, 16)), oC += PC.length
+       kF = [{
+         name: "PZ",
+         type: "record",
+         fields: [{
+           name: "pos",
+           type: dF
+         }, {
+           name: "fromBlockId",
+           type: "int"
+         }, {
+           name: "toBlockId",
+           type: "int"
+         }, {
+           name: "fromBlockData",
+           type: ["null", "string"],
+           default: null
+ ... (323 more added lines; see GitHub link above)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11345-L11388` → after: `L24202-L24243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24202-L24243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24202-L24243) · [Before (L11345-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11345-L11388)

```diff
-   }
-   return lC
- }
- 
- function pv(CC) {
-   const DC = function(CC) {
-     zv.lastIndex = 0;
-     for (let DC = zv.exec(CC); DC; DC = zv.exec(CC))
-       if (!Yv(CC, DC.index)) return DC;
-     return null
-   }(CC);
-   if (!DC) return [];
-   const lC = function(CC, DC) {
-     const lC = [];
-     let oC = 0,
-       aC = DC;
- ... (28 more removed lines; see GitHub link above)
+     const jj = {
+       name: "editState",
+       type: {
+         type: "record",
+         name: "ReplayEditState",
+         fields: [{
+           name: "cameraKeyframes",
+           type: {
+             type: "array",
+             items: {
+               type: "record",
+               name: "ReplayCameraKeyframe",
+               fields: [{
+                 name: "Mq",
+                 type: "int"
+               }, {
+ ... (26 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11390-L11394` → after: `L24245-L24307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24245-L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24245-L24307) · [Before (L11390-L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11390-L11394)

```diff
-       if ('"' === DC || "'" === DC || "`" === DC) {
-         for (aC++; aC < CC.length && CC[aC] !== DC;) {
-           if ("\\" === CC[aC]) aC++;
-           else if ("\n" === CC[aC] && "`" !== DC) return null;
-           aC++
+     };
+     let pj;
+ 
+     function Hj(FF) {
+       if (9 === FF) return pj ??= (jF = [{
+         name: "meta",
+         type: {
+           type: "record",
+           name: "RecordingMeta",
+           fields: [{
+             name: "formatVersion",
+             type: "int"
+           }, {
+             name: "recordedAt",
+             type: "string"
+           }, {
+ ... (47 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11396-L11549` → after: `L24309-L24330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24309-L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24309-L24330) · [Before (L11396-L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11396-L11549)

```diff
-         if (aC >= CC.length) return null;
-         aC++, lC.push({
-           type: "`" === DC ? "template" : "string",
-           text: CC.slice(AC, aC),
-           start: AC,
-           end: aC
-         });
-         continue
-       }
-       const KC = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(CC.slice(aC, aC + 40));
-       if (KC && ("-" !== DC || ":" === (null === (PC = lC[lC.length - 1]) || void 0 === PC ? void 0 : PC.text))) {
-         aC += KC[0].length, lC.push({
-           type: "number",
-           text: KC[0],
-           start: AC,
-           end: aC
- ... (138 more removed lines; see GitHub link above)
+       }, {
+         name: "ticks",
+         type: {
+           type: "array",
+           items: {
+             type: "record",
+             name: "RecordingTick",
+             fields: Fj()
+           }
+         }
+       }, jj], tF().Type.forSchema({
+         type: "record",
+         name: "RecordingState",
+         fields: jF
+       }, {
+         iq: Object.create(null)
+ ... (6 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11551-L11708` → after: `L24332-L24335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24332-L24335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24332-L24335) · [Before (L11551-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11551-L11708)

```diff
-     DC.add(null !== (lC = null !== (oC = aC[1]) && void 0 !== oC ? oC : aC[2]) && void 0 !== lC ? lC : aC[3])
-   }
-   return DC
- }
- const Kb = new Map([
-     ["tick", ["second", "minute", "timer", "time", "every", "countdown", "wave", "always", "clock"]],
-     ["playerCommand", ["command", "/"]],
-     ["onPlayerJoin", ["join", "start", "welcome", "spawn", "enter", "arrive"]],
-     ["onPlayerLeave", ["leave", "left", "goodbye", "bye", "quit"]],
-     ["onPlayerChat", ["chat", "message", "say", "type"]],
-     ["onPlayerJump", ["jump"]],
-     ["onPlayerClick", ["click", "tap"]],
-     ["onPlayerAttack", ["attack", "hit", "swing"]],
-     ["onPlayerKilledOtherPlayer", ["kill", "elimination"]],
-     ["onPlayerDamagingOtherPlayer", ["hit", "damage", "pvp", "attack", "fight", "hurt"]],
-     ["onPlayerKilledMob", ["kill", "mob", "zombie"]],
- ... (142 more removed lines; see GitHub link above)
+     const gj = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, "=", ";", " ", 60, 16, 125, 4, 127, 126, !0, 15, 122, 128, !1, 2, 10, 5, 11, 9, 24, 1e3, "s=", "/"];
+ 
+     function ij(FF) {
+       return typeof Cp !== gj[5] && Cp ? (new Cp).decode(new qp(FF)) : typeof gp !== gj[5] && gp ? gp.from(FF).toString("utf-8") : sp(FF)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11710-L11746` → after: `L24337-L24341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24337-L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24337-L24341) · [Before (L11710-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11710-L11746)

```diff
-     oC.push({
-       removed: [],
-       added: lC[PC++].lines
-     })
-   }
-   const KC = [];
-   for (const LC of oC) {
-     const CC = KC[KC.length - 1],
-       DC = [...LC.removed, ...LC.added].every(rb);
-     CC && (DC || [...CC.removed, ...CC.added].every(rb)) ? KC[KC.length - 1] = {
-       removed: [...CC.removed, ...LC.removed],
-       added: [...CC.added, ...LC.added]
-     } : KC.push(LC)
-   }
-   return KC.every((CC => yb(CC.removed) && yb(CC.added))) ? KC : [CC]
- }
- ... (21 more removed lines; see GitHub link above)
+ 
+     function lj() {}
+ 
+     function sj() {
+       sj = function() {}
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11748-L11842` → after: `L24343-L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24343-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24343-L24390) · [Before (L11748-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11748-L11842)

```diff
-     let DC = Xb(CC);
-     if (1 === DC.length) {
-       let oC = PC + 1;
-       const aC = [];
-       for (; oC < lC.length; oC++) {
-         const CC = lC[oC];
-         if ("same" !== CC.kind || !/^[\s})\];,]+$/.test(CC.text)) break;
-         aC.push(CC.text)
-       }
-       const AC = aC.length > 0 ? Xb({
-         removed: [...CC.removed, ...aC],
-         added: [...CC.added, ...aC]
-       }) : DC;
-       AC.length > 1 && (DC = AC, PC = oC - 1)
-     }
-     for (const lC of DC) oC.push({
- ... (79 more removed lines; see GitHub link above)
+     var Zj, yj;
+     sj(Cj = {}, qj = ["18$oai(;!,IOcb@Ewfdu>eDv$z!_yLv$J4G=T", "%|DsWV.", "wuc#)(}mK_);NVn6MB`Z7qr+.bSsj}|}btD:AZ&H&", "qz{t=c5a1", 'W|<lW"ta27y3f["seS%"n%:+lEx~;xBmM.', "D|N*TWgrD#>cnxa>:SCqQ(`nAMw=R?5Q?:.0OUOAqnOC.@,6q0L1n!<V&", '~?%"JBdcEbf"$Ln$:zZq,Q.', "q0{s;Bgrb_vNAP.Ew$;0d … [truncated]
+       var FF, jF, pF, HF = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }];
+       sj(FF = void 0, jF = []);
+       try {
+         sj(FF = Object, jF[gj[11]]("".__proto__.constructor.name))
+       } catch (qp) {}
+       FF: for (pF = gj[0]; pF < HF[gj[4]]; pF++) try {
+ ... (32 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11844-L11896` → after: `L24392-L24441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24392-L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24392-L24441) · [Before (L11844-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11844-L11896)

```diff
-       const AC = function(CC, DC, lC) {
-           const oC = wb(CC.added),
-             aC = wb(CC.removed),
-             PC = oC.filter((CC => aC.includes(CC))),
-             AC = oC.filter((CC => !PC.includes(CC))),
-             KC = aC.filter((CC => !PC.includes(CC))),
-             LC = new Map([...nb(CC.removed), ...nb(CC.added)]),
-             vC = [...PC, ...AC].filter((CC => LC.has(CC))),
-             bC = (DC, lC) => {
-               return {
-                 names: DC,
-                 configKeys: DC.includes("CONFIG") ? (oC = CC.added, oC.flatMap((CC => {
-                   const DC = /^\s+(\w+)\s*:/.exec(CC);
-                   return DC ? [DC[1]] : []
-                 }))) : [],
-                 plainWords: DC.flatMap((CC => {
- ... (37 more removed lines; see GitHub link above)
+       const jF = gj[22],
+         pF = FF(110) + FF(111) + FF(112),
+         HF = [gj[0], gj[1], gj[32], gj[17]].map((FF => {
+           (function(FF) {
+             return typeof Cj[FF] === gj[5] ? Cj[FF] = function(FF) {
+               var jF, pF, HF, oF, vF, WF, tF;
+               for (sj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = gj[0], vF = gj[0], WF = -gj[1]), tF = gj[0]; tF < pF; tF++) {
+                 var KF = '0IEOKDmn<XZ[V$LTg)RW;%w|,NCF{/4=e"lHx#_@d&6a8?hGkzi7vU^cP(b2}]1M`s*:o+YfB9SQA>53~ujtr!Jpyq.'.indexOf(jF[tF]);
+                 if (KF !== -gj[1])
+                   if (WF < gj[0]) WF = KF;
+                   else {
+                     sj(WF += KF * gj[12], oF |= WF << vF, vF += (WF & gj[13]) > gj[14] ? gj[15] : gj[16]);
+                     do {
+                       sj(HF.push(oF & gj[3]), oF >>= gj[2], vF -= gj[2])
+                     } while (vF > gj[9]);
+                     WF = -gj[1]
+ ... (34 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11899-L11905` → after: `L24445-L24509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24445-L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24445-L24509) · [Before (L11899-L11905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11899-L11905)

```diff
-           const QC = [PC.length > 0 ? `changes ${ub(PC.map(hC))}` : "", AC.length > 0 ? `adds ${ub(AC.map(hC))}` : "", KC.length > 0 ? `takes out ${ub(KC.map(hC))}` : ""].filter(Boolean);
-           if (QC.length > 0) return {
-             named: Sb(QC.join(", ")),
-             codeNames: kC,
-             takesOut: KC,
-             isPlain: !1,
-             about: bC([], !1)
+           return jF >>> gj[0]
+         })),
+         oF = (FF, jF) => (function(FF) {
+           typeof Cj[FF] === gj[5] ? Cj[FF] = function(FF) {
+             var jF, pF, HF, oF, vF, WF, tF;
+             for (sj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = gj[0], vF = gj[0], WF = -gj[1]), tF = gj[0]; tF < pF; tF++) {
+               var KF = 'tSFXZpUNGPgsqLJeYrBiboTmadIlAEHnfkCVDhROMWKcjQ6?7+_,=5)u":;!<][/v^9#>w2`(3~$}xyz0|8*@4{1.%&'.indexOf(jF[tF]);
+               if (KF !== -gj[1])
+                 if (WF < gj[0]) WF = KF;
+                 else {
+                   sj(WF += KF * gj[12], oF |= WF << vF, vF += (WF & gj[13]) > gj[14] ? gj[15] : gj[16]);
+                   do {
+                     sj(HF.push(oF & gj[3]), oF >>= gj[2], vF -= gj[2])
+                   } while (vF > gj[9]);
+                   WF = -gj[1]
+                 }
+ ... (49 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11907-L11925` → after: `L24511-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24511-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24511-L24629) · [Before (L11907-L11925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11907-L11925)

```diff
-           const rC = DC.flatMap((CC => "same" === CC.kind ? [CC.text] : CC.added));
-           for (let yC = rC.length - 1; yC >= 0; yC--) {
-             const CC = rC[yC],
-               DC = /^\s/.test(CC) ? void 0 : Eb(CC);
-             if (!DC && "" !== CC.trim() && !/^\s/.test(CC) && !/^(?:\/\/|\/\*|\*)/.test(CC.trim())) break;
-             if (DC) {
-               const lC = xb(CC);
-               return lC ? (LC.set(DC, lC), {
-                 named: `${lC} \u2014 changed`,
-                 codeNames: [DC],
-                 takesOut: [],
-                 isPlain: !0,
-                 about: bC([DC], !1)
-               }) : {
-                 named: `Changes ${/\bfunction\b|=>/.test(CC)?`"${jb(DC)}"`:jb(DC)}`,
-                 codeNames: [DC],
- ... (3 more removed lines; see GitHub link above)
+           console.log(FF)
+         }();
+         const KF = new DataView(pF[tF(gj[29])], pF[tF(123) + tF(124)], zj),
+           zF = new Uint32Array(jF);
+         sj(zF[tF(gj[23])](HF), zF[tF(gj[23])](FF, gj[24]), zF[gj[15]] = KF[tF(gj[26]) + tF(gj[25])](gj[0], gj[27]), zF[gj[16]] = KF[tF(gj[26]) + tF(gj[25])](gj[24], gj[27]), zF[gj[28]] = KF[tF(gj[26]) + tF(gj[25])](gj[2], gj[27]));
+         const CF = new Uint32Array(jF),
+           qF = new Uint8Array(CF[tF(gj[29])]);
+         for (let gF = gj[0], iF = oF; gF < WF[tF(gj[30])]; gF += jF * gj[24], iF++) {
+           function lF(FF) {
+             var jF, pF, HF, oF, vF, WF, tF;
+             for (sj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = gj[0], vF = gj[0], WF = -gj[1]), tF = gj[0]; tF < pF; tF++) {
+               var KF = 'skj`aH*nT<OwcbmUGWZ;zI3pFLiY$J:]y%Rdt~Kh|x".5f6q?Sv=Qu/Vr+{24_EoPDM)eXg#}C,BA@N>&0(71^8[9!l'.indexOf(jF[tF]);
+               if (KF !== -gj[1])
+                 if (WF < gj[0]) WF = KF;
+                 else {
+                   sj(WF += KF * gj[12], oF |= WF << vF, vF += (WF & gj[13]) > gj[14] ? gj[15] : gj[16]);
+ ... (103 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L11929-L11934` → after: `L24635-L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24635-L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24635-L24674) · [Before (L11929-L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L11929-L11934)

```diff
-           return {
-             named: 0 === CC.added.length ? `Takes out lines from line ${lC}` : `Changes line ${lC}`,
-             codeNames: [],
-             takesOut: [],
-             isPlain: !1,
-             about: bC([], !1)
+           for (let bF = gj[0]; bF < jF; bF++) {
+             function OF() {
+               function FF(FF) {
+                 return typeof Cj[FF] === gj[5] ? Cj[FF] = function(FF) {
+                   var jF, pF, HF, oF, vF, WF, tF;
+                   for (sj(jF = "" + (FF || ""), pF = jF.length, HF = [], oF = gj[0], vF = gj[0], WF = -gj[1]), tF = gj[0]; tF < pF; tF++) {
+                     var KF = '>CsSZ&VU9T#xf}u61MFDX{YPizye<k%lL=Q2/)ndI$0(W+!qb3,j~pKOJN_HwhG.*Eavc[|B;5mt`^78"?Ao]gRr@4:'.indexOf(jF[tF]);
+                     if (KF !== -gj[1])
+                       if (WF < gj[0]) WF = KF;
+                       else {
+                         sj(WF += KF * gj[12], oF |= WF << vF, vF += (WF & gj[13]) > gj[14] ? gj[15] : gj[16]);
+                         do {
+                           sj(HF.push(oF & gj[3]), oF >>= gj[2], vF -= gj[2])
+                         } while (vF > gj[9]);
+                         WF = -gj[1]
+                       }
+ ... (24 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12003-L12066` → after: `L24678-L24682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24678-L24682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24678-L24682) · [Before (L12003-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12003-L12066)

```diff
-     })),
-     vC = CC => {
-       var DC, lC;
-       return `${null!==(DC=CC.also)&&void 0!==DC?DC:""}|${CC.label}|${null!==(lC=CC.detail)&&void 0!==lC?lC:""}`
-     };
-   return LC.map((CC => {
-     let {
-       line: DC,
-       ...lC
-     } = CC;
-     return LC.filter((CC => vC(CC) === vC(lC))).length > 1 ? {
-       ...lC,
-       label: `${lC.label} (line ${DC})`
-     } : lC
-   }))
- }
- ... (48 more removed lines; see GitHub link above)
+     })();
+     const Jj = ["b", 0, 1, "h", "c", 72, "i", 7, 141, "f", 179, 8, 255, "length", 228, 2, "a", "e", "undefined", void 0, 176, 3, 137, 63, 6, "fromCodePoint", 12, "push", 122, "g", 91, 5, 8191, 88, 13, 14, "d", 249, 92, 98, 214, 9, 170, 125, 206, 83, 54, 126, 160, 117, 225, 127, 1 … [truncated]
+ 
+     function Rj(...FF) {
+       return FF[Jj[13]] = Jj[2], typeof Cp !== Jj[18] && Cp ? (new Cp).decode(new qp(FF[Jj[1]])) : typeof gp !== Jj[18] && gp ? gp.from(FF[Jj[1]]).toString("utf-8") : sp(FF[Jj[1]])
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12068-L12098` → after: `L24684-L24699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24684-L24699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24684-L24699) · [Before (L12068-L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12068-L12098)

```diff
-   }
-   for (const PC of CC.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
-     const DC = Math.max(CC.lastIndexOf(".", PC.index), CC.lastIndexOf("\n", PC.index)) + 1,
-       AC = /[.!?](?=\s|$)|\n/.exec(CC.slice(PC.index)),
-       KC = CC.slice(DC, AC ? PC.index + AC.index : CC.length),
-       LC = oC.some((CC => PC.index < CC.at + CC.length && CC.at < PC.index + PC[0].length)),
-       vC = Mb.test(CC.slice(DC, PC.index));
-     db.has(PC[1]) || vC || lC(PC.index) || qb.test(KC) || LC || oC.push({
-       at: PC.index,
-       length: PC[0].length,
-       words: `will ${aC=PC[1],"has"===aC?"have":aC.endsWith("ies")?`${aC.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(aC)?aC.slice(0,-2):aC.slice(0,-1)}`
-     })
-   }
-   var aC;
-   return oC.sort(((CC, DC) => DC.at - CC.at)).reduce(((CC, DC) => CC.slice(0, DC.at) + DC.words + CC.slice(DC.at + DC.length)), CC)
- }
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Dj() {}
+ 
+     function hj() {
+       hj = function() {}
+     }
+     hj(Zj = {}, yj = ['wf*^C"6FA#Cm~>Sd6}U7L@p$oGGnbu$fsXTiu"D', "]Elxs1AYaV3sxI`8s:501%]Y5", "(}+E#x3jJ$tnSqJYT}7bEdj`eT}^DKebAu~^HK]a~", 'PL!E2U_|>3LqkqgYk"AM7xD', "C9|}%>2aN#M~{padmLCv1%}WeV}=5u", '?^oEDFtSDV~k|_d(Xp"wFP`S0ZknD', "E!i}vJ1v_76x{p~bfEu", "^mz`@kkHv<2LqL>!35+E{OV … [truncated]
+       hj(FF[Jj[13]] = Jj[1], FF[Jj[16]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], FF[Jj[14]] = Jj[19], FF[Jj[4]] = []);
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12100-L12135` → after: `L24701-L24713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24701-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24701-L24713) · [Before (L12100-L12135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12100-L12135)

```diff
-         const AC = await aC(DC, lC, CC);
-         var oC, PC;
-         if (bC(AC ? null : "Your code changed here. Look at it again."), AC) null === (oC = QC.current) || void 0 === oC || null === (PC = oC.scrollIntoView) || void 0 === PC || PC.call(oC, {
-           block: "nearest"
-         })
-       } finally {
-         kC(!1)
-       }
-     }
-   }, yC = () => {
-     if (null !== KC)
-       if ("number" === lC.kind) {
-         const CC = Number(KC.trim());
-         if ("" === KC.trim() || !Number.isFinite(CC)) return bC("That needs to be a number."), void LC(null);
-         rC(CC)
-       } else rC(KC)
- ... (20 more removed lines; see GitHub link above)
+         hj(FF[Jj[14]] = Object, FF[Jj[4]][Jj[27]]("".__proto__.constructor.name))
+       } catch (yj) {}
+       FF: for (FF[Jj[15]] = Jj[1]; FF[Jj[15]] < FF[Jj[16]][Jj[13]]; FF[Jj[15]]++) try {
+         for (FF[Jj[14]] = FF[Jj[16]][FF[Jj[15]]](), FF[Jj[17]] = Jj[1]; FF[Jj[17]] < FF[Jj[4]][Jj[13]]; FF[Jj[17]]++)
+           if (typeof FF[Jj[14]][FF[Jj[4]][FF[Jj[17]]]] === Jj[18]) continue FF;
+         return FF[Jj[14]]
+       } catch (yj) {}
+       return FF[Jj[14]] || this
+     }() || {}, Cp = zp.TextDecoder, qp = zp.Uint8Array, gp = zp.oq, ip = zp.String || String, lp = zp.Array || Array, sp = function(...FF) {
+       return hj(FF[Jj[13]] = Jj[1], FF[Jj[16]] = new lp(Jj[52]), FF[Jj[2]] = ip[Jj[25]] || ip.fromCharCode, FF[Jj[4]] = []),
+         function(...jF) {
+           for (hj(jF[Jj[13]] = Jj[2], jF[-Jj[22]] = Jj[19], jF[Jj[15]] = Jj[19], jF[Jj[21]] = jF[Jj[1]][Jj[13]], FF[Jj[4]][Jj[13]] = Jj[1]), jF[Jj[20]] = Jj[1]; jF[Jj[20]] < jF[Jj[21]];) hj(jF[Jj[15]] = jF[Jj[1]][jF[Jj[20]]++], jF[Jj[15]] <= Jj[51] ? jF[-Jj[22]] = jF[Jj[15]] : jF … [truncated]
+           return FF[Jj[4]].join("")
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12137-L12159` → after: `L24715-L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24715-L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24715-L24733) · [Before (L12137-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12137-L12159)

```diff
-       }), (0, AC.jsx)("span", {
-         children: lC.value ? "On" : "Off"
-       })]
-     }) : (0, AC.jsxs)("div", {
-       className: "WorldCodeAiSettingControl",
-       children: ["number" === lC.kind && (0, AC.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
-         "aria-label": `Less ${cC}`,
-         disabled: !aC,
-         onClick: () => {
-           rC(lC.value - Db(lC.value))
-         },
-         children: "\u2212"
-       }), (0, AC.jsx)("input", {
-         id: iC,
-         className: "WorldCodeAiInput WorldCodeAiSettingInput",
- ... (7 more removed lines; see GitHub link above)
+     }()), (() => {
+       function FF(...FF) {
+         return FF[Jj[13]] = Jj[2], typeof Zj[FF[Jj[1]]] === Jj[18] ? Zj[FF[Jj[1]]] = function(...FF) {
+           for (hj(FF[Jj[13]] = Jj[2], FF[Jj[16]] = 'CztZlAJDrRIUQMsEVKHgPLdhjqfcOYGkXBaSFWTn6o*e]2iNpmb}$u4@+w`!v>;x/^#_|.0~%<1?[9y{:",=()&3578', FF[Jj[0]] = "" + (FF[Jj[1]] || ""), FF[Jj[4]] = FF[Jj[0]].length, FF[-Jj[40]] = [], FF[Jj[39]] = Jj[1], FF[Jj[24]] = Jj[1], FF[Jj[38]] … [truncated]
+             if (FF[Jj[6]] = FF[Jj[16]].indexOf(FF[Jj[0]][FF[-Jj[37]]]), FF[Jj[6]] !== -Jj[2])
+               if (FF[Jj[38]] < Jj[1]) FF[Jj[38]] = FF[Jj[6]];
+               else {
+                 hj(FF[Jj[38]] += FF[Jj[6]] * Jj[30], FF[Jj[39]] |= FF[Jj[38]] << FF[Jj[24]], FF[Jj[24]] += (FF[Jj[38]] & Jj[32]) > Jj[33] ? Jj[34] : Jj[35]);
+                 do {
+                   hj(FF[-Jj[40]].push(FF[Jj[39]] & Jj[12]), FF[Jj[39]] >>= Jj[11], FF[Jj[24]] -= Jj[11])
+                 } while (FF[Jj[24]] > Jj[7]);
+                 FF[Jj[38]] = -Jj[2]
+               } return FF[Jj[38]] > -Jj[2] && FF[-Jj[40]].push((FF[Jj[39]] | FF[Jj[38]] << FF[Jj[24]]) & Jj[12]), Rj(FF[-Jj[40]])
+         }(yj[FF[Jj[1]]]) : Zj[FF[Jj[1]]]
+       } [][Jj[13]] = Jj[1];
+       const jF = Jj[41],
+ ... (3 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12161-L12163` → after: `L24735-L24819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24735-L24819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24735-L24819) · [Before (L12161-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12161-L12163)

```diff
-         onBlur: yC,
-         onKeyDown: CC => {
-           CC.stopPropagation(), "Enter" === CC.key ? yC() : "Escape" === CC.key && LC(null)
+         oF = FF => {
+           const jF = HF[FF];
+           if (!jF) {
+             function pF(...FF) {
+               for (hj(FF[Jj[13]] = Jj[2], FF[Jj[16]] = 'Cu5]=_^6?{4)v[~7DfkV&q!J/9FQwO:jBaI%x;MRh>3}rWylEY1pS#N`s,2gT@nPm$.X*U8HAdK|tzbo0("ceiGLZ+<', FF[Jj[42]] = "" + (FF[Jj[1]] || ""), FF[Jj[44]] = FF[Jj[42]].length, FF[Jj[36]] = [], FF[Jj[31]] = Jj[1], FF[Jj[9]] = Jj[1], FF[Jj … [truncated]
+                 if (FF[Jj[45]] = FF[Jj[16]].indexOf(FF[Jj[42]][FF[-Jj[43]]]), FF[Jj[45]] !== -Jj[2])
+                   if (FF[Jj[29]] < Jj[1]) FF[Jj[29]] = FF[Jj[45]];
+                   else {
+                     hj(FF[Jj[29]] += FF[Jj[45]] * Jj[30], FF[Jj[31]] |= FF[Jj[29]] << FF[Jj[9]], FF[Jj[9]] += (FF[Jj[29]] & Jj[32]) > Jj[33] ? Jj[34] : Jj[35]);
+                     do {
+                       hj(FF[Jj[36]].push(FF[Jj[31]] & Jj[12]), FF[Jj[31]] >>= Jj[11], FF[Jj[9]] -= Jj[11])
+                     } while (FF[Jj[9]] > Jj[7]);
+                     FF[Jj[29]] = -Jj[2]
+                   } return FF[Jj[29]] > -Jj[2] && FF[Jj[36]].push((FF[Jj[31]] | FF[Jj[29]] << FF[Jj[9]]) & Jj[12]), Rj(FF[Jj[36]])
+             }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12165-L12441` → after: `L24821-L24855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24821-L24855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24821-L24855) · [Before (L12165-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12165-L12441)

```diff
-       }), "number" === lC.kind && (0, AC.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
-         "aria-label": `More ${cC}`,
-         disabled: !aC,
-         onClick: () => {
-           rC(lC.value + Db(lC.value))
-         },
-         children: "+"
-       })]
-     }), vC && (0, AC.jsx)("span", {
-       className: "WorldCodeAiAboutError",
-       children: vC
-     }), PC && !vC && (0, AC.jsx)("span", {
-       className: "WorldCodeAiSettingDone",
-       children: "\u2713 Changed in your code"
-     })]
- ... (261 more removed lines; see GitHub link above)
+         jF[Jj[13]] = Jj[15];
+         const HF = crypto[FF(Jj[43]) + pF(Jj[47]) + pF(Jj[51])](new Uint8Array(zj)),
+           vF = oj[Jj[36]][pF(Jj[52]) + pF(129)](jF[Jj[2]], {
+             [pF(130)]: Jj[2]
+           });
+         Kj(oF(jF[Jj[1]]), HF, Jj[2], vF);
+         const WF = new Uint8Array(zj + vF[pF(131)]);
+         return hj(WF[pF(Jj[53])](HF), WF[pF(Jj[53])](vF, zj)), WF
+       }, tj = (...FF) => {
+         function jF(...FF) {
+           return FF[Jj[13]] = Jj[2], typeof Zj[FF[Jj[1]]] === Jj[18] ? Zj[FF[Jj[1]]] = function(...FF) {
+             for (hj(FF[Jj[13]] = Jj[2], FF[Jj[16]] = '1.{:v8x27#$|35_;>^4i%SXhRH[e!@M<U/AcVLmTKn]jk+BI=~uJPQyra"fW(6gC`o0pDEzY9)*l,bt}Fw&ZNGsOq?d', FF[Jj[54]] = "" + (FF[Jj[1]] || ""), FF[Jj[21]] = FF[Jj[54]].length, FF[Jj[17]] = [], FF[Jj[9]] = Jj[1], FF[Jj[56]] = Jj[1], FF[Jj[7 … [truncated]
+               if (FF[-Jj[55]] = FF[Jj[16]].indexOf(FF[Jj[54]][FF[Jj[11]]]), FF[-Jj[55]] !== -Jj[2])
+                 if (FF[Jj[7]] < Jj[1]) FF[Jj[7]] = FF[-Jj[55]];
+                 else {
+                   hj(FF[Jj[7]] += FF[-Jj[55]] * Jj[30], FF[Jj[9]] |= FF[Jj[7]] << FF[Jj[56]], FF[Jj[56]] += (FF[Jj[7]] & Jj[32]) > Jj[33] ? Jj[34] : Jj[35]);
+ ... (19 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12443-L12487` → after: `L24857-L24859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24857-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24857-L24859) · [Before (L12443-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12443-L12487)

```diff
-         })))
-       };
-     if (PC) return AC("sent"), void window.open(oC, "_blank", "noopener");
-     navigator.clipboard.writeText(DC).then((() => {
-       AC("copied")
-     }), (CC => {
-       console.error("Couldn't copy the ChatGPT prompt", CC), AC("notCopied")
-     }))
-   };
-   return (0, AC.jsxs)(AC.Fragment, {
-     children: [(0, AC.jsx)("button", {
-       className: "WorldCodeAiPrimaryButton",
-       ...(0, pb.getAnalyticsClickAttributes)({
-         id: "ai_helper.ask_chatgpt"
-       }),
-       onClick: () => {
- ... (29 more removed lines; see GitHub link above)
+ 
+           function tF(...FF) {
+             return FF[Jj[13]] = Jj[2], typeof Zj[FF[Jj[1]]] === Jj[18] ? Zj[FF[Jj[1]]] = WF(yj[FF[Jj[1]]]) : Zj[FF[Jj[1]]]
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12489-L12670` → after: `L24861-L24917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24861-L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24861-L24917) · [Before (L12489-L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12489-L12670)

```diff
-         }), (0, AC.jsx)(bC.k, {
-           className: "WorldCodeAiSend",
-           ariaLabel: "Use ChatGPT's answer",
-           analyticsClick: {
-             id: "ai_helper.use_chatgpt_answer"
-           },
-           disabled: "" === LC.trim(),
-           onClick: () => {
-             PC(LC, KC)
-           },
-           children: (0, AC.jsx)(hC.b, {
-             name: "arrow-up"
-           })
-         })]
-       })]
-     })]
- ... (166 more removed lines; see GitHub link above)
+ 
+           function KF(...FF) {
+             hj(FF[Jj[13]] = Jj[1], FF[Jj[61]] = function(...FF) {
+               for (hj(FF[Jj[13]] = Jj[2], FF[-Jj[28]] = Jj[1], FF[Jj[60]] = {}, FF[Jj[21]] = Jj[1], FF[Jj[36]] = Jj[1], FF[Jj[31]] = Jj[1], FF[Jj[59]] = FF[Jj[1]].length), FF[Jj[29]] = Jj[1]; FF[Jj[29]] < FF[Jj[59]]; FF[Jj[29]]++) {
+                 for (hj(FF[Jj[60]] = {}, FF[Jj[21]] = Jj[1], FF[Jj[36]] = Jj[2]), FF[Jj[3]] = FF[Jj[29]] + Jj[2]; FF[Jj[3]] < FF[Jj[59]]; FF[Jj[3]]++) FF[Jj[1]][FF[Jj[29]]].x !== FF[Jj[1]][FF[Jj[3]]].x || FF[Jj[1]][FF[Jj[29]]].y !== FF[Jj[1]][FF[Jj[3]]].y ? (FF[Jj[1]][FF[Jj[29]]] … [truncated]
+                 hj(FF[Jj[21]] += FF[Jj[36]], FF[-Jj[28]] = Math.max(FF[-Jj[28]], FF[Jj[21]]))
+               }
+               return FF[-Jj[28]]
+             }, console.log(FF[Jj[61]]))
+           }
+           throw tF(134) + Jj[17] in Dj && KF(), new Error(pF)
+         }
+         const HF = new Uint8Array(FF[Jj[2]][jF(Jj[62])](zj));
+         Kj(oF(FF[Jj[1]]), FF[Jj[2]][jF(Jj[62])](Jj[1], zj), Jj[2], HF);
+         const vF = new(oj[Jj[36]][jF(136) + Jj[17]])({
+           [jF(Jj[22])]: !0
+ ... (41 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12672-L12687` → after: `L24919-L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24919-L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24919-L24933) · [Before (L12672-L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12672-L12687)

```diff
-     const DC = AC.getLineAndCharacterOfPosition(vC.start).line,
-       lC = null !== (bC = null === (cC = CC.split("\n")[DC]) || void 0 === cC ? void 0 : cC.trim()) && void 0 !== bC ? bC : "",
-       oC = lC.length > 40 ? `${lC.slice(0,37)}...` : lC,
-       aC = jC().flattenDiagnosticMessageText(vC.messageText, " ").replace(/\.$/, "");
-     LC.add(`Line ${DC+1} stops all of this code from running: "${oC}" (${aC}).`)
-   }
-   const hC = new Set;
-   for (const tC of PC.languageService.getSemanticDiagnostics(aC)) {
-     var kC, QC, rC, yC, iC, XC, RC, EC, xC;
-     if (7027 === tC.code && void 0 !== tC.start) {
-       var nC, uC;
-       const DC = AC.getLineAndCharacterOfPosition(tC.start).line,
-         lC = null !== (nC = null === (uC = CC.split("\n")[DC]) || void 0 === uC ? void 0 : uC.trim()) && void 0 !== nC ? nC : "",
-         oC = lC.length > 40 ? `${lC.slice(0,37)}...` : lC;
-       LC.add(`Line ${DC+1} never runs: "${oC}" comes after a return, which ends the function first.`);
-       continue
+     const Qj = [137, 0, 1, "h", 3, "a", 9, 157, 78, 104, "d", 8, 255, "length", 131, 19, 194, "e", "undefined", void 0, 136, 4, 2, 96, 63, 6, "fromCodePoint", 7, 12, "push", 198, 174, 115, 230, "c", 179, 146, 91, 132, 11, 8191, 88, 13, 14, 241, 111, 48, 190, 127, 232, "b", 128, 1 … [truncated]
+ 
+     function mj(...FF) {
+       return FF[Qj[13]] = Qj[2], typeof Yj[FF[Qj[1]]] === Qj[18] ? Yj[FF[Qj[1]]] = function(...FF) {
+         for (Tj(FF[Qj[13]] = Qj[2], FF[Qj[5]] = 'f6UcMWZlKy{#=/R$NLp<`[eu9|2*YPzAo!SH_n~(b+@.8a>0XBivj:E}CI%wO1D]tk&mJ54F;GdV^g3"Tshr7q),xQ?', FF[-Qj[0]] = "" + (FF[Qj[1]] || ""), FF[Qj[4]] = FF[-Qj[0]].length, FF[Qj[10]] = [], FF[-Qj[8]] = Qj[1], FF[Qj[9]] = Qj[1], FF[Qj[7]] = - … [truncated]
+           if (FF[Qj[6]] = FF[Qj[5]].indexOf(FF[-Qj[0]][FF[Qj[3]]]), FF[Qj[6]] !== -Qj[2])
+             if (FF[Qj[7]] < Qj[1]) FF[Qj[7]] = FF[Qj[6]];
+             else {
+               Tj(FF[Qj[7]] += FF[Qj[6]] * Qj[37], FF[-Qj[8]] |= FF[Qj[7]] << FF[Qj[9]], FF[Qj[9]] += (FF[Qj[7]] & Qj[40]) > Qj[41] ? Qj[42] : Qj[43]);
+               do {
+                 Tj(FF[Qj[10]].push(FF[-Qj[8]] & Qj[12]), FF[-Qj[8]] >>= Qj[11], FF[Qj[9]] -= Qj[11])
+               } while (FF[Qj[9]] > Qj[27]);
+               FF[Qj[7]] = -Qj[2]
+             } return FF[Qj[7]] > -Qj[2] && FF[Qj[10]].push((FF[-Qj[8]] | FF[Qj[7]] << FF[Qj[9]]) & Qj[12]), Ij(FF[Qj[10]])
+       }(Xj[FF[Qj[1]]]) : Yj[FF[Qj[1]]]
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12689-L12723` → after: `L24935-L24937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24935-L24937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24935-L24937) · [Before (L12689-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12689-L12723)

```diff
-     if (nc.has(tC.code) && void 0 !== tC.start) {
-       var SC, BC;
-       const DC = tC.start + (null !== (SC = tC.length) && void 0 !== SC ? SC : 0),
-         lC = CC.slice(tC.start, DC),
-         oC = /^\s*\(/.test(CC.slice(DC)),
-         aC = new RegExp(`^${lC.replaceAll("$","\\$")}\\s*=[^=]`, "m").test(CC),
-         PC = CC.slice(0, tC.start),
-         KC = PC.lastIndexOf("/*") > PC.lastIndexOf("*/") || PC.slice(PC.lastIndexOf("\n")).includes("//"),
-         bC = new RegExp(`//\\s*(?:const|let|var)\\s+${lC.replaceAll("$","\\$")}\\b`).test(CC),
-         cC = new RegExp(`typeof\\s+${lC.replaceAll("$","\\$")}\\b`).test(CC);
-       if (wc.has(lC) || hC.has(lC) || oC || aC || KC || bC || cC || vC || Uc(Bc(AC, tC.start, DC))) continue;
-       hC.add(lC);
-       const kC = AC.getLineAndCharacterOfPosition(tC.start).line,
-         QC = null === (BC = /Did you mean '([\w$]+)'\?/.exec(jC().flattenDiagnosticMessageText(tC.messageText, " "))) || void 0 === BC ? void 0 : BC[1];
-       LC.add(QC ? `Line ${kC+1} uses "${lC}", which is never set, so it throws there. Did you mean "${QC}"?` : `Line ${kC+1} uses "${lC}", which isn't set there, so it throws when that line runs.`);
-       continue
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Ij(...FF) {
+       return FF[Qj[13]] = Qj[2], typeof Cp !== Qj[18] && Cp ? (new Cp).decode(new qp(FF[Qj[1]])) : typeof gp !== Qj[18] && gp ? gp.from(FF[Qj[1]]).toString("utf-8") : sp(FF[Qj[1]])
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12725-L12744` → after: `L24939-L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24939-L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24939-L24968) · [Before (L12725-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12725-L12744)

```diff
-     if (2353 === tC.code) {
-       var TC, dC, MC;
-       const CC = aC && jC().findAncestor(aC, jC().isObjectLiteralExpression),
-         lC = CC ? KC.getContextualType(CC) : void 0,
-         oC = lC && KC.getNonNullableType(lC),
-         AC = [...new Set((null !== oC && void 0 !== oC && oC.isUnion() ? oC.types : oC ? [oC] : []).flatMap((CC => !KC.isArrayType(CC) && CC.flags & (jC().TypeFlags.Object | jC().TypeFlags.Intersection) ? KC.getPropertiesOfType(CC).map((CC => CC.name)) : [])))],
-         vC = (null !== (TC = null === CC || void 0 === CC ? void 0 : CC.properties) && void 0 !== TC ? TC : []).flatMap((CC => CC.name && (jC().isIdentifier(CC.name) || jC().isStringLiteral(CC.name)) ? [{
-           name: CC.name.text,
-           property: CC
-         }] : [])),
-         bC = null !== (dC = null === (MC = DC.match(/'([^']*)' does not exist/)) || void 0 === MC ? void 0 : MC[1]) && void 0 !== dC ? dC : FC,
-         cC = vC.filter((CC => CC.name === bC || AC.length > 0 && !AC.includes(CC.name))),
-         hC = cC.length > 0 ? cC : [{
-           name: bC,
-           property: void 0
-         }],
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Mj() {}
+ 
+     function Tj() {
+       Tj = function() {}
+     }
+     Tj(Yj = {}, Xj = ['I2KZ9rOJ]]p;nX1PNp]yT~L|{wiH(4F~1FNEtSy|"CC#qM', "(E6Vdi`_8DeAyOZpBn~}6Xt>fIMZGO+|iXf*PHM%{k44<2YPYJU", "ak}ZssJz3pmCM({~L6", "EEi:3d[:tpKNRs*+qY(ME({j7tC#7F+|JD{*HHnsB$H^P;F<aDO:XhvHB]|c6", "L]l3U)89>pCoIO;pdJ3MSbbU", 'Icio@Jy:S$J|c2Kn=]*of"i%ZtO#%s.(?a7ln … [truncated]
+       Tj(FF[Qj[13]] = Qj[1], FF[-Qj[16]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], FF[-Qj[14]] = Qj[19], FF[-Qj[15]] = []);
+ ... (14 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12746-L12766` → after: `L24970-L24981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24970-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24970-L24981) · [Before (L12746-L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12746-L12766)

```diff
-         of hC) {
-         const CC = (0, wC.d)(lL, DC),
-           lC = void 0 !== CC && AC.includes(CC) && !vC.some((lC => lC.name === CC || lC.name !== DC && (0, wC.d)(lL, lC.name) === CC));
-         let oC;
-         void 0 !== aC && KC.getTypeAtLocation(aC).getCallSignatures().length > 0 || AC.includes(DC) || (oC = lC ? `"${CC}"` : Zc(DC, AC)), LC.add(`${PC} has no setting called "${DC}".${oC?` Did you mean ${oC}?`:kC}`)
-       }
-       continue
-     }
-     const JC = null !== (QC = null === bC || void 0 === bC ? void 0 : bC.initializer) && void 0 !== QC ? QC : aC,
-       OC = JC && jC().isExpression(JC) ? KC.getContextualType(JC) : void 0;
-     if (JC && oo(JC, OC, AC, KC)) continue;
-     const VC = (null !== (qC = OC) && void 0 !== qC && qC.isUnion() ? qC.types : qC ? [qC] : []).filter((CC => CC.isStringLiteral())).map((CC => CC.value)),
-       HC = DC.includes("keyof ") ? "setting" : "name",
-       WC = null !== (rC = null === JC || void 0 === JC ? void 0 : JC.getText(AC)) && void 0 !== rC ? rC : cC,
-       mC = VC.length > 0 ? null === (yC = /^CONFIG\.([\w$]+)$/.exec(WC)) || void 0 === yC ? void 0 : yC[1] : void 0;
-     if (void 0 !== mC) {
- ... (5 more removed lines; see GitHub link above)
+     }()), mj(Qj[32]) in Mj && function(...FF) {
+       function jF(...FF) {
+         for (Tj(FF[Qj[13]] = Qj[2], FF[-Qj[32]] = 'uv;=:}|@z05?OHhbLU`E_31S&mpl>Dq,*)k$rwFanVCNMW(sG~#y^6jXYI4Q9Rtc/o"dP[eTK!7]gZB{JxfA+28%.i<', FF[Qj[33]] = "" + (FF[Qj[1]] || ""), FF[Qj[34]] = FF[Qj[33]].length, FF[Qj[21]] = [], FF[Qj[38]] = Qj[1], FF[-Qj[39]] = Qj[1], FF[-Qj[3 … [truncated]
+           if (FF[-Qj[35]] = FF[-Qj[32]].indexOf(FF[Qj[33]][FF[Qj[11]]]), FF[-Qj[35]] !== -Qj[2])
+             if (FF[-Qj[36]] < Qj[1]) FF[-Qj[36]] = FF[-Qj[35]];
+             else {
+               Tj(FF[-Qj[36]] += FF[-Qj[35]] * Qj[37], FF[Qj[38]] |= FF[-Qj[36]] << FF[-Qj[39]], FF[-Qj[39]] += (FF[-Qj[36]] & Qj[40]) > Qj[41] ? Qj[42] : Qj[43]);
+               do {
+                 Tj(FF[Qj[21]].push(FF[Qj[38]] & Qj[12]), FF[Qj[38]] >>= Qj[11], FF[-Qj[39]] -= Qj[11])
+               } while (FF[-Qj[39]] > Qj[27]);
+               FF[-Qj[36]] = -Qj[2]
+             } return FF[-Qj[36]] > -Qj[2] && FF[Qj[21]].push((FF[Qj[38]] | FF[-Qj[36]] << FF[-Qj[39]]) & Qj[12]), Ij(FF[Qj[21]])
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12768-L12883` → after: `L24983-L24985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24983-L24985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24983-L24985) · [Before (L12768-L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12768-L12883)

```diff
-       continue
-     }
-     if (OC && JC && Yl(KC, KC.getTypeAtLocation(JC), OC)) continue;
-     if (VC.length > 0) {
-       const CC = JC && jC().isStringLiteral(JC) ? JC : void 0,
-         DC = CC ? Zc(CC.text, VC) : void 0,
-         lC = CC && !bC ? `${PC} has no ${HC} called ${eC=FC,eC.startsWith('"')?eC:`"${eC}"`}.` : `${PC} can't take ${FC} there.`;
-       LC.add(`${lC}${DC?` Did you mean ${DC}?`:" Check Show Docs for what it takes."}`);
-       continue
-     }
-     const fC = null === (iC = /Property '([\w$]+)' is missing in type/.exec(DC)) || void 0 === iC ? void 0 : iC[1];
-     if (void 0 !== fC && OC && JC && jC().isObjectLiteralExpression(JC)) {
-       LC.add(`${PC} needs ${fC} in ${FC}: it takes ${zl(KC,OC)}.`);
-       continue
-     }
-     if (OC && JC && gl(KC.getTypeAtLocation(JC))) {
- ... (100 more removed lines; see GitHub link above)
+ 
+       function pF(...FF) {
+         return FF[Qj[13]] = Qj[2], typeof Yj[FF[Qj[1]]] === Qj[18] ? Yj[FF[Qj[1]]] = jF(Xj[FF[Qj[1]]]) : Yj[FF[Qj[1]]]
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12885-L12934` → after: `L24987-L25039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L24987-L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L24987-L25039) · [Before (L12885-L12934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12885-L12934)

```diff
-       jC().forEachChild(CC, AC)
-     };
-   AC(DC);
-   const KC = new Set;
-   return PC.flatMap((CC => {
-     if (aC.has(CC.name) || KC.has(CC.name)) return [];
-     KC.add(CC.name);
-     return [`Line ${DC.getLineAndCharacterOfPosition(CC.at).line+1} uses "CONFIG.${CC.name}", but CONFIG has no ${CC.name}, so it is undefined there. Add ${CC.name} to CONFIG.`]
-   }))
- }
- 
- function Oc(CC, DC) {
-   var lC;
-   const oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] && !(void 0 !== DC.path && (0, rC.f)(DC.path)),
-     aC = !0 === (null === (lC = DC.path) || void 0 === lC ? void 0 : lC.endsWith(".ts")),
-     PC = DC => [...CC.codeWarnings(DC, oC), ...Tc(DC, oC, aC), ...Mc(DC), ...Jc(DC)],
- ... (34 more removed lines; see GitHub link above)
+       FF[Qj[13]] = Qj[1], Tj(FF[Qj[5]] = pF(116) + pF(117) + pF(118), FF[Qj[2]] = pF(119) + pF(120) + pF(121) + "?", FF[-Qj[44]] = pF(122) + pF(123) + pF(124) + pF(125) + pF(126), FF[Qj[5]].match(FF[Qj[2]] + FF[-Qj[44]]))
+     }(), mj(Qj[51]) + "w" in Mj && (module.exports = async (FF = (...FF) => {
+       function jF(...FF) {
+         for (Tj(FF[Qj[13]] = Qj[2], FF[Qj[5]] = 'O%XPLA5<ywRm>8+*p)NQ4e0Bl=r1KxogC^W93aU|d`qY@DvEhS"kzJ_IF,~j&Gb$]n!.H:M{V(Z[f2u#Tit};7c6?/s', FF[Qj[22]] = "" + (FF[Qj[1]] || ""), FF[Qj[52]] = FF[Qj[22]].length, FF[Qj[21]] = [], FF[Qj[17]] = Qj[1], FF[Qj[25]] = Qj[1], FF[Qj[54]]  … [truncated]
+           if (FF[Qj[53]] = FF[Qj[5]].indexOf(FF[Qj[22]][FF[Qj[11]]]), FF[Qj[53]] !== -Qj[2])
+             if (FF[Qj[54]] < Qj[1]) FF[Qj[54]] = FF[Qj[53]];
+             else {
+               Tj(FF[Qj[54]] += FF[Qj[53]] * Qj[37], FF[Qj[17]] |= FF[Qj[54]] << FF[Qj[25]], FF[Qj[25]] += (FF[Qj[54]] & Qj[40]) > Qj[41] ? Qj[42] : Qj[43]);
+               do {
+                 Tj(FF[Qj[21]].push(FF[Qj[17]] & Qj[12]), FF[Qj[17]] >>= Qj[11], FF[Qj[25]] -= Qj[11])
+               } while (FF[Qj[25]] > Qj[27]);
+               FF[Qj[54]] = -Qj[2]
+             } return FF[Qj[54]] > -Qj[2] && FF[Qj[21]].push((FF[Qj[17]] | FF[Qj[54]] << FF[Qj[25]]) & Qj[12]), Ij(FF[Qj[21]])
+       }
+ 
+       function pF(...FF) {
+ ... (37 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12936-L12944` → after: `L25041-L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25041-L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25041-L25043) · [Before (L12936-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12936-L12944)

```diff
-       })).catch((CC => {
-         throw oC = null, CC
-       })), oC),
-       PC = async CC => {
-         try {
-           return (await aC()).transaction(Uv, CC)
-         } catch (DC) {
-           if ("indexedDB" !== lC) throw DC;
-           return oC = null, (await aC()).transaction(Uv, CC)
+ 
+         function oF(...FF) {
+           return FF[Qj[13]] = Qj[2], typeof Yj[FF[Qj[1]]] === Qj[18] ? Yj[FF[Qj[1]]] = HF(Xj[FF[Qj[1]]]) : Yj[FF[Qj[1]]]
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12946-L12950` → after: `L25045-L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25045-L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25045-L25080) · [Before (L12946-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12946-L12950)

```diff
-       }, AC = async () => {
-         if ("unknown" === lC) try {
-           await aC(), lC = "indexedDB"
-         } catch {
-           lC = "fallback"
+         return pF === await FF() ? oF(133) + "l)" : ""
+       })(), Qj[68]
+     }), Oj = (...FF) => {
+       function jF(...FF) {
+         return FF[Qj[13]] = Qj[2], typeof Yj[FF[Qj[1]]] === Qj[18] ? Yj[FF[Qj[1]]] = function(...FF) {
+           for (Tj(FF[Qj[13]] = Qj[2], FF[Qj[61]] = '^:.]7%?dOm*~xJ>64`gA"wf)=W(#LnbC@aIevEp<utlQzqr&GYV[|D$B2yZM1+!0/HK3}5i_Tjk,c8h{XPUoR9SF;Ns', FF[Qj[50]] = "" + (FF[Qj[1]] || ""), FF[Qj[4]] = FF[Qj[50]].length, FF[Qj[21]] = [], FF[-Qj[62]] = Qj[1], FF[-Qj[63]] = Qj[1], FF[Qj[2 … [truncated]
+             if (FF[Qj[6]] = FF[Qj[61]].indexOf(FF[Qj[50]][FF[Qj[11]]]), FF[Qj[6]] !== -Qj[2])
+               if (FF[Qj[27]] < Qj[1]) FF[Qj[27]] = FF[Qj[6]];
+               else {
+                 Tj(FF[Qj[27]] += FF[Qj[6]] * Qj[37], FF[-Qj[62]] |= FF[Qj[27]] << FF[-Qj[63]], FF[-Qj[63]] += (FF[Qj[27]] & Qj[40]) > Qj[41] ? Qj[42] : Qj[43]);
+                 do {
+                   Tj(FF[Qj[21]].push(FF[-Qj[62]] & Qj[12]), FF[-Qj[62]] >>= Qj[11], FF[-Qj[63]] -= Qj[11])
+                 } while (FF[-Qj[63]] > Qj[27]);
+                 FF[Qj[27]] = -Qj[2]
+               } return FF[Qj[27]] > -Qj[2] && FF[Qj[21]].push((FF[-Qj[62]] | FF[Qj[27]] << FF[-Qj[63]]) & Qj[12]), Ij(FF[Qj[21]])
+         }(Xj[FF[Qj[1]]]) : Yj[FF[Qj[1]]]
+ ... (20 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12952-L12970` → after: `L25082-L25084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25082-L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25082-L25084) · [Before (L12952-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12952-L12970)

```diff
-         return "indexedDB" === lC
-       };
-     return {
-       getItem: async DC => {
-         if (!await AC()) return CC.getItem(DC);
-         const lC = await (async CC => {
-           const DC = await PC("readonly"),
-             lC = DC.objectStore(Uv).get(CC);
-           return await Tv(DC), lC.result
-         })(DC);
-         return void 0 === lC ? CC.getItem(DC) : lC
-       },
-       setItem: async (DC, lC) => {
-         if (!await AC()) return CC.setItem(DC, lC);
-         try {
-           const CC = await PC("readwrite");
- ... (3 more removed lines; see GitHub link above)
+ 
+         function zF(...FF) {
+           return FF[Qj[13]] = Qj[2], typeof Yj[FF[Qj[1]]] === Qj[18] ? Yj[FF[Qj[1]]] = KF(Xj[FF[Qj[1]]]) : Yj[FF[Qj[1]]]
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L12972-L13062` → after: `L25086-L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25086-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25086-L25105) · [Before (L12972-L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L12972-L13062)

```diff
-       },
-       update: async (DC, lC) => {
-         if (!await AC()) throw new Error("No IndexedDB: read and write localforage instead");
-         const oC = await CC.getItem(DC).catch((() => null)),
-           aC = await PC("readwrite"),
-           KC = aC.objectStore(Uv);
-         let LC;
-         const vC = KC.get(DC);
-         return vC.onsuccess = () => {
-           LC = lC(void 0 === vC.result ? oC : vC.result), KC.put(LC, DC)
-         }, await Tv(aC), LC
-       }
-     }
-   }(KA.h),
-   Gc = new class {
-     constructor(CC, DC) {
- ... (75 more removed lines; see GitHub link above)
+ 
+         function CF(...FF) {
+           var jF;
+           Tj(FF[Qj[13]] = Qj[1], jF = function(...FF) {
+             Tj(FF[Qj[13]] = Qj[2], this.Nq = FF[Qj[1]], this.length = Qj[1], this.map = {}, this.head = Qj[67], this.tail = Qj[67])
+           }, jF.prototype.get = function(...FF) {
+             var jF;
+             return Tj(FF[Qj[13]] = Qj[2], jF = this.map[FF[Qj[1]]]), jF ? (this.remove(jF), this.insert(jF.key, jF.val), jF.val) : -Qj[2]
+           }, jF.prototype.put = function(...FF) {
+             Tj(FF[Qj[13]] = Qj[22], this.map[FF[Qj[1]]] ? (this.remove(this.map[FF[Qj[1]]]), this.insert(FF[Qj[1]], FF[Qj[2]])) : this.length === this.Nq ? (this.remove(this.head), this.insert(FF[Qj[1]], FF[Qj[2]])) : (this.insert(FF[Qj[1]], FF[Qj[2]]), this.length++))
+           }, jF.prototype.remove = function(FF) {
+             var jF, pF = FF.prev;
+             (jF = FF.next) && (jF.prev = pF), pF && (pF.next = jF), this.head === FF && (this.head = jF), this.tail === FF && (this.tail = pF), delete this.map[FF.key]
+           }, jF.prototype.insert = function(...FF) {
+             Tj(FF[Qj[13]] = Qj[22], FF[Qj[5]] = new List(FF[Qj[1]], FF[Qj[2]]), this.tail ? (this.tail.next = FF[Qj[5]], FF[Qj[5]].prev = this.tail, this.tail = FF[Qj[5]]) : (this.tail = FF[Qj[5]], this.head = FF[Qj[5]]), this.map[FF[Qj[1]]] = FF[Qj[5]])
+           }, console.log(jF))
+ ... (4 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13064-L13065` → after: `L25107-L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25107-L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25107-L25110) · [Before (L13064-L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13064-L13065)

```diff
-       } catch {}
-       const lC = DC(await this.read(CC));
+       }
+       const oF = pF[jF(145)](Qj[21]),
+         WF = vj(HF) ? tj(HF, oF) : oF,
+         tF = vF[Qj[64]][jF(Qj[36])](WF[jF(147)], WF[jF(Qj[20]) + jF(Qj[0])], WF[jF(Qj[65]) + jF(Qj[66])]);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13067-L13068` → after: `L25112-L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25112-L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25112-L25114) · [Before (L13067-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13067-L13068)

```diff
-         snapshots: lC,
-         isSaved: await this.store.setItem(this.storeKey(CC), lC).catch((() => !1))
+         [jF(148) + jF(149)]: Qj[68],
+         [Qj[69]]: HF,
+         [jF(150) + jF(151)]: tF
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13071-L13098` → after: `L25123-L25125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25123-L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25123-L25125) · [Before (L13071-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13071-L13098)

```diff
-     read(CC) {
-       return this.store.getItem(this.storeKey(CC)).then((CC => ev(CC) ? CC : null)).catch((() => null))
-     }
-     load(CC) {
-       let DC = this.pb.get(CC);
-       return DC || (DC = this.store.getItem(this.storeKey(CC)).then((CC => ev(CC) ? CC : [])).catch((() => [])), this.pb.set(CC, DC)), DC
-     }
-     storeKey(CC) {
-       return `worldCodeAiHistory:${CC}`
-     }
-   }(fc, Iv("bloxd-worldCodeAiHistory")),
-   gc = new class {
-     constructor(CC, DC) {
-       this.store = CC, this.signal = DC, this.pb = new Map
-     }
-     watch(CC, DC) {
- ... (12 more removed lines; see GitHub link above)
+ 
+     function aj(FF) {
+       return Array.from(FF)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13100-L13101` → after: `L25127-L25133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25127-L25133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25127-L25133) · [Before (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13100-L13101)

```diff
-     add(CC, DC) {
-       return this.update(CC, (CC => CC.includes(DC) || CC.length >= 8 ? CC : [...CC, DC]))
+ 
+     function Vj(FF, jF) {
+       return {
+         [FF]: {
+           x: jF
+         }
+       }
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13103-L13104` → after: `L25135-L25141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25135-L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25135-L25141) · [Before (L13103-L13104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13103-L13104)

```diff
-     remove(CC, DC) {
-       return this.update(CC, (CC => CC.filter((CC => CC !== DC))))
+ 
+     function Ej(FF) {
+       if (null === FF || "object" !== typeof FF || Array.isArray(FF)) return FF;
+       const jF = Object.keys(FF);
+       if (1 !== jF.length) return FF;
+       const pF = FF[jF[0]];
+       return null !== pF && "object" === typeof pF && !Array.isArray(pF) && "x" in pF ? pF.x : FF
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13106-L13118` → after: `L25143-L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25143-L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25143-L25145) · [Before (L13106-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13106-L13118)

```diff
-     async update(CC, DC) {
-       var lC;
-       const oC = this.load(CC).then((async lC => {
-         var oC;
-         if (this.store.update) try {
-           return await this.store.update(this.storeKey(CC), (CC => DC(bD(CC) ? CC.slice(0, 8) : lC)))
-         } catch {}
-         const aC = DC(null !== (oC = await this.read(CC)) && void 0 !== oC ? oC : lC);
-         return await this.store.setItem(this.storeKey(CC), aC).catch((() => !1)), aC
-       }));
-       this.pb.set(CC, oC);
-       const aC = await oC;
-       return null === (lC = this.signal) || void 0 === lC || lC.post(CC), aC
+ 
+     function dj(FF, jF) {
+       return void 0 === jF ? null : KF.has(FF) ? null === jF ? null : JSON.stringify(jF) : jF
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13120-L13121` → after: `L25147-L25149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25147-L25149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25147-L25149) · [Before (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13120-L13121)

```diff
-     read(CC) {
-       return this.store.getItem(this.storeKey(CC)).then((CC => bD(CC) ? CC.slice(0, 8) : null)).catch((() => null))
+ 
+     function nj(FF, jF) {
+       return null === jF && KF.has(FF) ? null : "string" === typeof jF && KF.has(FF) ? JSON.parse(jF) : jF
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13123-L13125` → after: `L25151-L25153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25151-L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25151-L25153) · [Before (L13123-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13123-L13125)

```diff
-     load(CC) {
-       let DC = this.pb.get(CC);
-       return DC || (DC = this.read(CC).then((CC => null !== CC && void 0 !== CC ? CC : [])), this.pb.set(CC, DC)), DC
+ 
+     function Bj(FF, jF, pF) {
+       return (0, oF.P)(pF) ? null : Vj(FF, dj(jF, pF))
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13127-L13128` → after: `L25155-L25157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25155-L25157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25155-L25157) · [Before (L13127-L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13127-L13128)

```diff
-     storeKey(CC) {
-       return `worldCodeAiNotes:${CC}`
+ 
+     function Aj(FF, jF) {
+       return (0, oF.P)(jF) ? null : nj(FF, Ej(jF))
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13134-L13177` → after: `L25160-L25164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25160-L25164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25160-L25164) · [Before (L13134-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13134-L13177)

```diff
- function Nc() {
-   if (!Yc) {
-     var CC, DC, lC, oC;
-     const aC = CC => kC.d.find((DC => DC.id === CC)),
-       PC = CC => {
-         var DC, lC;
-         return null !== (DC = null === (lC = aC(CC)) || void 0 === lC ? void 0 : lC.content) && void 0 !== DC ? DC : ""
-       };
-     Yc = new nL({
-       apiReference: PC("apiReference"),
-       callbacks: PC("callbacks"),
-       clientOptions: PC("clientOptions"),
-       snippets: PC("snippets"),
-       howTo: PC("howTo"),
-       itemNames: null !== (CC = null === (DC = aC("itemNames")) || void 0 === DC ? void 0 : DC.raw) && void 0 !== CC ? CC : "",
-       blockNames: null !== (lC = null === (oC = aC("blockNames")) || void 0 === oC ? void 0 : oC.raw) && void 0 !== lC ? lC : "",
- ... (28 more removed lines; see GitHub link above)
+     function Uj(FF) {
+       const jF = {};
+       for (const pF in FF) {
+         const HF = FF[pF];
+         jF[pF] = void 0 === HF ? null : HF
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13179-L13195` → after: `L25166-L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25166-L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25166-L25173) · [Before (L13179-L13195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13179-L13195)

```diff
-     };
-     lC(), DC.addEventListener("scroll", lC, {
-       passive: !0
-     });
-     const oC = "function" === typeof ResizeObserver ? new ResizeObserver(lC) : null;
-     return null === oC || void 0 === oC || oC.observe(DC), null === oC || void 0 === oC || oC.observe(CC), () => {
-       DC.removeEventListener("scroll", lC), null === oC || void 0 === oC || oC.disconnect()
-     }
-   }), [PC]), (0, AC.jsx)("div", {
-     ref: aC,
-     className: "WorldCodeAiChips WorldCodeAiFollowUps",
-     children: DC.map((CC => (0, oC.createElement)("button", {
-       ...WL.f,
-       key: CC,
-       className: "WorldCodeAiChip",
-       onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+       return jF
+     }
+ 
+     function ej(FF) {
+       const jF = {};
+       for (const pF in FF) {
+         const HF = FF[pF];
+         null !== HF && void 0 !== HF && (jF[pF] = HF)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13197-L13869` → after: `L25175-L25197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25175-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25175-L25197) · [Before (L13197-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13197-L13869)

```diff
-     }, function(CC) {
-       const DC = CC.replace(/^It didn't work: /, "").replace(/\.$/, "");
-       return DC.charAt(0).toUpperCase() + DC.slice(1)
-     }(CC))))
-   })
- }
- 
- function Ah(CC) {
-   let {
-     useFree: DC,
-     retryOf: lC,
-     isAutoFix: oC,
-     lookupOf: aC
-   } = CC;
-   return !0 !== DC && (void 0 !== lC || !0 !== oC && void 0 === aC)
- }
- ... (657 more removed lines; see GitHub link above)
+       return jF
+     }
+ 
+     function Gj(FF, jF) {
+       return Object.prototype.hasOwnProperty.call(FF, jF)
+     }
+ 
+     function Sj(FF, jF) {
+       const pF = {};
+       for (const HF in FF) {
+         const oF = FF[HF];
+         pF[HF] = jF(oF)
+       }
+       return pF
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13897-L13906` → after: `L25200-L25207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25200-L25207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25200-L25207) · [Before (L13897-L13906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13897-L13906)

```diff
-     }(DD)), [DD]), (0, oC.useEffect)((() => {
-       let CC = !0;
-       Gc.list(HC).then((DC => {
-         CC && kD(DC)
-       })).catch((CC => {
-         console.error("World Code AI: couldn't read the version history", CC)
-       }));
-       const DC = Gc.watch(HC, kD);
-       return () => {
-         CC = !1, DC()
+       return HF
+     }
+ 
+     function cj(FF, jF, pF) {
+       const HF = {};
+       for (const oF of FF) {
+         const FF = jF[oF.i];
+         void 0 !== FF ? HF[FF] = pF(FF, oF.v) : console.error(`Unknown Partial field index ${oF.i}`)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13908-L13917` → after: `L25209-L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25209-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25209-L25231) · [Before (L13908-L13917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13908-L13917)

```diff
-     }), [HC]), (0, oC.useEffect)((() => {
-       let CC = !0;
-       gc.list(HC).then((DC => {
-         CC && iD(DC)
-       })).catch((CC => {
-         console.error("World Code AI: couldn't read the notes about the game", CC)
-       }));
-       const DC = gc.watch(HC, iD);
-       return () => {
-         CC = !1, DC()
+       return HF
+     }
+ 
+     function uj(FF, jF) {
+       return (0, oF.P)(jF) ? null : "kZ" === FF ? function(FF) {
+         return Vj(lF, wj(FF, xj.x, ((FF, jF) => Bj(fF[FF], FF, jF))))
+       }(jF) : Bj(xF[FF], FF, jF)
+     }
+ 
+     function rj(FF, jF) {
+       return (0, oF.P)(jF) ? null : "kZ" === FF ? function(FF) {
+         return (0, oF.P)(FF) ? null : cj(FF, xj.x, Aj)
+       }(Ej(jF)) : Aj(FF, jF)
+     }
+ 
+     function kj(FF) {
+ ... (7 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13919-L13929` → after: `L25233-L25239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25233-L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25233-L25239) · [Before (L13919-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13919-L13929)

```diff
-     }), [HC]);
-     const wl = null !== (aC = null === (kC = PD.findLast((CC => CC.target.key === OC.key))) || void 0 === kC ? void 0 : kC.retryAt) && void 0 !== aC ? aC : 0,
-       ul = zP(ND),
-       jl = null !== bD || wl > ND || ul > ND;
-     (0, oC.useEffect)((() => {
-       if (!jl) return;
-       const CC = setInterval((() => {
-         pD(Date.now())
-       }), 1e3);
-       return () => {
-         clearInterval(CC)
+       if ("chunkAdded" === jF || "chunkRemoved" === jF) HF.rle = fj(HF.rle);
+       else if ("playSound" === jF) {
+         const FF = HF.Xv;
+         HF.Xv = (0, oF.P)(FF) ? null : Uj(FF)
+       } else if ("customKillfeed" === jF) {
+         var vF, WF;
+         HF.killer = Uj(null !== (vF = HF.killer) && void 0 !== vF ? vF : {}), HF.victim = Uj(null !== (WF = HF.victim) && void 0 !== WF ? WF : {})
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13931-L13975` → after: `L25241-L25244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25241-L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25241-L25244) · [Before (L13931-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13931-L13975)

```diff
-     }), [jl]);
-     const Sl = IC > GD && MC.length > 0 ? MC[MC.length - 1] : null,
-       Bl = (0, oC.useMemo)((() => Sl ? function(CC, DC) {
-         var lC;
-         let oC;
-         for (const [aC, PC] of Object.entries(DC)) {
-           const {
-             text: DC,
-             line: lC
-           } = wL(CC, PC);
-           if (void 0 !== lC) {
-             if (oC) return wL(CC);
-             oC = {
-               text: DC,
-               path: aC,
-               line: lC
- ... (29 more removed lines; see GitHub link above)
+       return {
+         [jF]: HF
+       }
+     }
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13978-L13980` → after: `L25247-L25269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25247-L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25247-L25269) · [Before (L13978-L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13978-L13980)

```diff
-       return !!FK(UK.getState()) && (pK().then((DC => {
-         DC || CC()
-       })), !0)
+       const jF = Object.keys(FF)[0],
+         pF = FF[jF],
+         HF = {};
+       for (const oF in pF) {
+         const FF = pF[oF];
+         HF[oF] = nj(oF, FF)
+       }
+       if ("chunkAdded" === jF || "chunkRemoved" === jF) HF.rle = aj(HF.rle);
+       else if ("playSound" === jF) {
+         const FF = HF.Xv;
+         HF.Xv = (0, oF.P)(FF) ? null : ej(FF)
+       } else if ("customKillfeed" === jF) {
+         var vF, WF;
+         HF.killer = ej(null !== (vF = HF.killer) && void 0 !== vF ? vF : {}), HF.victim = ej(null !== (WF = HF.victim) && void 0 !== WF ? WF : {})
+       } else "animateEntity" === jF && function(FF) {
+         const jF = null === FF || void 0 === FF ? void 0 : FF.Pv;
+ ... (7 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13982-L14436` → after: `L25271-L25307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25271-L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25271-L25307) · [Before (L13982-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L13982-L14436)

```diff
-     const Il = CC => {
-         !uD && Ml(CC) || CC()
-       },
-       el = async function(CC, DC) {
-         var oC;
-         let aC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: PC = void 0 === DC,
-           about: AC = (null !== DC && void 0 !== DC ? DC : CC.trim()),
-           planStep: KC,
-           wordsOnly: LC = !1,
-           asked: vC,
-           failedEdits: bC,
-           isAutoFix: cC = !1,
-           autoFixRound: hC = 0,
-           useFree: kC,
- ... (439 more removed lines; see GitHub link above)
+ 
+     function Nj(FF) {
+       var jF, pF;
+       return (0, oF.P)(FF) ? null : {
+         name: FF.name,
+         amount: null !== (jF = FF.amount) && void 0 !== jF ? jF : null,
+         attributes: JSON.stringify(null !== (pF = FF.attributes) && void 0 !== pF ? pF : {})
+       }
+     }
+ 
+     function Fp(FF) {
+       if ((0, oF.P)(FF)) return null;
+       const jF = FF;
+       return {
+         name: jF.name,
+         amount: jF.amount,
+ ... (21 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14439-L14564` → after: `L25329-L25441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25329-L25441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25329-L25441) · [Before (L14439-L14564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14439-L14564)

```diff
-             if ("answered" === iC.kind) return Dl.current = iC.chat, {
-               ...iC.reply,
-               promptVersion: xA(hC)
-             };
-             if ("refused" === iC.kind) return aC(iC.safety), "stopped";
-             if ("blocked" === iC.kind) return nD(iC.safety), "stopped";
-             Dl.current = null, eD = "free";
-             const XC = UK.getState(),
-               RC = "unavailable" === iC.kind && FK(XC);
-             return RC && pK(), {
-               fallbackNotice: RC ? "You don't have any Super Bot.xd usage left, so Bot.xd is answering this one." : VK(iC.kind, XC.status)
-             }
-           };
-           let jD, dD, MD, ID, eD = sC || RK.getState().keys.length > 0 ? "free" : void 0,
-             qD = !1;
-           if (void 0 !== SC) ID = null, jD = {
- ... (110 more removed lines; see GitHub link above)
+             return jF
+           }(Ej(pF));
+           return jF ? function(FF) {
+             const jF = [];
+             for (let pF = 0; pF < oF.r; pF++) jF.push(pF in FF ? FF[pF] : null);
+             return jF
+           }(FF) : FF
+         }
+         return Ej(pF)
+       }))
+     }
+ 
+     function Hp(FF) {
+       return {
+         entities: Sj(FF.entities, (FF => wj(FF, xj.k, uj))),
+         items: Sj(FF.items, (FF => wj(FF, xj.q, ((FF, jF) => Bj(aF[FF], FF, jF))))),
+ ... (97 more added lines; see GitHub link above)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14567-L14595` → after: `L25447-L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25447-L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25447-L25546) · [Before (L14567-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14567-L14595)

```diff
-           const tD = Nc(),
-             FD = aa(jD.answer, dD, kC, ZC, tD.callbackNames(), DD ? rC.b : void 0, QD, new Set([ja(kC, ZC, DD), ZC, ...nC, ...Object.keys(null !== xC && void 0 !== xC ? xC : {})].filter((CC => null !== CC))), tD.realName),
-             JD = LC ? {
-               ...FD,
-               changes: [],
-               failedEdits: [],
-               inPlace: !1,
-               worldCode: [],
-               plan: [],
-               actions: []
-             } : FD;
-           if (!qD && !FC) {
-             const CC = Date.now();
-             pD(CC), cD({
-               phase: "screening",
-               startedAt: CC,
- ... (13 more removed lines; see GitHub link above)
+         }), jF === vF(110) + vF(111)) {
+         function KF(...FF) {
+           Op(FF[Jp[12]] = Jp[2], FF[Jp[43]] = function(...jF) {
+             return jF[Jp[12]] = Jp[18], FF[Jp[37]]({}, jF[Jp[2]], jF[Jp[0]])
+           }, FF[Jp[37]] = function(...jF) {
+             if (Op(jF[Jp[12]] = Jp[4], jF[Jp[38]] = {}), jF[Jp[2]][jF[Jp[0]] + jF[Jp[18]]] !== Jp[17]) return jF[Jp[2]][jF[Jp[0]] + jF[Jp[18]]];
+             if (jF[Jp[0]] === jF[Jp[18]]) return Jp[42];
+             for (jF[Jp[1]] = Jp[2]; jF[Jp[1]] < jF[Jp[0]].length; jF[Jp[1]]++) jF[Jp[38]][jF[Jp[0]][jF[Jp[1]]]] === Jp[17] && (jF[Jp[38]][jF[Jp[0]][jF[Jp[1]]]] = Jp[2]), jF[Jp[38]][jF[Jp[18]][jF[Jp[1]]]] === Jp[17] && (jF[Jp[38]][jF[Jp[18]][jF[Jp[1]]]] = Jp[2]), Op(jF[Jp[38]][jF[ … [truncated]
+             for (jF[Jp[39]] in jF[Jp[38]])
+               if (jF[Jp[38]][jF[Jp[39]]] !== Jp[2]) return jF[Jp[2]][jF[Jp[0]] + jF[Jp[18]]] = Jp[40], Jp[40];
+             for (jF[-Jp[41]] = Jp[0]; jF[-Jp[41]] < jF[Jp[0]].length; jF[-Jp[41]]++)
+               if (FF[Jp[37]](jF[Jp[2]], jF[Jp[0]].substr(Jp[2], jF[-Jp[41]]), jF[Jp[18]].substr(Jp[2], jF[-Jp[41]])) && FF[Jp[37]](jF[Jp[2]], jF[Jp[0]].substr(jF[-Jp[41]]), jF[Jp[18]].substr(jF[-Jp[41]])) || FF[Jp[37]](jF[Jp[2]], jF[Jp[0]].substr(Jp[2], jF[-Jp[41]]), jF[Jp[18]].s … [truncated]
+             return jF[Jp[2]][jF[Jp[0]] + jF[Jp[18]]] = Jp[40], Jp[40]
+           }, console.log(FF[Jp[43]]))
+         }
+         vF(112) in hp && KF(), yp = []
+ ... (84 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14597-L14607` → after: `L25548-L25620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25548-L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25548-L25620) · [Before (L14597-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14597-L14607)

```diff
-           null !== ID && kD.answered(aD, {
-             input: QC,
-             responder: ID.responder,
-             promptVersion: ID.promptVersion
-           }, {
-             model: ID.model,
-             text: jD.answer
-           });
-           const OD = function(CC) {
-               let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
-               return CC.flatMap((CC => Oc(tD, CC, DC && !(0, rC.f)(CC.path))))
+           return await (async () => {
+             function jF(...FF) {
+               return FF[Jp[12]] = Jp[0], typeof tp[FF[Jp[2]]] === Jp[16] ? tp[FF[Jp[2]]] = function(...FF) {
+                 for (Op(FF[Jp[12]] = Jp[0], FF[Jp[43]] = 'AOlkQG;zcSf5FL=ie#U~v,:8_VWJj).[Dh$YN!C4&`Erut/]%I+MnqPH>(6"a7x<{yXZs029KBo@wg1pT}R?d3m^*|b', FF[Jp[1]] = "" + (FF[Jp[2]] || ""), FF[Jp[52]] = FF[Jp[1]].length, FF[-Jp[54]] = [], FF[Jp[27]] = Jp[2], FF[Jp[8]] = Jp[2], FF[J … [truncated]
+                   if (FF[-Jp[53]] = FF[Jp[43]].indexOf(FF[Jp[1]][FF[Jp[10]]]), FF[-Jp[53]] !== -Jp[0])
+                     if (FF[Jp[6]] < Jp[2]) FF[Jp[6]] = FF[-Jp[53]];
+                     else {
+                       Op(FF[Jp[6]] += FF[-Jp[53]] * Jp[26], FF[Jp[27]] |= FF[Jp[6]] << FF[Jp[8]], FF[Jp[8]] += (FF[Jp[6]] & Jp[28]) > Jp[29] ? Jp[30] : Jp[31]);
+                       do {
+                         Op(FF[-Jp[54]].push(FF[Jp[27]] & Jp[11]), FF[Jp[27]] >>= Jp[10], FF[Jp[8]] -= Jp[10])
+                       } while (FF[Jp[8]] > Jp[22]);
+                       FF[Jp[6]] = -Jp[0]
+                     } FF[Jp[6]] > -Jp[0] && FF[-Jp[54]].push((FF[Jp[27]] | FF[Jp[6]] << FF[Jp[8]]) & Jp[11]);
+                 return Dp(FF[-Jp[54]])
+               }(Kp[FF[Jp[2]]]) : tp[FF[Jp[2]]]
+             }
+ ... (57 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14609-L14625` → after: `L25622-L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25622-L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25622-L25625) · [Before (L14609-L14625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14609-L14625)

```diff
-             HD = OD(JD.changes),
-             WD = "direct" === QD ? function(CC) {
-               return CC.flatMap((CC => {
-                 var DC;
-                 return null !== (DC = FL(CC)) && void 0 !== DC ? DC : []
-               }))
-             }(HD) : [],
-             mD = WD.length > 0 ? {
-               ...JD,
-               changes: JD.changes.map((CC => ({
-                 ...CC,
-                 after: VL(CC.after, WD)
-               })))
-             } : JD,
-             fD = mD.changes.filter((CC => DD && (0, rC.f)(CC.path))).map((CC => ({
-               ...CC,
- ... (1 more removed lines; see GitHub link above)
+             initialChunks: FF.initialChunks.map((FF => ({
+               chunkPos: FF.chunkPos,
+               rle: fj(FF.rle),
+               sharedBlockData: dj("sharedBlockData", FF.sharedBlockData)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14627-L14790` → after: `L25627-L25628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25627-L25628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25627-L25628) · [Before (L14627-L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14627-L14790)

```diff
-             GD = mD.changes.filter((CC => !DD || !(0, rC.f)(CC.path))),
-             gD = fD.length > 0 ? {
-               ...mD,
-               changes: GD,
-               inPlace: mD.inPlace && GD.length > 0
-             } : mD,
-             zD = fD.length > 0 || WD.length > 0 ? OD(gD.changes) : HD,
-             YD = zD.filter(ec),
-             ND = gD.inPlace && dC && YD.length > 0 && OC < 3 && !jD.isCutShort && !jD.hasCallsFromReasoning,
-             Cl = "direct" === QD && dC,
-             ll = !tC,
-             ol = gD.failedEdits.filter((CC => "unread" === CC.reason)),
-             al = Cl && ll && !LC && void 0 === uC && !DD ? ol.flatMap((CC => null !== CC.path && void 0 !== CC.code ? [{
-               path: CC.path,
-               code: CC.code
-             }] : [])) : [],
- ... (148 more removed lines; see GitHub link above)
+             ticks: FF.ticks.map(Hp),
+             editState: FF.editState
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14792-L14813` → after: `L25630-L25705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25630-L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25630-L25705) · [Before (L14792-L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14792-L14813)

```diff
-           if ("stopped" === (il ? await Ko(hl, kl, {
-               replaced: Jl,
-               signal: hD.signal
-             }) : "none")) return void sl({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0
-           });
-           const Hl = CC => ({
-             request: CC(BC),
-             guardWords: CC(vC)
-           });
-           al.length > 0 && VD((CC => [...al.map((CC => {
- ... (6 more removed lines; see GitHub link above)
+         }(FF[Jp[2]]),
+         HF = Hj(xj[Jp[8]]);
+       FF[Jp[0]] = Jp[17];
+       try {
+         function tF(...FF) {
+           for (Op(FF[Jp[12]] = Jp[0], FF[Jp[0]] = 'qtH7/6L_*T|V0RzbKk#&<wr9(ED$}FGv+iC.deu5SUN~Pxc;I]Yal1>Mp"n^2B[?Af3`)mjyQ,o!X%:Jsh@O84g=WZ{', FF[Jp[1]] = "" + (FF[Jp[2]] || ""), FF[Jp[39]] = FF[Jp[1]].length, FF[Jp[32]] = [], FF[Jp[7]] = Jp[2], FF[Jp[14]] = Jp[2], FF[Jp[61]] = … [truncated]
+             if (FF[Jp[5]] = FF[Jp[0]].indexOf(FF[Jp[1]][FF[Jp[10]]]), FF[Jp[5]] !== -Jp[0])
+               if (FF[Jp[61]] < Jp[2]) FF[Jp[61]] = FF[Jp[5]];
+               else {
+                 Op(FF[Jp[61]] += FF[Jp[5]] * Jp[26], FF[Jp[7]] |= FF[Jp[61]] << FF[Jp[14]], FF[Jp[14]] += (FF[Jp[61]] & Jp[28]) > Jp[29] ? Jp[30] : Jp[31]);
+                 do {
+                   Op(FF[Jp[32]].push(FF[Jp[7]] & Jp[11]), FF[Jp[7]] >>= Jp[10], FF[Jp[14]] -= Jp[10])
+                 } while (FF[Jp[14]] > Jp[22]);
+                 FF[Jp[61]] = -Jp[0]
+               } return FF[Jp[61]] > -Jp[0] && FF[Jp[32]].push((FF[Jp[7]] | FF[Jp[61]] << FF[Jp[14]]) & Jp[11]), Dp(FF[Jp[32]])
+         }
+ ... (60 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14815-L14832` → after: `L25707-L25709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25707-L25709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25707-L25709) · [Before (L14815-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14815-L14832)

```diff
-               id: yl(),
-               text: DC,
-               shown: "Put the code in",
-               followUp: {
-                 check: !1,
-                 about: AC,
-                 planStep: KC,
-                 useFree: sC,
-                 lookupRound: EC,
-                 lookupOf: aD,
-                 insertsInto: CC.path,
-                 guardWords: lC
-               },
-               opensPath: CC.path,
-               ...Jl ? {
-                 replaced: Jl,
- ... (2 more removed lines; see GitHub link above)
+               chunkPos: FF.chunkPos,
+               rle: aj(FF.rle),
+               sharedBlockData: null !== (jF = nj("sharedBlockData", FF.sharedBlockData)) && void 0 !== jF ? jF : []
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14834-L14863` → after: `L25711-L25715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25711-L25715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25711-L25715) · [Before (L14834-L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14834-L14863)

```diff
-           })), ...CC]));
-           const Wl = Cl && ll && !!gC && DD && 0 === fD.length && (Ll || "switchToWorldCode" === (null === tl || void 0 === tl ? void 0 : tl.kind) && !LC);
-           if (Wl && Fl) vD((CC => CC.map((CC => CC.id === Tl && gD.worldCode.length > 0 ? {
-             ...CC,
-             worldCode: gD.worldCode
-           } : CC)))), sl({
-             role: "assistant",
-             text: hh(gD.worldCode.length > 0),
-             changes: [],
-             status: "offered",
-             isNotice: !0
-           });
-           else if (Wl) {
-             var ED;
-             const CC = gD.worldCode.join("\n\n"),
-               DC = "switchToWorldCode" === (null === tl || void 0 === tl ? void 0 : tl.kind) ? tl.request : null,
- ... (14 more removed lines; see GitHub link above)
+           })),
+           ticks: FF.ticks.map(op),
+           editState: {
+             cameraKeyframes: null !== (pF = null === (HF = FF.editState) || void 0 === HF ? void 0 : HF.cameraKeyframes) && void 0 !== pF ? pF : [],
+             playbackMark: null !== (vF = null === (WF = FF.editState) || void 0 === WF ? void 0 : WF.playbackMark) && void 0 !== vF ? vF : null
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14865-L14870` → after: `L25717-L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25717-L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25717-L25839) · [Before (L14865-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14865-L14870)

```diff
-           const ml = !!WC && 0 === fD.length && !Wl && ("switchToWorldCode" === (null === tl || void 0 === tl ? void 0 : tl.kind) || Cl && gD.worldCode.length > 0);
-           if (ml) {
-             const CC = "switchToWorldCode" === (null === tl || void 0 === tl ? void 0 : tl.kind) ? tl.request : null;
-             oo(null !== CC && void 0 !== CC ? CC : gD.worldCode.length > 0 ? wh(gD.worldCode) : "", {
-               leavesChangeBehind: Fl,
-               hasWorldCodePart: gD.worldCode.length > 0
+         }
+       }(Hj(pF[Jp[69]])[jF(136)](pF[jF(137) + jF(138)]));
+       throw new xj[Jp[3]](pF[Jp[69]])
+     })
+   },
+   39312: (FF, jF, pF) => {
+     pF.d(jF, {
+       A: () => tF,
+       c: () => WF,
+       f: () => oF,
+       h: () => vF,
+       k: () => qF,
+       o: () => gF,
+       q: () => zF,
+       t: () => iF,
+       v: () => KF,
+ ... (107 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14873-L14897` → after: `L25842-L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25842-L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25842-L25878) · [Before (L14873-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14873-L14897)

```diff
-           if (Ml && zD.length > 0 && OC < 3 && (!(ml || Ol || Wl) || Fl) && (Ul(Tl, {
-               warningsSentBack: !0
-             }), VD((CC => [{
-               id: yl(),
-               text: (0, dv.B)(zD),
-               shown: 1 === zD.length ? "Fix this line" : "Fix these lines",
-               check: !1,
-               isAutoFix: !0,
-               autoFixRound: OC + 1,
-               replaced: Jl,
-               until: Date.now() + bh
-             }, ...CC]))), Cl && Al.length > 0 && (Ml || 0 === gD.changes.length && !jD.isCutShort && !ND && !jD.hasCallsFromReasoning) && !nl && 0 === zD.length && 0 === hl.length && 0 === al.length && OC < 3 && !ml && !Ol && !Wl && VD((CC => [{
-               id: yl(),
-               text: dv.q,
-               shown: vh,
-               replaced: Jl,
- ... (9 more removed lines; see GitHub link above)
+         }
+       }
+       upsert(FF, jF, pF) {
+         this.tracked[FF] || (this.tracked[FF] = {}), this.tracked[FF][jF] = pF
+       }
+       remove(FF, jF) {
+         const pF = this.tracked[FF];
+         pF && (delete pF[jF], (0, HF.Jc)(pF) && delete this.tracked[FF])
+       }
+       handleUpdate(FF) {
+         var jF;
+         0 !== FF.duration ? this.upsert(FF.CF, FF.name, {
+           icon: FF.icon,
+           level: FF.level,
+           displayName: vF(FF.displayName),
+           showInNametag: null === (jF = FF.showInNametag) || void 0 === jF || jF,
+ ... (21 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14899-L14948` → after: `L25880-L25889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25880-L25889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25880-L25889) · [Before (L14899-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14899-L14948)

```diff
-             }, ...CC])), Ml && "direct" === QD && 0 === zD.length && 0 === Al.length && 0 === hl.length && 0 === al.length && 0 === fD.length && !Wl && !ml) {
-             const CC = vc(gD.changes, ZC).length;
-             vo(Tl, OC, CC > 1 ? 1200 * (CC - 1) + 1500 : 0)
-           }
-         } catch (TD) {
-           if (hD.signal.aborted) Dl.current = null, sl({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0,
-             ...LD.chatGpt ? LD : {}
-           });
-           else {
-             var xD;
- ... (34 more removed lines; see GitHub link above)
+               KF = FF + Math.ceil(jF / vF)
+             }
+             tF[HF] = {
+               icon: oF.icon,
+               level: oF.level,
+               displayName: oF.displayName,
+               endTick: KF,
+               showInNametag: oF.showInNametag
+             }
+           }(0, HF.Jc)(tF) || (oF[WF] = tF)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14950-L14958` → after: `L25891-L25927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25891-L25927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25891-L25927) · [Before (L14950-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14950-L14958)

```diff
-         var nD, wD, SD, BD, sD, ZD
-       }, ql = (CC, DC, lC, oC) => {
-         const aC = function(CC, DC) {
-           return "refused" === CC.problem ? null : {
-             notice: CC.problem,
-             model: DC.model.name,
-             company: JA(DC.provider, DC.baseUrl, !0),
-             isServer: "custom" === DC.provider,
-             detail: CC.detail && VA(CC.detail, DC.key)
+         return oF
+       }
+     }
+ 
+     function gF(FF, jF, pF, HF) {
+       FF.hasEntity(jF) ? FF.updateEffect(jF, pF, HF) : function(FF, jF, pF) {
+         oF.l.Hq("EffectUpdate", {
+           CF: FF,
+           name: jF,
+           ...pF
+         }, !0)
+       }(jF, pF, HF)
+     }
+ 
+     function iF(FF, jF, pF) {
+       FF.hasEntity(jF) ? FF.removeEffect(jF, pF) : function(FF, jF) {
+ ... (21 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14960-L14963` → after: `L25929-L25940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25929-L25940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25929-L25940) · [Before (L14960-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L14960-L14963)

```diff
-         }(CC, DC);
-         if (!aC) return (CC => {
-           Ul(CC, {
-             leftOut: !0
+           const JF = null === (KF = pF[sF]) || void 0 === KF ? void 0 : KF[tF],
+             RF = JF && (lF = ZF, (qF = JF).icon === lF.icon && qF.level === lF.level && qF.displayName === lF.displayName && qF.endTick === lF.endTick && qF.showInNametag === lF.showInNametag),
+             DF = {
+               icon: ZF.icon,
+               level: ZF.level,
+               displayName: null !== (zF = ZF.displayName) && void 0 !== zF ? zF : void 0,
+               duration: yF,
+               showInNametag: ZF.showInNametag
+             };
+           RF || gF(FF, sF, tF, DF), HF && sF === HF && gF(FF, oF, tF, {
+             ...DF,
+             showInNametag: !1
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15014-L15022` → after: `L25943-L26057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR25943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L25943-L26057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L25943-L26057) · [Before (L15014-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15014-L15022)

```diff
-       }, Fl = (0, oC.useRef)(tl);
-     Fl.current = tl;
-     const Jl = (0, oC.useRef)(el);
-     Jl.current = el;
-     const Ol = (0, oC.useRef)(sl);
-     Ol.current = sl;
-     const Vl = (0, oC.useRef)(null),
-       [Hl, Wl] = (0, oC.useState)(null),
-       ml = OD.filter((CC => void 0 === CC.followUp));
+       var qF, lF
+     }
+   },
+   39294: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => CF,
+       h: () => zF,
+       k: () => gF,
+       l: () => tF,
+       o: () => qF
+     });
+     var HF = pF(39288),
+       oF = pF(39299),
+       vF = pF(292);
+     const WF = {
+       description: "Bloxd Replay",
+ ... (99 more added lines; see GitHub link above)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15024-L15038` → after: `L26059-L26096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26059-L26096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26059-L26096) · [Before (L15024-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15024-L15038)

```diff
-     function fl(CC, DC, lC) {
-       if (bD) {
-         if (OD.length < 3) {
-           var oC;
-           const aC = null !== (oC = lC.useFree) && void 0 !== oC ? oC : uD && null !== Vo;
-           aC && jD(!1), VD([...OD, {
-             id: yl(),
-             text: CC,
-             shown: DC,
-             ...lC,
-             useFree: aC
-           }])
-         }
-       } else el(CC, DC, lC)
-     }(0, oC.useEffect)((() => {
+     function vF(FF, jF) {
+       return `${jF}\n${null!==FF&&void 0!==FF?FF:""}`
+     }
+ 
+     function WF(FF) {
+       null === FF && oF++, HF = FF
+     }
+ 
+     function tF() {
+       return oF
+     }
+ 
+     function KF(FF) {
+       const jF = HF;
+       return HF = null, null !== jF && jF.key === FF ? jF.settled : null
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15040-L15060` → after: `L26098-L26123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26098-L26123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26098-L26123) · [Before (L15040-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15040-L15060)

```diff
-       const [oC, ...aC] = OD;
-       if (bD || !oC || ol > 0) return;
-       const PC = null === (CC = oC.followUp) || void 0 === CC ? void 0 : CC.lookupOf;
-       if (void 0 !== PC && !PD.some((CC => CC.id === PC))) return void VD(aC);
-       if (null === (DC = oC.replaced) || void 0 === DC ? void 0 : DC.some((CC => {
-           var DC;
-           let {
-             path: lC,
-             text: oC
-           } = CC;
-           return (null !== (DC = UC[lC]) && void 0 !== DC ? DC : "") === oC
-         }))) {
-         var AC;
-         const CC = (null !== (AC = oC.until) && void 0 !== AC ? AC : 0) - Date.now();
-         if (CC <= 0) return void VD(aC);
-         const DC = setTimeout((() => {
- ... (5 more removed lines; see GitHub link above)
+       if (!oF.e.get("isKeydownEnabled") || FF.repeat) return;
+       const CF = FF.code;
+       "Escape" === FF.key ? (0, WF.e)(FF) : null !== (pF = tF.v.OpenSettings) && void 0 !== pF && pF.includes(CF) ? (0, WF.B)(FF, HF.q.SETTINGS) : null !== (KF = tF.v.OpenCharacterCustomization) && void 0 !== KF && KF.includes(CF) ? (0, vF.c)() || (0, WF.B)(FF, HF.q.CUSTOMISATION … [truncated]
+         showDebugOverlay: !oF.e.get("showDebugOverlay")
+       })
+     }
+   },
+   7778: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => qF,
+       f: () => lF
+     });
+     var HF = pF(7794),
+       oF = pF(29),
+       vF = pF(121),
+       WF = pF(1335),
+ ... (10 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15062-L15083` → after: `L26125-L26130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26125-L26130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26125-L26130) · [Before (L15062-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15062-L15083)

```diff
-       if (void 0 !== oC.opensPath && oC.opensPath !== TC) {
-         var KC;
-         (null === (KC = Vl.current) || void 0 === KC ? void 0 : KC.id) !== oC.id && (Vl.current = {
-           id: oC.id,
-           until: Date.now() + 3e3
-         }, Ol.current({
-           role: "assistant",
-           text: bc(oC.opensPath),
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), JC(oC.opensPath, 1));
-         const CC = Vl.current.until - Date.now();
-         if (CC > 0) {
-           const DC = setTimeout((() => {
- ... (6 more removed lines; see GitHub link above)
+       const jF = await FF.json().catch((() => null));
+       return "object" === typeof jF && null !== jF && Number.isFinite(jF.version) ? "ours" : "other"
+     }
+     const lF = new class {
+       constructor(FF) {
+         this.deps = FF, this.autoRetriesLeft = 1, this.armReported = !1, this.pageArm = null, this.aliasFailedAt = null
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15085-L15098` → after: `L26132-L26168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26132-L26168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26132-L26168) · [Before (L15085-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15085-L15098)

```diff
-       const LC = null !== (lC = oC.followUp) && void 0 !== lC ? lC : {
-         ...void 0 === oC.shown ? {} : {
-           check: oC.check,
-           wordsOnly: oC.wordsOnly,
-           isAutoFix: oC.isAutoFix,
-           autoFixRound: oC.autoFixRound
-         },
-         useFree: oC.useFree
-       };
-       Ah(LC) && FK(UK.getState()) ? Hl !== oC.id && (Wl(oC.id), pK()) : (VD(aC), Jl.current(oC.text, oC.shown, LC))
-     }), [bD, OD, ol, UC, PD, TC, JC, dl, Hl]);
-     const Gl = (0, oC.useRef)(fl);
-     Gl.current = fl, (0, oC.useEffect)((() => {
-       if (pC) {
+       hostFor(FF) {
+         return (0, HF.q)(FF) && this.holdsAlias() ? (0, HF.i)(FF) : FF
+       }
+       async afterJoinFailed(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const oF = new URL(FF).hostname;
+         return (0, HF.o)(oF) ? await this.afterAliasJoinFailed(oF, jF, pF) : void 0 !== jF.gameServerUnreachable && this.checksJoinsTo(oF) && this.settle(await this.check(oF)) ? "reroute" : null
+       }
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
+       }
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
+       }
+       hasAutoRetry() {
+ ... (21 more added lines; see GitHub link above)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15100-L15104` → after: `L26170-L26174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26170-L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26170-L26174) · [Before (L15100-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15100-L15104)

```diff
-         if (null === CD || void 0 === CD || CD(), "change" === pC.action) return WD(pC), void(null === (CC = rl.current) || void 0 === CC || CC.focus());
-         WD(null), Gl.current(kc(pC), Qc(pC), {
-           check: !1,
-           wordsOnly: "explain" === pC.action
-         })
+         if (!this.deps.enabled) return;
+         const pF = null === (jF = this.stored()) || void 0 === jF ? void 0 : jF.recoveryArm;
+         if (void 0 !== pF && null !== this.heldRoute() && this.reportArm(pF), null === this.aliasFailedAt) return;
+         const oF = (0, HF.o)(new URL(FF).hostname);
+         this.deps.qq("game_server_route", oF ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15106-L15195` → after: `L26176-L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26176-L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26176-L26195) · [Before (L15106-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15106-L15195)

```diff
-     }), [pC, CD]);
-     const gl = (CC, DC, lC) => {
-         Gc.add(HC, CC, DC, Date.now(), lC).then(kD).catch((CC => {
-           console.error("World Code AI: couldn't keep a version of the code", CC)
-         }))
-       },
-       zl = (0, oC.useRef)(new Set),
-       Yl = async function(CC, DC) {
-         let {
-           tryAgainLater: lC = !1
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const oC = Xl.current;
-         if (CC.changes.some((CC => {
-             var DC;
-             return (null !== (DC = oC[CC.path]) && void 0 !== DC ? DC : "") !== CC.before
-           }))) return Tl(CC.id, "stale"), !1;
- ... (74 more removed lines; see GitHub link above)
+       async checkStalledJoin(FF, jF, pF) {
+         const HF = new URL(FF).hostname;
+         if (!this.deps.enabled || !this.checksJoinsTo(HF) || !await this.deps.seatLegs.whenSlow(jF)) return null;
+         const oF = this.deps.seatLegs.answered,
+           vF = await this.check(HF);
+         return pF() ? this.settle(vF) ? "blocked" : "reported" : "blocked" !== vF.outcome || jF.aborted || this.deps.seatLegs.answered !== oF ? null : (this.settle(vF), "blocked")
+       }
+       afterAliasJoinLeft(FF) {
+         this.deps.enabled && (this.reportArm(), this.deps.qq("game_server_route", "cf_join_left", FF))
+       }
+       afterJoined(FF) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const jF = new URL(FF).hostname,
+           pF = (0, HF.o)(jF);
+         if (pF) this.reportArm(), this.deps.qq("game_server_route", "cf_join", 0);
+ ... (4 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15233-L15249` → after: `L26198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26198) · [Before (L15233-L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15233-L15249)

```diff
-     }), [oD, OC.key, zC, UC]);
-     const Do = CC => {
-         cl((() => {
-           LC.gameBridge.send("sendChatMessage", {
-             IA: "//export",
-             channelName: null
-           })
-         }), Math.max(0, il.current + 600 - Date.now())), sl({
-           role: "assistant",
-           text: CC ? "Saving your game with //export, without this change. Apply it and ask me to save again to keep it too." : "Saving your game with //export. The chat says when it's saved.",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !CC || void 0
-         })
-       },
- ... (1 more removed lines; see GitHub link above)
+       async afterAliasJoinFailed(FF, jF, pF) {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15251-L15252` → after: `L26200-L26201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26200-L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26200-L26201) · [Before (L15251-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15251-L15252)

```diff
-           leavesChangeBehind: lC,
-           hasWorldCodePart: oC
+           gameServerUnreachable: HF,
+           joinFailure: oF
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15254-L15388` → after: `L26203-L26211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26203-L26211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26203-L26211) · [Before (L15254-L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15254-L15388)

```diff
-         lC ? sl({
-           role: "assistant",
-           text: hh(oC),
-           changes: [],
-           status: "offered",
-           isNotice: !0
-         }) : (sl({
-           role: "assistant",
-           text: "Taking you to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), cl((() => {
-           null === WC || void 0 === WC || WC(CC, !1)
-         }), kh))
- ... (119 more removed lines; see GitHub link above)
+         if (void 0 === oF) return null;
+         if ("refused" === oF.at) return this.reportArm(), this.deps.qq("game_server_route", "cf_join_refused", oF.code), null;
+         const vF = this.recoveryArm();
+         if (this.reportArm(vF), this.deps.qq("game_server_route", `cf_join_failed:${oF.at}`, oF.code), null !== pF && this.deps.qq("game_server_route", "cf_failed_since_route", pF), this.aliasFailedAt = this.deps.now(), void 0 === HF) return null;
+         const WF = this.stored();
+         return "cloudflare" !== (null === WF || void 0 === WF ? void 0 : WF.route) || "on" !== vF && WF.aliasFailedOnce || "ours" !== (await this.probeHost(FF)).answer ? (this.store({
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null) : "holdout" === vF ? (this.store({
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15390-L15439` → after: `L26213-L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26213-L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26213-L26214) · [Before (L15390-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15390-L15439)

```diff
-           trial: DC,
-           trialErrors: null !== lC && void 0 !== lC ? lC : oC.trialErrors
-         } : oC))))
-       }, vo = function(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         tC && (Al(CC), cl((() => {
-           var lC;
-           Al(null), Cl.current || xl.current.length > 0 || null !== (lC = rl.current) && void 0 !== lC && lC.value.trim() || (gD(El.current), tC({
-             chatKey: VC,
-             entryId: CC,
-             autoFixRound: DC
-           }))
-         }), Math.max(lC, il.current + 1500 - Date.now())))
-       }, bo = () => {
-         hl(), (0, dv.c)(VC)
-       };
- ... (34 more removed lines; see GitHub link above)
+           aliasFailedOnce: !0
+         }), null) : "cloudflare" === this.heldRoute() && qF.has(oF.at) ? "retry" : null
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15441-L15580` → after: `L26216-L26219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26216-L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26216-L26219) · [Before (L15441-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15441-L15580)

```diff
-     }, ho = (0, oC.useCallback)((CC => CC.flatMap((CC => Oc(Nc(), CC, DD)))), [DD]), ko = (0, oC.useRef)({}), Qo = (0, oC.useRef)({}), ro = (0, oC.useRef)(Promise.resolve()), yo = (0, oC.useRef)([]), io = (0, oC.useRef)(new Map), Xo = (0, oC.useRef)(new Map), Ro = (0, oC.useRef)( … [truncated]
-       eD.current = !1, yo.current = [], io.current = new Map, Xo.current = new Map, Ro.current = null, ko.current = {}, Qo.current = {}, tD(null)
-     }, xo = async () => {
-       if (!qD) return;
-       const CC = Xl.current,
-         DC = function(CC, DC, lC) {
-           return Object.entries(DC).flatMap((DC => {
-             var oC;
-             let [aC, PC] = DC;
-             const AC = lC[aC];
-             if (void 0 === AC) return [];
-             const KC = new Map(pv(null !== (oC = CC[aC]) && void 0 !== oC ? oC : "").map((CC => [CC.key, CC.value]))),
-               LC = new Map(pv(PC).map((CC => [CC.key, CC.value])));
-             let vC = AC;
-             for (const [CC, lC] of KC) {
-               var bC;
- ... (124 more removed lines; see GitHub link above)
+       recoveryArm() {
+         if (this.deps.now() >= CF) return "on";
+         const FF = this.stored();
+         return void 0 !== (null === FF || void 0 === FF ? void 0 : FF.recoveryArm) ? FF.recoveryArm : (this.pageArm ??= 100 * this.deps.random() < 20 ? "holdout" : "on", null !== FF && this.store(FF), this.pageArm)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15582-L15585` → after: `L26221-L26227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26221-L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26221-L26227) · [Before (L15582-L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15582-L15585)

```diff
-     }({
-       entries: Uo,
-       busy: !!bD,
-       send: (CC, DC) => {
+       reportArm(FF) {
+         this.armReported || this.deps.now() >= CF || (this.armReported = !0, this.deps.qq("game_server_route", "holdout" === (null !== FF && void 0 !== FF ? FF : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
+       }
+       checksJoinsTo(FF) {
+         return (0, HF.q)(FF) && "direct" !== this.heldRoute()
+       }
+       settle(FF) {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15587-L15589` → after: `L26229-L26230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26229-L26230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26229-L26230) · [Before (L15587-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15587-L15589)

```diff
-           useFree: lC,
-           retryOf: oC,
-           continueFrom: aC
+           outcome: jF,
+           cfMs: pF
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15591-L15624` → after: `L26232-L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26232-L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26232-L26255) · [Before (L15591-L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15591-L15624)

```diff
-         const PC = PD.find((CC => CC.id === oC));
-         return el(CC, null === PC || void 0 === PC ? void 0 : PC.retryShown, {
-           ...null === PC || void 0 === PC ? void 0 : PC.retryOptions,
-           useFree: lC,
-           retryOf: oC,
-           continueFrom: aC
-         })
-       },
-       onCheckKey: Jo
-     }), mo = tK(dl) ? dl.status : null, fo = null !== mo && void 0 !== mo && mo.isSuper ? mo.resetsAt : null, Go = (0, oC.useRef)({
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
-     });
-     (0, oC.useEffect)((() => {
-       if (null === fo) return;
- ... (18 more removed lines; see GitHub link above)
+         return this.deps.qq("game_server_route", jF, pF), "blocked" === jF && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
+       }
+       async check(FF) {
+         const jF = this.probeHost((0, HF.i)(FF));
+         if ("none" !== (await this.probeHost(FF)).answer) return {
+           outcome: "direct_reachable",
+           cfMs: 0
+         };
+         const {
+           answer: pF,
+           ms: oF
+         } = await jF;
+         return "ours" !== pF && "ipv6Refused" !== pF ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15627-L15649` → after: `L26258-L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26258-L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26258-L26260) · [Before (L15627-L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15627-L15649)

```diff
-       const CC = setTimeout((() => {
-         pD(Date.now())
-       }), Math.max(0, (fo - ND - 1) % 6e4 + 1 - (Date.now() - ND)));
-       return () => {
-         clearTimeout(CC)
-       }
-     }), [fo, ND]);
-     const go = Vo ? `${Vo.id}/${Vo.model.id}` : null;
-     (0, oC.useEffect)((() => {
-       jD(!1)
-     }), [go]);
-     const zo = Object.values(UC).some((CC => "" !== CC.trim())),
-       Yo = QD || XD || ED || null !== nD,
-       No = "aiAnswer" === wo || ("aiNotes" === wo || "aiGameSettings" === wo || "aiGear" === wo) && Yo ? wo : "aiPanel",
-       po = (0, oC.useRef)(null),
-       Ca = (0, oC.useRef)(null),
- ... (7 more removed lines; see GitHub link above)
+       async reportRtt(FF, jF, pF) {
+         const HF = "ours" === (await this.probeHost(FF)).answer ? await this.probeHost(FF) : null;
+         "ours" === (null === HF || void 0 === HF ? void 0 : HF.answer) ? this.deps.qq("game_server_rtt", jF, HF.ms): this.deps.qq("game_server_rtt", pF, 0)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15651-L15661` → after: `L26262-L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26262-L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26262-L26263) · [Before (L15651-L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15651-L15661)

```diff
-     }), [nD]), (0, oC.useEffect)((() => {
-       const CC = kl.current;
-       if (!nD || !CC) return;
-       CC.scrollTo({
-         top: 0
-       });
-       const DC = "settings" === nD && Fo.current ? CC.querySelector(".WorldCodeAiModelRow.Selected") : null;
-       if (DC && DC.getBoundingClientRect().bottom > CC.getBoundingClientRect().bottom && !Pv(CC, DC)) {
-         const lC = CC.getBoundingClientRect(),
-           oC = DC.getBoundingClientRect();
-         CC.scrollTop += oC.top - lC.top - (lC.height - oC.height) / 2
+       probeHost(FF) {
+         return this.deps.probe(`https://${FF}/version`, 8e3)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15663-L15693` → after: `L26265-L26313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26265-L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26265-L26313) · [Before (L15663-L15693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15663-L15693)

```diff
-       return () => {
-         CC.style.paddingBottom = ""
-       }
-     }), [nD]);
-     const {
-       disclosureRef: la,
-       gearLabelRef: oa,
-       hasGearLabel: Pa
-     } = function(CC, DC) {
-       const lC = (0, oC.useRef)(null),
-         aC = (0, oC.useRef)(null),
-         PC = (0, oC.useRef)(0),
-         [AC, KC] = (0, oC.useState)(!0);
-       return (0, oC.useLayoutEffect)((() => {
-         const DC = lC.current;
-         if (!DC || "undefined" === typeof ResizeObserver) return;
- ... (15 more removed lines; see GitHub link above)
+       stored() {
+         return function(FF) {
+           if ("object" !== typeof FF || null === FF) return null;
+           const {
+             route: jF,
+             until: pF,
+             aliasFailedOnce: HF,
+             recoveryArm: oF
+           } = FF;
+           return "cloudflare" !== jF && "direct" !== jF || "number" !== typeof pF ? null : {
+             route: jF,
+             until: pF,
+             ...!0 === HF ? {
+               aliasFailedOnce: HF
+             } : {},
+             ..."on" === oF || "holdout" === oF ? {
+ ... (33 more added lines; see GitHub link above)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15695-L15698` → after: `L26315-L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26315-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26315-L26357) · [Before (L15695-L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15695-L15698)

```diff
-       }), [CC, DC]), {
-         disclosureRef: lC,
-         gearLabelRef: aC,
-         hasGearLabel: AC
+       },
+       qq: zF.K,
+       enabled: !(0, vF.isDiscordClient)(),
+       now: Date.now,
+       random: Math.random,
+       delay: FF => new Promise((jF => {
+         setTimeout(jF, FF)
+       })),
+       sleep: tF.e,
+       seatLegs: KF.i
+     })
+   },
+   10510: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => zF,
+       e: () => CF
+ ... (27 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15700` → after: `L26359-L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26359-L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26359-L26444) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15700)

```diff
-     }(Ca, Yo), Aa = () => {
+     }
+   },
+   38852: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => EF,
+       g: () => eF
+     });
+     var HF = pF(654),
+       oF = pF(1354),
+       vF = pF(147),
+       WF = pF(7794),
+       tF = pF(1380),
+       KF = pF(1348),
+       zF = pF(38865),
+       CF = pF(23),
+       qF = pF(1335),
+ ... (70 more added lines; see GitHub link above)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15702-L15921` → after: `L26446-L26462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26446-L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26446-L26462) · [Before (L15702-L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15702-L15921)

```diff
-       VD([]), null === (CC = Cl.current) || void 0 === CC || CC.abort(), hl()
-     }, La = (0, AC.jsxs)("div", {
-       className: PC()("WorldCodeAiPanel", nD && "WorldCodeAiPanel-aiView"),
-       children: [(0, AC.jsxs)("div", {
-         className: "WorldCodeAiHeader",
-         children: [(0, AC.jsx)("span", {
-           className: "WorldCodeAiTitle",
-           children: "AI Helper"
-         }), (0, AC.jsx)("span", {
-           ref: la,
-           className: "WorldCodeAiDisclosure",
-           title: "AI can be wrong. Check its changes.",
-           children: "AI can be wrong."
-         }), Yo && (0, AC.jsx)("button", {
-           ref: po,
-           className: "WorldCodeAiLinkButton WorldCodeAiBackButton",
- ... (204 more removed lines; see GitHub link above)
+       let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : aF;
+       const vF = await FF(!1),
+         WF = fF(vF, jF);
+       if (null === WF || !0 === (null === (HF = jF.matchmadeAgain) || void 0 === HF ? void 0 : HF.call(jF))) return vF;
+       oF.reportFailure(vF);
+       const tF = oF.now();
+       if (!await async function(FF, jF, pF, HF) {
+           const {
+             route: oF
+           } = pF;
+           if (jF.aborted || pF.pageHidden() || oF.holdsAlias() || oF.aliasFailurePending() || !oF.hasAutoRetry()) return !1;
+           let vF = await pF.readFlag();
+           if (!1 === vF || jF.aborted) return !1;
+           if (!await oF.waitToRetry(jF) || pF.pageHidden()) return !1;
+           if (null === vF) {
+             if (vF = await pF.readFlag(), jF.aborted) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15923-L16464` → after: `L26464-L26547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26464-L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26464-L26547) · [Before (L15923-L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L15923-L16464)

```diff
-         }), !Yo && PD.map(((CC, DC) => {
-           var lC, aC, LC, bC, cC, hC, kC, QC;
-           const rC = Zl(CC),
-             yC = Io && (null === (lC = PD[DC - 1]) || void 0 === lC ? void 0 : lC.target.key) !== CC.target.key,
-             iC = 0 === CC.changes.length,
-             XC = iC && !!CC.failedEdits && !CC.question && !CC.worldCode,
-             RC = CC.failedEdits && (0, AC.jsx)(Eh, {
-               failed: CC.failedEdits,
-               nothingChanged: iC,
-               defaultOpen: !CC.byItself,
-               isElsewhere: !rC,
-               onRetry: CC.id !== To || bD || 0 !== OD.length ? void 0 : () => {
-                 el(dv.q, vh, {
-                   about: Zo(CC.id),
-                   failedEdits: CC.failedEdits
-                 })
- ... (526 more removed lines; see GitHub link above)
+           return !0 === vF && !pF.pageHidden() && oF.takeAutoRetry()
+         }(WF, pF, oF, tF)) return vF;
+       console.log(`Joining again after a ${WF} failure`);
+       const KF = await FF(!0);
+       return pF.aborted ? KF.isError() ? vF : KF : KF.isError() && !(0, IF.c)(KF.asError().debugResult) ? KF : (oF.reportOutcome(KF.isError() ? LF[WF].failed : LF[WF].ok, oF.now() - tF), KF.isError() && function(FF, jF) {
+         return null !== fF(FF, {
+           ...jF,
+           updateRejoin: !1
+         }) || !0 === FF.asError().debugResult.rematch
+       }(KF, jF) ? vF : KF)
+     }
+ 
+     function EF(FF) {
+       const jF = function(FF) {
+         return async function(jF, pF, KF, zF, yF, JF, RF) {
+           let {
+ ... (68 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16579-L16615` → after: `L26550-L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26550-L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26550-L26577) · [Before (L16579-L16615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16579-L16615)

```diff
-             }), (0, AC.jsx)(bC.k, {
-               className: "WorldCodeAiSend",
-               ariaLabel: "Send",
-               disabled: "" === FD.trim() || !!bD && OD.length >= 3,
-               onClick: tl,
-               children: (0, AC.jsx)(hC.b, {
-                 name: "arrow-up"
-               })
-             })]
-           })
-         })
-       }), (0, AC.jsx)(jv, {
-         step: "aiModelChip",
-         children: (0, AC.jsx)("div", {
-           className: PC()("WorldCodeAiLimit", bD && "WorldCodeAiLimit-busy"),
-           children: (0, AC.jsx)(Zv, {
- ... (21 more removed lines; see GitHub link above)
+               return oF
+             }(((FF, jF) => xF(!1, !0, FF, jF)), JF, LF);
+             return FF.isError() || (MF = FF.getValue(), TF = performance.now()), FF
+           }, aF = !(0, HF.P)(zF), VF = jF => FF({
+             place: MF,
+             userContext: yF,
+             direct: aF,
+             matchedAt: TF,
+             rematch: fF
+           }, jF), EF = () => (0, WF.o)(new URL(MF.endpoint).hostname), AF = EF() ? performance.now() : null, SF = aF ? {
+             result: await VF(JF),
+             blockedAt: null,
+             failureChecked: !1
+           } : await async function(FF, jF, pF) {
+             const HF = new qF.e(pF),
+               oF = new AbortController;
+ ... (12 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16617-L16618` → after: `L26579-L26705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26579-L26705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26579-L26705) · [Before (L16617-L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16617-L16618)

```diff
-               return ul > ND ? `Send now and it starts by itself. ${Wb(ul-ND)}` : null
-             })()
+             } finally {
+               oF.abort(), HF.unfollow()
+             }
+           }(MF.endpoint, VF, JF);
+           let wF = null !== AF && void 0 !== AF ? AF : SF.blockedAt,
+             cF = SF.result;
+           const uF = () => null === wF ? null : performance.now() - wF,
+             rF = cF.isError() && !0 === cF.asError().debugResult.rematch,
+             kF = rF && !QF;
+           let PF = null;
+           if (!cF.isError() || aF || JF.aborted || rF || null !== SF.blockedAt || SF.failureChecked || (PF = await DF.f.afterJoinFailed(MF.endpoint, cF.asError().debugResult, uF())), cF.isError() && !aF && ("reroute" === PF || !JF.aborted && (kF || null !== SF.blockedAt))) {
+             if (rF || (wF ??= performance.now(), CF.l.Hq("gameServerRouteSwitched")), JF.aborted) return dF(wF), nF();
+             console.log("Matchmaking again"), mF.matchmadeAgain = !0;
+             const FF = await fF();
+             if (FF.isError()) return FF.asError().forward();
+             if (JF.aborted) return dF(wF), nF();
+ ... (111 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16620-L16621` → after: `L26707-L27030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR26707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L26707-L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L26707-L27030) · [Before (L16620-L16621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16620-L16621)

```diff
-         })
-       })]
+         })).catch((FF => (console.error("Bad response from the matchmaking server:", FF), sF(), (0, XF.i)(FF))))
+       }(FF, jF, pF, WF, qF, CF, gF, iF).then((FF => ({
+         result: FF,
+         at: performance.now(),
+         askedAt: lF
+       })))
+     }
+ 
+     function GF(FF) {
+       const jF = JF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(FF);
+       return jF.isError() ? tF.e.errorWithCode(jF.asError().message, vF.j.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : tF.e.value(jF.getValue())
+     }
+     window.leaveGame = () => {
+       (0, ZF.i)("/")
+ ... (308 more added lines; see GitHub link above)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16623-L16640` → after: `L27032-L27037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27032-L27037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27032-L27037) · [Before (L16623-L16640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16623-L16640)

```diff
-     return (0, AC.jsx)(jv, {
-       step: No,
-       onPrevious: "aiPanel" === No ? FC : void 0,
-       children: La
-     })
-   })),
-   sh = Bh
- }, 41936: (CC, DC, lC) => {
-   lC.d(DC, {
-     d: () => LC,
-     e: () => PC,
-     i: () => aC
-   });
-   const oC = 6e3;
- 
-   function aC(CC, DC) {
- ... (2 more removed lines; see GitHub link above)
+     var HF = pF(20),
+       oF = pF(3518),
+       vF = pF(3524),
+       WF = pF(3526),
+       tF = pF(3681),
+       KF = pF(23);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16642-L16645` → after: `L27039-L27050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27039-L27050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27039-L27050) · [Before (L16642-L16645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16642-L16645)

```diff
-   function PC(CC) {
-     const DC = (null !== CC && void 0 !== CC ? CC : "").match(/-?\d+(?:\.\d+)?/g);
-     return DC && DC.length >= 3 ? [Number(DC[0]), Number(DC[1]), Number(DC[2])] : null
-   }
+     function zF(FF, jF) {
+       return (!(0, WF.b)() || 0 === FF && 0 === jF) && (0, vF.y)(oF.g.Joystick, 0, FF, jF, 0)
+     }
+     const CF = {
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
+     };
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16647-L16649` → after: `L27052-L27054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27052-L27054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27052-L27054) · [Before (L16647-L16649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16647-L16649)

```diff
-   function AC(CC, DC) {
-     return CC === DC ? String(CC) : `${CC}-${DC}`
-   }
+     function qF(FF) {
+       return FF.classList.contains("TouchKeyHit") && iF() ? null : FF.firstElementChild
+     }
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16651-L16670` → after: `L27056-L27147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27056-L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27056-L27147) · [Before (L16651-L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16651-L16670)

```diff
-   function KC(CC, DC, lC, oC) {
-     const aC = [];
-     let PC = new Map;
-     for (let AC = CC[2]; AC < CC[2] + DC; AC++) {
-       const KC = new Map;
-       let LC = CC[0];
-       for (; LC < CC[0] + DC;) {
-         const aC = oC(LC, lC, AC);
-         let vC = LC;
-         for (; vC + 1 < CC[0] + DC && oC(vC + 1, lC, AC) === aC;) vC++;
-         if (null !== aC) {
-           const CC = `${LC} ${vC} ${aC}`,
-             DC = PC.get(CC);
-           DC ? (DC.z1 = AC, PC.delete(CC), KC.set(CC, DC)) : KC.set(CC, {
-             x0: LC,
-             x1: vC,
- ... (4 more removed lines; see GitHub link above)
+     function gF(FF) {
+       return FF.classList.contains("TouchKeyHit") && !FF.classList.contains("CanvasZone") ? {
+         whole: !iF(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: lF(qF(FF))
+       }
+     }
+ 
+     function iF() {
+       return document.documentElement.classList.contains(tF.h)
+     }
+ 
+     function lF(FF) {
+       return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
+ ... (76 more added lines; see GitHub link above)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16674` → after: `L27150-L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27150-L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27150-L27157) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16674)

```diff
-       aC.push(...PC.values()), PC = KC
+     }(vF.y);
+     (0, KF.p)(tF.c, (() => {
+       yF.measure()
+     }))
+   },
+   38655: (FF, jF, pF) => {
+     function HF(FF) {
+       return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16676-L16677` → after: `L27159-L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27159-L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27159-L27169) · [Before (L16676-L16677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16676-L16677)

```diff
-     return aC.push(...PC.values()), aC.sort(((CC, DC) => CC.z0 - DC.z0 || CC.x0 - DC.x0)).map((CC => `x${AC(CC.x0,CC.x1)} z${AC(CC.z0,CC.z1)} ${CC.name}`))
-   }
+     pF.d(jF, {
+       b: () => oF,
+       c: () => KF,
+       f: () => CF,
+       h: () => tF,
+       i: () => WF,
+       l: () => zF,
+       n: () => HF,
+       q: () => vF
+     });
+     const oF = "https://discord.gg/playbloxd";
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16679-L16693` → after: `L27171-L27196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27171-L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27171-L27196) · [Before (L16679-L16693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16679-L16693)

```diff
-   function LC(CC, DC, lC, aC) {
-     let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC;
-     const LC = [CC[0] + DC - 1, CC[1] + DC - 1, CC[2] + DC - 1],
-       vC = null !== aC && aC.every(((DC, lC) => Math.floor(DC) >= CC[lC] && Math.floor(DC) <= LC[lC])),
-       bC = [`The chunk from ${CC.join(" ")} to ${LC.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-     null !== aC && bC.push(`The player's feet are at ${aC.map(Math.floor).join(" ")}, ${vC?"in this chunk":"outside this chunk"}.`);
-     const cC = [];
-     for (let oC = CC[1]; oC <= LC[1]; oC++) {
-       const aC = KC(CC, DC, oC, lC).join("; "),
-         PC = cC[cC.length - 1];
-       (null === PC || void 0 === PC ? void 0 : PC.boxes) === aC ? PC.to = oC : cC.push({
-         from: oC,
-         to: oC,
-         boxes: aC
-       })
+     function vF(FF, jF) {
+       return "download" === FF ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${FF}Title`,
+         help: `wasmUnsupported:${FF}Help${jF?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (10 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16695-L16702` → after: `L27198-L27202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27198-L27202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27198-L27202) · [Before (L16695-L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16695-L16702)

```diff
-     const hC = cC.filter((CC => "" !== CC.boxes));
-     0 === hC.length && bC.push("It is all air.");
-     let kC = bC.join("\n").length;
-     for (const oC of hC) {
-       const CC = `y${AC(oC.from,oC.to)}: ${oC.boxes}`;
-       if (kC += CC.length + 1, kC > PC) {
-         bC.push(`Cut short: the layers from y${oC.from} up aren't shown, as there are too many blocks.`);
-         break
+ 
+     function WF(FF, jF) {
+       return {
+         ...vF(FF, jF),
+         help: jF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16731-L16738` → after: `L27206-L27215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27206-L27215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27206-L27215) · [Before (L16731-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16731-L16738)

```diff
-   function LC(CC) {
-     const DC = KC(aC, CC);
-     return DC.length <= 3e4 ? {
-       url: DC,
-       sendsPrompt: !0
-     } : {
-       url: new URL(aC.url).origin,
-       sendsPrompt: !1
+     function tF(FF) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${FF}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16765-L16767` → after: `L27218-L27230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27218-L27230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27218-L27230) · [Before (L16765-L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16765-L16767)

```diff
-   function bC(CC) {
-     return `/docs/${vC(CC)}.md`
-   }
+     function KF(FF, jF) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: jF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: FF.code
+         },
+         discordLink: jF,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
+     }
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16769-L16772` → after: `L27232-L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27232-L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27232-L27242) · [Before (L16769-L16772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16769-L16772)

```diff
-   function cC(CC, DC) {
-     return `/docs/${vC(CC)}/${DC+1}.md`
-   }
-   const hC = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+     function zF() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
+     }
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16774-L16778` → after: `L27244-L27260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27244-L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27244-L27260) · [Before (L16774-L16778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16774-L16778)

```diff
-   function kC(CC) {
-     const DC = hC.exec(CC);
-     return null === DC ? null : {
-       name: DC[1],
-       part: void 0 === DC[2] ? null : Number(DC[2])
+     function CF(FF, jF, pF) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: pF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: FF.reason
+         },
+         discordLink: null === FF.name,
+         confirm: jF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   },
+   39242: (FF, jF, pF) => {
+     function HF(FF, jF) {
+ ... (1 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16783-L16788` → after: `L27263-L27291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27263-L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27263-L27291) · [Before (L16783-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16783-L16788)

```diff
-   function rC(CC) {
-     const DC = QC.exec(CC);
-     if (null === DC) return null;
-     const [, lC = "", oC] = DC;
-     return void 0 === oC ? bC(lC) : cC(lC, Number(oC) - 1)
-   }
+     function oF(FF) {
+       return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
+     }
+     pF.d(jF, {
+       e: () => oF,
+       i: () => HF
+     })
+   },
+   7794: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => KF,
+       i: () => oF,
+       k: () => vF,
+       o: () => WF,
+       q: () => tF
+     });
+ ... (13 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16790-L16791` → after: `L27293-L27698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR27293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L27293-L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/108.js#L27293-L27698) · [Before (L16790-L16791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/108.js#L16790-L16791)

```diff
-   function yC(CC) {
-     return `/docsHtml/${vC(CC)}.html`
+     function tF(FF) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(FF)
+     }
+     const KF = "ipv6_unsupported"
+   },
+   38865: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => oF
+     });
+     var HF = pF(930);
+ 
+     function oF(FF) {
+       var jF, pF;
+       return null !== (jF = null === (pF = (0, HF.j)(FF)) || void 0 === pF ? void 0 : pF.defaultListedVariation) && void 0 !== jF ? jF : FF
+     }
+   },
+ ... (390 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L130` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L7) · [Before (L4-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L130)

```diff
-   52461: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       DOCS_AGENT_PART_CHARS: () => eD.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => eD.f,
-       DOCS_LLMS_TXT_PATH: () => eD.g,
-       DOCS_LLMS_TXT_URL: () => eD.j,
-       ROOT_LLMS_TXT_PATH: () => eD.n,
-       allGamemodeSettings: () => oC.d,
-       arcadeModeStaticConfig: () => rC.e,
-       arenaStaticConfig: () => aD,
-       backroomsStaticConfig: () => oD.e,
-       battleBoxStaticConfig: () => LD,
-       bedwarsStaticConfig: () => ZC.e,
-       bloxdAggregatorConfig: () => KC.d,
-       bloxdPreprodAggregatorConfig: () => LC.e,
-       bloxdStagingAggregatorConfig: () => vC.c,
- ... (111 more removed lines; see GitHub link above)
+   6055: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => DF,
+       f: () => yF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L132-L184` → after: `L9-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L9-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L9-L64) · [Before (L132-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L132-L184)

```diff
-     var oC = lC(907),
-       aC = lC(38629),
-       PC = lC(1177),
-       AC = lC(1205),
-       KC = lC(1172),
-       LC = lC(1161),
-       vC = lC(1167),
-       bC = lC(1157),
-       cC = lC(1148),
-       hC = lC(910),
-       kC = lC(940),
-       QC = lC(915),
-       rC = lC(922),
-       yC = lC(929),
-       iC = lC(933),
-       XC = lC(944),
- ... (37 more removed lines; see GitHub link above)
+     var HF = pF(1505),
+       oF = pF(23);
+     var vF = pF(362);
+     var WF = pF(654);
+     var tF = pF(3518),
+       KF = pF(6058),
+       zF = pF(6076),
+       CF = pF(6085);
+     class qF {
+       constructor(FF, jF, pF, HF, oF, vF) {
+         this.id = FF, this.type = jF, this.parameters = pF, this.tearDownNotification = HF, this.onDonePromise = oF, this.resolveRequest = vF
+       }
+     }
+     const gF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class iF {
+       constructor(FF, jF, pF, HF, oF, vF) {
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L186-L196` → after: `L66-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L66-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L66-L813) · [Before (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L186-L196)

```diff
-         type: "Arena",
-         title: "Battle Arena",
-         description: "Fight for glory in a 2v2v2v2v2v2v2v2 arena!",
-         smallPicture: "battle_arena",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+       progressBar: class {
+         constructor(FF, jF, pF) {
+           var HF, oF, vF, WF;
+           this.resolveRequest = jF, this.tearDownNotification = pF, this.progress = 0, this.yH = void 0, this.JH = void 0, this.RH = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const tF = FF;
+           this.yH = null !== (HF = tF.yH) && void 0 !== HF ? HF : .075, this.JH = null !== (oF = tF.JH) && void 0 !== oF ? oF : 1, this.progress = null !== (vF = tF.ZH) && void 0 !== vF ? vF : 30, this.RH = null !== (WF = tF.RH) && void 0 !== WF && WF, this.parameters = tF
+         }
+         handleMouseInput(FF) {
+           FF && !this.isCompleted && (this.clickCount++, this.progress += this.JH, this.progress >= 100 && this.complete(!0))
+         }
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.yH, this.RH && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
+         }
+ ... (732 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L199-L210` → after: `L816-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L816-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L816-L821) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L199-L210)

```diff
-         type: "Arena",
-         title: "Goldrush",
-         description: "Who is the best miner?\nMine gold and deposit it at your spawn, but beware of others killing you",
-         smallPicture: "goldrushThumbnail",
-         largePicture: "goldrushThumbnailLarge",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         jump: [188],
+         crouch: [189],
+         SwapCameraZoom: [190],
+         Zoom: [191],
+         "primary-fire": [195],
+         "alt-fire": [196]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L212-L238` → after: `L823-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L823-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L823-L843) · [Before (L212-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L212-L238)

```diff
-       AD = {
-         type: "Arena",
-         title: "Walls",
-         description: "Prepare with your team before the walls comes down and you need to fight to the death!",
-         smallPicture: "wallsThumbnail2",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       KD = {
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
- ... (11 more removed lines; see GitHub link above)
+       tF = [16]
+   },
+   6085: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => tF,
+       i: () => WF,
+       j: () => zF
+     });
+     var HF = pF(3518),
+       oF = pF(3524);
+     const vF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+ 
+     function WF(FF) {
+       return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !vF.has(FF.type))
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L240-L256` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L845-L846) · [Before (L240-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L240-L256)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       LD = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         oF = FF => {
+           pF(FF.target)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L258-L312` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L848-L849) · [Before (L258-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L258-L312)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       vD = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (39 more removed lines; see GitHub link above)
+         vF = FF => {
+           pF(FF.relatedTarget)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L314-L351` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L851-L852) · [Before (L314-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L314-L351)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       kD = {
-         type: "Arena",
-         title: "Capture the Flag",
-         description: "Capture the flag to win! It's that simple!",
-         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
-         largePicture: "bloxd_capture_the_flag_thumbnail_large",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: []
-       },
-       QD = {
- ... (22 more removed lines; see GitHub link above)
+         tF = () => {
+           pF(document.activeElement)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L353-L476` → after: `L854-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L854-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L854-L862) · [Before (L353-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L353-L476)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       yD = {
-         type: "Arena",
-         title: "The Pit",
-         description: "Jump in the pit, beat everyone else!",
-         smallPicture: "thePitThumbnail",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       iD = {
- ... (108 more removed lines; see GitHub link above)
+         KF = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("focusin", oF, KF), document.addEventListener("focusout", vF, KF), document.addEventListener("keydown", tF, KF), pF(document.activeElement), () => {
+         document.removeEventListener("focusin", oF, KF), document.removeEventListener("focusout", vF, KF), document.removeEventListener("keydown", tF, KF)
+       }
+     }
+     const KF = new Map;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L479-L511` → after: `L865-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L865-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/109.js#L865-L870) · [Before (L479-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/109.js#L479-L511)

```diff
-       return `/docs/${vC(CC)}/${DC+1}.md`
-     }
-     const hC = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
- 
-     function kC(CC) {
-       const DC = hC.exec(CC);
-       return null === DC ? null : {
-         name: DC[1],
-         part: void 0 === DC[2] ? null : Number(DC[2])
-       }
-     }
-     const QC = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
- 
-     function rC(CC) {
-       const DC = QC.exec(CC);
-       if (null === DC) return null;
- ... (17 more removed lines; see GitHub link above)
+       var pF;
+       let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       KF.set(HF, (null !== (pF = KF.get(HF)) && void 0 !== pF ? pF : 0) & ~FF | jF & FF);
+       let vF = 0;
+       for (const oF of KF.values()) vF |= oF;
+       return (0, oF.C)(FF, vF & FF)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L3)

```diff
- export const ids = [10, 13, 14, 16, 17, 19, 21, 23, 24, 27, 30, 110, 155];
+ export const ids = [110];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L5-L31` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L9) · [Before (L5-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L5-L31)

```diff
-   41386: (CC, DC, lC) => {
-     var oC = {
-       "./bedwars/bedwarsClient": 41394,
-       "./bridgeBattle/bridgeBattleClient": 41402,
-       "./buildAFactory2/buildAFactory2Client": 40554,
-       "./classic/classicClient": 41408,
-       "./classic/smp2/smp2Client": 41415,
-       "./clutch/clutchClient": 41437,
-       "./containmentBreach/containmentBreachClient": 41443,
-       "./cooking/cookingClient": 41592,
-       "./defusal/defusalClient": 41600,
-       "./frontline/frontlineClient": 41602,
-       "./goalRush/goalRushClient": 41639,
-       "./greenville/greenvilleClient": 41646,
-       "./hideseek/hideseekClient": 41689,
-       "./luckyBedwars/luckyBedwarsClient": 41696,
- ... (11 more removed lines; see GitHub link above)
+   43541: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF,
+       h: () => vF
+     });
+     let HF = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L33-L34` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L11-L12) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L33-L34)

```diff
-     function aC(CC) {
-       return PC(CC).then(lC)
+     function oF() {
+       HF = performance.now()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L37-L44` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L15-L16) · [Before (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L37-L44)

```diff
-     function PC(CC) {
-       return Promise.resolve().then((() => {
-         if (!lC.o(oC, CC)) {
-           var DC = new Error("Cannot find module '" + CC + "'");
-           throw DC.code = "MODULE_NOT_FOUND", DC
-         }
-         return oC[CC]
-       }))
+     function vF(FF, jF) {
+       return jF - HF <= FF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L48-L86` → after: `L19-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L19-L41) · [Before (L48-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L48-L86)

```diff
-   40945: (CC, DC, lC) => {
-     var oC = {
-       "./animator.ts": 39131,
-       "./autoRemoveMesh.ts": 40954,
-       "./autoRotate.js": 40905,
-       "./bullet.js": 40956,
-       "./cameraShake.ts": 40959,
-       "./cape.ts": 40913,
-       "./crouchingHandler.ts": 40971,
-       "./doOnFirstTick.ts": 40962,
-       "./entityMultilineText.ts": 40974,
-       "./entityName.ts": 40982,
-       "./flashingMeshOverlay.js": 40999,
-       "./floating.ts": 41011,
-       "./forcedCameraTransition.ts": 41014,
-       "./fourLeggedMesh.ts": 40903,
- ... (23 more removed lines; see GitHub link above)
+   6058: (FF, jF, pF) => {
+     pF.d(jF, {
+       A: () => IF,
+       E: () => JF,
+       G: () => WF,
+       H: () => tF,
+       J: () => XF,
+       e: () => YF,
+       h: () => DF,
+       i: () => TF,
+       m: () => MF,
+       q: () => yF,
+       r: () => bF,
+       t: () => RF,
+       v: () => hF,
+       x: () => QF,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L90-L91` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L46) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L90-L91)

```diff
-       var DC = PC(CC);
-       return lC(DC)
+       vF = null !== FF && void 0 !== FF ? FF : oF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L94-L99` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L49-L50) · [Before (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L94-L99)

```diff
-     function PC(CC) {
-       if (!lC.o(oC, CC)) {
-         var DC = new Error("Cannot find module '" + CC + "'");
-         throw DC.code = "MODULE_NOT_FOUND", DC
-       }
-       return oC[CC]
+     function tF() {
+       return vF
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L101-L129` → after: `L52-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L52-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L52-L60) · [Before (L101-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L101-L129)

```diff
-     aC.keys = function() {
-       return Object.keys(oC)
-     }, aC.resolve = PC, CC.exports = aC, aC.id = 40945
-   },
-   41451: (CC, DC, lC) => {
-     var oC = {
-       "./breach-zero-uncaught.webp": 41457,
-       "./breach-zero.webp": 41464,
-       "./brood-father-uncaught.webp": 41469,
-       "./brood-father.webp": 41476,
-       "./carousel-uncaught.webp": 41479,
-       "./carousel.webp": 41488,
-       "./deadlock-uncaught.webp": 41494,
-       "./deadlock.webp": 41497,
-       "./doom-warlord-uncaught.webp": 41506,
-       "./doom-warlord.webp": 41514,
- ... (13 more removed lines; see GitHub link above)
+     const KF = new Set,
+       zF = new Set;
+     let CF = -1;
+     const qF = new Set,
+       gF = new Set;
+     let iF = 0,
+       lF = 0;
+     const sF = new Set,
+       ZF = new Set;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L132-L133` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L63-L65) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L132-L133)

```diff
-       var DC = PC(CC);
-       return lC(DC)
+       return KF.add(FF), () => {
+         KF.delete(FF)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L136-L139` → after: `L68-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L68-L72) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L136-L139)

```diff
-     function PC(CC) {
-       if (!lC.o(oC, CC)) {
-         var DC = new Error("Cannot find module '" + CC + "'");
-         throw DC.code = "MODULE_NOT_FOUND", DC
+     function JF(FF, jF) {
+       for (const HF of KF) try {
+         HF(FF)
+       } catch (pF) {
+         jF(pF)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L174-L191` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L76-L78) · [Before (L174-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L174-L191)

```diff
-     function jC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       var vC, bC = iC,
-         cC = XC;
-       for (vC = 0; vC < 3; vC++) {
-         var hC = 0 === vC ? lC : 1 === vC ? oC : aC;
-         bC[vC] = hC + CC[DC + vC], cC[vC] = hC + CC[DC + vC + 3]
-       }
-       if (PC[0] < cC[0] - LC && AC[0] > bC[0] + LC && PC[1] < cC[1] - LC && AC[1] > bC[1] + LC && PC[2] < cC[2] - LC && AC[2] > bC[2] + LC) return -1;
-       var kC = -1 / 0,
-         QC = 1 / 0,
-         rC = -1;
-       for (vC = 0; vC < 3; vC++) {
-         var yC = KC[vC];
-         if (0 !== yC) {
-           var EC = yC > 0 ? (bC[vC] - AC[vC]) / yC : (cC[vC] - PC[vC]) / yC,
-             xC = yC > 0 ? (cC[vC] - LC - PC[vC]) / yC : (bC[vC] + LC - AC[vC]) / yC;
- ... (2 more removed lines; see GitHub link above)
+     function RF(FF) {
+       return zF.add(FF), () => {
+         zF.delete(FF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L200-L217` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L82-L88) · [Before (L200-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L200-L217)

```diff
-     function UC(CC, DC, lC, vC) {
-       var cC = Math.sqrt(CC[0] * CC[0] + CC[1] * CC[1] + CC[2] * CC[2]);
-       if (0 === cC) return cC;
-       for (var hC = 0; hC < 3; hC++) {
-         var kC = CC[hC] >= 0,
-           QC = kC ? 1 : -1;
-         AC[hC] = QC;
-         var rC = kC ? lC[hC] : DC[hC],
-           yC = kC ? DC[hC] : lC[hC];
-         oC[hC] = yC;
-         var iC = Math.floor(rC - QC * vC);
-         aC[hC] = iC, PC[hC] = Math.floor(yC + QC * vC);
-         var XC = CC[hC] / cC;
-         bC[hC] = XC;
-         var RC = Math.abs(1 / XC);
-         KC[hC] = RC;
- ... (2 more removed lines; see GitHub link above)
+     function DF(FF, jF) {
+       const pF = CF < 0 ? 0 : FF - CF;
+       CF = FF;
+       for (const oF of zF) try {
+         oF(pF)
+       } catch (HF) {
+         jF(HF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L222-L230` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L92-L95) · [Before (L222-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L222-L230)

```diff
-     function TC(CC, DC, lC, oC, aC, PC, AC) {
-       var KC = function(CC, DC, lC, oC, aC, PC, AC, KC) {
-         for (var LC = 1 / 0, vC = -1, bC = 0; bC < CC.length; bC += 6) {
-           var cC = jC(CC, bC, DC, lC, oC, aC, PC, AC, KC);
-           cC >= 0 && (cC < LC || cC === LC && RC[0] < vC) && (LC = cC, vC = RC[0])
-         }
-         return RC[0] = vC, vC < 0 ? -1 : LC
-       }(CC, DC, lC, oC, aC, PC, AC, ZC);
-       KC >= 0 && KC < SC && (SC = KC, BC = RC[0], sC = !0)
+     function hF(FF) {
+       return qF.add(FF), () => {
+         qF.delete(FF)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L233-L237` → after: `L98-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L98-L101) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L233-L237)

```diff
-     function dC(CC, DC, lC, oC) {
-       for (var aC = 0; aC < uC; aC++)
-         if (EC[aC] === DC && xC[aC] === lC && nC[aC] === oC) return wC[aC];
-       var PC = CC(DC, lC, oC);
-       return uC < 32 && (EC[uC] = DC, xC[uC] = lC, nC[uC] = oC, wC[uC] = PC, uC++), PC
+     function bF(FF) {
+       return gF.add(FF), () => {
+         gF.delete(FF)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L240-L246` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L105-L106) · [Before (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L240-L246)

```diff
-     function MC(CC, DC, lC, oC) {
-       for (var KC = AC[0], LC = AC[1], vC = AC[2], bC = aC[0] + KC, cC = aC[1] + LC, hC = aC[2] + vC, kC = PC[0]; kC != bC; kC += KC)
-         for (var QC = PC[1]; QC != cC; QC += LC)
-           for (var rC = PC[2]; rC != hC; rC += vC) {
-             var yC = dC(CC, kC, QC, rC);
-             Array.isArray(yC) && TC(yC, kC, QC, rC, DC, lC, oC)
-           }
+     function YF(FF) {
+       OF += FF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L249-L259` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L109-L111) · [Before (L249-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L249-L259)

```diff
-     function IC(CC, DC, lC, oC, KC, LC) {
-       for (var vC = AC[0], bC = 0 === DC ? aC[0] : PC[0], cC = aC[0] + vC, hC = AC[1], kC = 1 === DC ? aC[1] : PC[1], QC = aC[1] + hC, rC = AC[2], yC = 2 === DC ? aC[2] : PC[2], iC = aC[2] + rC, XC = bC; XC != cC; XC += vC)
-         for (var RC = kC; RC != QC; RC += hC)
-           for (var EC = yC; EC != iC; EC += rC) {
-             var xC = CC(XC, RC, EC);
-             if (!1 !== xC && null !== xC && void 0 !== xC) {
-               if (!Array.isArray(xC)) return lC <= SC && (SC = lC, BC = DC, sC = !1), !0;
-               TC(xC, XC, RC, EC, oC, KC, LC)
-             }
-           }
-       return !1
+     function XF() {
+       const FF = OF;
+       return OF = 0, FF
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L263-L309` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L114-L116) · [Before (L263-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L263-L309)

```diff
-     function qC(CC, DC, lC, iC, XC, RC) {
-       var EC = vC,
-         xC = cC,
-         nC = hC,
-         wC = QC;
-       tC(DC, lC), RC || (RC = yC);
-       var jC = function(CC, DC, lC, vC, cC, hC) {
-         var QC = oC,
-           yC = PC,
-           iC = AC,
-           XC = LC,
-           RC = bC,
-           EC = 0,
-           xC = 0,
-           nC = 0,
-           wC = 0;
- ... (31 more removed lines; see GitHub link above)
+     function QF(FF) {
+       return sF.add(FF), () => {
+         sF.delete(FF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L314-L319` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L120-L122) · [Before (L314-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L314-L319)

```diff
-     function tC(CC, DC) {
-       for (var lC = vC, oC = cC, aC = hC, PC = 0; PC < 3; PC++) lC[PC] = +DC[PC], aC[PC] = +CC.max[PC], oC[PC] = +CC.base[PC];
-       for (var AC = 0; AC < 3; AC++) {
-         if (!(Number.isFinite(lC[AC]) && Math.abs(lC[AC]) <= eC)) throw FC("dir", lC, AC);
-         if (!(Number.isFinite(oC[AC]) && Math.abs(oC[AC]) <= eC)) throw FC("base", oC, AC);
-         if (!(Number.isFinite(aC[AC]) && Math.abs(aC[AC]) <= eC)) throw FC("max", aC, AC)
+     function mF(FF) {
+       return ZF.add(FF), () => {
+         ZF.delete(FF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L323-L342` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L126-L127) · [Before (L323-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L323-L342)

```diff
-     function FC(CC, DC, lC) {
-       return new Error("BLOXD VOXEL-SWEEP: non-terminating sweep rejected - " + CC + "[" + lC + "]=" + DC[lC] + " " + CC + "=[" + DC[0] + "," + DC[1] + "," + DC[2] + "]")
-     }
-     qC.checkInput = tC, CC.exports = qC
-   },
-   41936: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => LC,
-       e: () => PC,
-       i: () => aC
-     });
-     const oC = 6e3;
- 
-     function aC(CC, DC) {
-       return [Math.floor(CC[0] / DC) * DC, Math.floor(CC[1] / DC) * DC, Math.floor(CC[2] / DC) * DC]
-     }
- ... (4 more removed lines; see GitHub link above)
+     function IF() {
+       iF = 0, lF = 0, CF = -1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L346` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L131-L134) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L346)

```diff
-       return CC === DC ? String(CC) : `${CC}-${DC}`
+       if ("paced" === FF) return lF += jF, null;
+       if ("drawn" !== FF && "skipped" !== FF) return null;
+       const pF = jF + lF;
+       return lF = 0, pF
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L350-L370` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L138-L144) · [Before (L350-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L350-L370)

```diff
-       const aC = [];
-       let PC = new Map;
-       for (let AC = CC[2]; AC < CC[2] + DC; AC++) {
-         const KC = new Map;
-         let LC = CC[0];
-         for (; LC < CC[0] + DC;) {
-           const aC = oC(LC, lC, AC);
-           let vC = LC;
-           for (; vC + 1 < CC[0] + DC && oC(vC + 1, lC, AC) === aC;) vC++;
-           if (null !== aC) {
-             const CC = `${LC} ${vC} ${aC}`,
-               DC = PC.get(CC);
-             DC ? (DC.z1 = AC, PC.delete(CC), KC.set(CC, DC)) : KC.set(CC, {
-               x0: LC,
-               x1: vC,
-               z0: AC,
- ... (5 more removed lines; see GitHub link above)
+       const vF = (0, HF.j)(jF),
+         WF = FF > 0 ? performance.now() : 0;
+       for (let HF = 0; HF < FF; HF++)
+         for (const FF of sF) try {
+           FF()
+         } catch (tF) {
+           oF(tF)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L372-L391` → after: `L146-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L146-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L146-L152) · [Before (L372-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L372-L391)

```diff
-         aC.push(...PC.values()), PC = KC
-       }
-       return aC.push(...PC.values()), aC.sort(((CC, DC) => CC.z0 - DC.z0 || CC.x0 - DC.x0)).map((CC => `x${AC(CC.x0,CC.x1)} z${AC(CC.z0,CC.z1)} ${CC.name}`))
-     }
- 
-     function LC(CC, DC, lC, aC) {
-       let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC;
-       const LC = [CC[0] + DC - 1, CC[1] + DC - 1, CC[2] + DC - 1],
-         vC = null !== aC && aC.every(((DC, lC) => Math.floor(DC) >= CC[lC] && Math.floor(DC) <= LC[lC])),
-         bC = [`The chunk from ${CC.join(" ")} to ${LC.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== aC && bC.push(`The player's feet are at ${aC.map(Math.floor).join(" ")}, ${vC?"in this chunk":"outside this chunk"}.`);
-       const cC = [];
-       for (let oC = CC[1]; oC <= LC[1]; oC++) {
-         const aC = KC(CC, DC, oC, lC).join("; "),
-           PC = cC[cC.length - 1];
-         (null === PC || void 0 === PC ? void 0 : PC.boxes) === aC ? PC.to = oC : cC.push({
- ... (4 more removed lines; see GitHub link above)
+       if (FF > 0 && YF(performance.now() - WF), null !== pF) {
+         for (const FF of qF) try {
+           FF(pF)
+         } catch (tF) {
+           oF(tF)
+         }
+         iF += pF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L393-L400` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L154-L160) · [Before (L393-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L393-L400)

```diff
-       const hC = cC.filter((CC => "" !== CC.boxes));
-       0 === hC.length && bC.push("It is all air.");
-       let kC = bC.join("\n").length;
-       for (const oC of hC) {
-         const CC = `y${AC(oC.from,oC.to)}: ${oC.boxes}`;
-         if (kC += CC.length + 1, kC > PC) {
-           bC.push(`Cut short: the layers from y${oC.from} up aren't shown, as there are too many blocks.`);
-           break
+       if ("drawn" === jF) {
+         const FF = iF;
+         iF = 0;
+         for (const jF of gF) try {
+           jF(FF)
+         } catch (tF) {
+           oF(tF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L404` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L163-L167) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L404)

```diff
-       return bC.join("\n")
+       for (const HF of ZF) try {
+         HF(FF, vF)
+       } catch (tF) {
+         oF(tF)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L407` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L170) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L407)

```diff
-   41939: (CC, DC, lC) => {
+   43511: (FF, jF, pF) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L409-L410` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L172) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L409-L410)

```diff
-       b: () => oC,
-       c: () => aC
+       e: () => HF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L412-L413` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L174-L183) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L412-L413)

```diff
-     const oC = "The world isn't loaded, so no blocks can be seen.",
-       aC = "The world isn't loaded, so nothing in it can be seen."
+     const HF = {
+       stop: () => HF,
+       fade: () => HF,
+       rate: () => HF,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => HF,
+       setPannerAttr: () => HF,
+       setPosition: () => HF
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L415` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L185) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L415)

```diff
-   41373: (CC, DC, lC) => {
+   6076: (FF, jF, pF) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L417` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L187-L189) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L417)

```diff
-       e: () => ZC
+       b: () => KF,
+       c: () => vF,
+       g: () => tF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L419-L455` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L191-L192) · [Before (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L419-L455)

```diff
-     var oC = lC(2022),
-       aC = lC(1607),
-       PC = lC(81),
-       AC = lC(1214),
-       KC = lC.n(AC),
-       LC = lC(1700),
-       vC = lC(125);
-     const bC = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
-       cC = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
- 
-     function hC(CC) {
-       return "webm" === CC ? bC : cC
-     }
- 
-     function kC(CC) {
-       for (const DC of CC)
- ... (21 more removed lines; see GitHub link above)
+     var HF = pF(3518),
+       oF = pF(6079);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L459` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/110.js#L196-L197) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/110.js#L459)

```diff
-         cards: DC
+         action: jF,
+         flags: pF
```
