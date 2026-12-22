# Changed — Bundle Modifications Report (Part 009 / 134)

- **Updated at**: `2026-12-23T04:51 JST`
- **Part**: `9 / 134` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (2905 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1162. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14094-L14104` → after: `L14094-L14104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14094-L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14094-L14104) · [Before (L14094-L14104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14094-L14104)

```diff
-         const Xb = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           kb = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function Pb(FF, LF, yF) {
-           return 0 === LF.ratios.size ? [] : (0, BU.f)(FF, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, BU.u).flatMap((EF => {
-             var VF;
-             const UF = EF.index + EF[0].length,
-               ZF = Xb.exec(FF.slice(UF)),
-               pF = yF.every((FF => {
-                 let [LF, yF] = FF;
-                 return yF <= EF.index || LF >= UF
+         const lB = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           nB = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function DB(II, LI, eI) {
+           return 0 === LI.ratios.size ? [] : (0, Ea.e)(II, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Ea.o).flatMap((AI => {
+             var XI;
+             const aI = AI.index + AI[0].length,
+               KI = lB.exec(II.slice(aI)),
+               SI = eI.every((II => {
+                 let [LI, eI] = II;
+                 return eI <= AI.index || LI >= aI
```

#### 1163. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14106-L14111` → after: `L14106-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14106-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14106-L14111) · [Before (L14106-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14106-L14111)

```diff
-             if (null === ZF || !pF || !LF.ratios.has(Number(EF[1]))) return [];
-             const uF = null !== (VF = ZF[2]) && void 0 !== VF ? VF : "";
-             return ("" === uF || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(uF)) && ("" !== uF || kb.test(FF.slice(Math.max(0, EF.index - 80), EF.index))) ? [{
-               start: UF,
-               end: UF + ZF[0].length,
-               text: `${ZF[1]}as many${uF} as`
+             if (null === KI || !SI || !LI.ratios.has(Number(AI[1]))) return [];
+             const fI = null !== (XI = KI[2]) && void 0 !== XI ? XI : "";
+             return ("" === fI || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(fI)) && ("" !== fI || nB.test(II.slice(Math.max(0, AI.index - 80), AI.index))) ? [{
+               start: aI,
+               end: aI + KI[0].length,
+               text: `${KI[1]}as many${fI} as`
```

#### 1164. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14115-L14141` → after: `L14115-L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14115-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14115-L14141) · [Before (L14115-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14115-L14141)

```diff
-         const nb = 50,
-           Ib = bu,
-           Db = 3,
-           Wb = .1,
-           Kb = .05,
-           cb = 2,
-           mb = 7,
-           hb = 7,
-           zb = 14,
-           Bb = 7,
-           ob = 2;
- 
-         function sb(FF) {
-           var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF;
-           const CF = bC(FF),
-             JF = FF.stats,
- ... (11 more removed lines; see GitHub link above)
+         const OB = 50,
+           MB = Bf,
+           NB = 3,
+           ZB = .1,
+           jB = .05,
+           QB = 2,
+           iB = 7,
+           VB = 7,
+           EB = 14,
+           xB = 7,
+           YB = 2;
+ 
+         function rB(II) {
+           var LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI;
+           const HI = hH(II),
+             vI = II.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1165. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14143-L14144` → after: `L14143-L14144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14143-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14143-L14144) · [Before (L14143-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14143-L14144)

```diff
-               isBranch: !FF.isChain,
-               isOrLater: FF.isOrLater,
+               isBranch: !II.isChain,
+               isOrLater: II.isOrLater,
```

#### 1166. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14147-L14155` → after: `L14147-L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14147-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14147-L14155) · [Before (L14147-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14147-L14155)

```diff
-             wF = CF.progressions.flatMap((FF => {
-               const LF = LF => (0, eu.g)(FF.eventType, LF);
-               return FF.steps.flatMap((yF => yF.reached !== yF.to.players ? [] : [{
-                 from: LF(yF.from.value),
-                 to: LF(yF.to.value),
-                 fromPlayers: yF.from.players,
-                 toPlayers: yF.to.players,
-                 share: 100 * yF.share,
-                 group: `${FF.gameCategory}/${FF.eventType}`,
+             dI = HI.progressions.flatMap((II => {
+               const LI = LI => (0, Jf.g)(II.eventType, LI);
+               return II.steps.flatMap((eI => eI.reached !== eI.to.players ? [] : [{
+                 from: LI(eI.from.value),
+                 to: LI(eI.to.value),
+                 fromPlayers: eI.from.players,
+                 toPlayers: eI.to.players,
+                 share: 100 * eI.share,
+                 group: `${II.gameCategory}/${II.eventType}`,
```

#### 1167. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14159-L14160` → after: `L14159-L14160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14159-L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14159-L14160) · [Before (L14159-L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14159-L14160)

```diff
-                   gameCategory: FF.gameCategory,
-                   eventType: FF.eventType,
+                   gameCategory: II.gameCategory,
+                   eventType: II.eventType,
```

#### 1168. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14165-L14166` → after: `L14165-L14166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14165-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14165-L14166) · [Before (L14165-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14165-L14166)

```diff
-           let aF = null;
-           if ("dropoff" === (null === QF || void 0 === QF ? void 0 : QF.kind)) aF = {
+           let CI = null;
+           if ("dropoff" === (null === pI || void 0 === pI ? void 0 : pI.kind)) CI = {
```

#### 1169. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14168` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14168) · [Before (L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14168)

```diff
-             minute: QF.minute.minute
+             minute: pI.minute.minute
```

#### 1170. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14170` → after: `L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14170) · [Before (L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14170)

```diff
-           else if ("flowStep" === (null === QF || void 0 === QF ? void 0 : QF.kind)) aF = {
+           else if ("flowStep" === (null === pI || void 0 === pI ? void 0 : pI.kind)) CI = {
```

#### 1171. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14172-L14173` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14172-L14173) · [Before (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14172-L14173)

```diff
-             from: (0, eu.k)(QF.step.from),
-             to: (0, eu.k)(QF.step.to)
+             from: (0, Jf.i)(pI.step.from),
+             to: (0, Jf.i)(pI.step.to)
```

#### 1172. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14175` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14175) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14175)

```diff
-           else if ("progressStep" === (null === QF || void 0 === QF ? void 0 : QF.kind)) {
+           else if ("progressStep" === (null === pI || void 0 === pI ? void 0 : pI.kind)) {
```

#### 1173. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14177-L14179` → after: `L14177-L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14177-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14177-L14179) · [Before (L14177-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14177-L14179)

```diff
-               eventType: FF
-             } = QF.progression;
-             aF = {
+               eventType: II
+             } = pI.progression;
+             CI = {
```

#### 1174. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14181-L14182` → after: `L14181-L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14181-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14181-L14182) · [Before (L14181-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14181-L14182)

```diff
-               from: (0, eu.g)(FF, QF.step.from.value),
-               to: (0, eu.g)(FF, QF.step.to.value)
+               from: (0, Jf.g)(II, pI.step.from.value),
+               to: (0, Jf.g)(II, pI.step.to.value)
```

#### 1175. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14184` → after: `L14184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14184) · [Before (L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14184)

```diff
-           } else "playsFalling" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (aF = {
+           } else "playsFalling" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (CI = {
```

#### 1176. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14187-L14190` → after: `L14187-L14190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14187-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14187-L14190) · [Before (L14187-L14190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14187-L14190)

```diff
-           const RF = null === JF ? [] : (0, UL.X)(JF).slice(-zb),
-             qF = null !== (ZF = null === GF || void 0 === GF ? void 0 : GF.avgSessionMs) && void 0 !== ZF ? ZF : null,
-             gF = null !== (pF = null === GF || void 0 === GF ? void 0 : GF.sessionsPerPlayer) && void 0 !== pF ? pF : null,
-             fF = null !== (uF = null === GF || void 0 === GF ? void 0 : GF.avgDailyPlays) && void 0 !== uF ? uF : null;
+           const wI = null === vI ? [] : (0, aL.S)(vI).slice(-EB),
+             mI = null !== (KI = null === cI || void 0 === cI ? void 0 : cI.avgSessionMs) && void 0 !== KI ? KI : null,
+             UI = null !== (SI = null === cI || void 0 === cI ? void 0 : cI.sessionsPerPlayer) && void 0 !== SI ? SI : null,
+             sI = null !== (fI = null === cI || void 0 === cI ? void 0 : cI.avgDailyPlays) && void 0 !== fI ? fI : null;
```

#### 1177. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14192-L14197` → after: `L14192-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14192-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14192-L14197) · [Before (L14192-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14192-L14197)

```diff
-             dailyPlays: fF,
-             weeklyPlayers: null === JF || JF.rankingWindow.days !== hb ? null : JF.rankingWindow.uniquePlayers,
-             sessions: null === bF || null === vF ? null : {
-               days: bF.days,
-               percents: vF.points.map((FF => FF.percent)),
-               typicalPercents: null !== (HF = null === (NF = FF.baseline) || void 0 === NF ? void 0 : NF.dropoffCurve.survivalPercents.map((FF => FF.p50))) && void 0 !== HF ? HF : []
+             dailyPlays: sI,
+             weeklyPlayers: null === vI || vI.rankingWindow.days !== VB ? null : vI.rankingWindow.uniquePlayers,
+             sessions: null === BI || null === hI ? null : {
+               days: BI.days,
+               percents: hI.points.map((II => II.percent)),
+               typicalPercents: null !== (GI = null === (uI = II.baseline) || void 0 === uI ? void 0 : uI.dropoffCurve.survivalPercents.map((II => II.p50))) && void 0 !== GI ? GI : []
```

#### 1178. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14199-L14201` → after: `L14199-L14201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14199-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14199-L14201) · [Before (L14199-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14199-L14201)

```diff
-             averageSessionMinutes: null === qF ? null : {
-               now: qF / 6e4,
-               typical: null === eF ? null : eF.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === mI ? null : {
+               now: mI / 6e4,
+               typical: null === JI ? null : JI.sessionMs.p50 / 6e4
```

#### 1179. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14203-L14206` → after: `L14203-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14203-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14203-L14206) · [Before (L14203-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14203-L14206)

```diff
-             sessionsPerPlayer: null === gF || null === JF ? null : {
-               now: gF,
-               typical: null !== (rF = null === eF || void 0 === eF ? void 0 : eF.sessionsPerPlayer.p50) && void 0 !== rF ? rF : null,
-               days: JF.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === UI || null === vI ? null : {
+               now: UI,
+               typical: null !== (yI = null === JI || void 0 === JI ? void 0 : JI.sessionsPerPlayer.p50) && void 0 !== yI ? yI : null,
+               days: vI.sessionsPerPlayerWindowDays
```

#### 1180. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14208-L14210` → after: `L14208-L14210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14208-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14208-L14210) · [Before (L14208-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14208-L14210)

```diff
-             playsPerDay: null === fF ? null : {
-               now: fF,
-               typical: "playsFalling" === (null === QF || void 0 === QF ? void 0 : QF.kind) ? QF.previous : null !== (AF = null === eF || void 0 === eF ? void 0 : eF.dailyPlays.p50) && void 0 !== AF ? AF : null
+             playsPerDay: null === sI ? null : {
+               now: sI,
+               typical: "playsFalling" === (null === pI || void 0 === pI ? void 0 : pI.kind) ? pI.previous : null !== (TI = null === JI || void 0 === JI ? void 0 : JI.dailyPlays.p50) && void 0 !== TI ? TI : null
```

#### 1181. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14213-L14214` → after: `L14213-L14214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14213-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14213-L14214) · [Before (L14213-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14213-L14214)

```diff
-               plays: RF.flatMap((FF => null === FF.plays ? [] : [FF.plays])),
-               sessionMinutes: RF.flatMap((FF => null === FF.avgSessionMs ? [] : [FF.avgSessionMs / 6e4]))
+               plays: wI.flatMap((II => null === II.plays ? [] : [II.plays])),
+               sessionMinutes: wI.flatMap((II => null === II.avgSessionMs ? [] : [II.avgSessionMs / 6e4]))
```

#### 1182. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14216-L14222` → after: `L14216-L14222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14216-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14216-L14222) · [Before (L14216-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14216-L14222)

```diff
-             flowSteps: MF,
-             progressSteps: wF,
-             problem: aF,
-             deaths: gA(FF),
-             heatmapEvents: FF.heatmaps.map((FF => ({
-               gameCategory: FF.gameCategoryId,
-               eventTypes: [...new Set(FF.events.map((FF => FF.eventType)))]
+             flowSteps: zI,
+             progressSteps: dI,
+             problem: CI,
+             deaths: sT(II),
+             heatmapEvents: II.heatmaps.map((II => ({
+               gameCategory: II.gameCategoryId,
+               eventTypes: [...new Set(II.events.map((II => II.eventType)))]
```

#### 1183. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14224-L14225` → after: `L14224-L14225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14224-L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14224-L14225) · [Before (L14224-L14225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14224-L14225)

```diff
-             places: he(FF),
-             loggedValues: sU(FF)
+             places: VJ(II),
+             loggedValues: Ya(II)
```

#### 1184. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14229-L14232` → after: `L14229-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14229-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14229-L14232) · [Before (L14229-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14229-L14232)

```diff
-         function Sb(FF) {
-           return [...FF.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((FF => {
-             const LF = Xy(FF[1]);
-             return null === LF ? [] : [LF.key]
+         function RB(II) {
+           return [...II.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((II => {
+             const LI = Fe(II[1]);
+             return null === LI ? [] : [LI.key]
```

#### 1185. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14236-L14238` → after: `L14236-L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14236-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14236-L14238) · [Before (L14236-L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14236-L14238)

```diff
-         function lb(FF) {
-           const LF = FF => FF.flatMap((FF => [FF.text, ...LF(FF.children)]));
-           return FF.blocks.flatMap((FF => "paragraph" === FF.kind ? [FF.text] : "list" === FF.kind ? LF(FF.items) : []))
+         function qB(II) {
+           const LI = II => II.flatMap((II => [II.text, ...LI(II.children)]));
+           return II.blocks.flatMap((II => "paragraph" === II.kind ? [II.text] : "list" === II.kind ? LI(II.items) : []))
```

#### 1186. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14241-L14243` → after: `L14241-L14243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14241-L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14241-L14243) · [Before (L14241-L14243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14241-L14243)

```diff
-         function Ob(FF, LF) {
-           const yF = (0, zU.k)(LF.toLowerCase());
-           return (0, BU.f)(FF.toLowerCase(), new RegExp(`${yF}(?![\\w])`), (0, BU.m)("\\w")).length > 0
+         function tB(II, LI) {
+           const eI = (0, Va.g)(LI.toLowerCase());
+           return (0, Ea.e)(II.toLowerCase(), new RegExp(`${eI}(?![\\w])`), (0, Ea.i)("\\w")).length > 0
```

#### 1187. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14246-L14250` → after: `L14246-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14246-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14246-L14250) · [Before (L14246-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14246-L14250)

```diff
-         function jb(FF, LF, yF) {
-           var EF;
-           const VF = FF.filter((FF => Ob(LF, FF.from) && Ob(LF, FF.to))).sort(((FF, LF) => LF.fromPlayers - FF.fromPlayers)),
-             UF = null === yF || "flowStep" !== yF.kind && "progressStep" !== yF.kind ? void 0 : FF.find((FF => FF.from === yF.from && FF.to === yF.to));
-           return void 0 === UF || 0 !== VF.length && !VF.includes(UF) ? null !== (EF = VF[0]) && void 0 !== EF ? EF : null : UF
+         function gB(II, LI, eI) {
+           var AI;
+           const XI = II.filter((II => tB(LI, II.from) && tB(LI, II.to))).sort(((II, LI) => LI.fromPlayers - II.fromPlayers)),
+             aI = null === eI || "flowStep" !== eI.kind && "progressStep" !== eI.kind ? void 0 : II.find((II => II.from === eI.from && II.to === eI.to));
+           return void 0 === aI || 0 !== XI.length && !XI.includes(aI) ? null !== (AI = XI[0]) && void 0 !== AI ? AI : null : aI
```

#### 1188. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14253-L14254` → after: `L14253-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14253-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14253-L14254) · [Before (L14253-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14253-L14254)

```diff
-         function Yb(FF) {
-           return FF < 100 ? Math.max(10, 10 * Math.round(FF / 10)) : Number(FF.toPrecision(2))
+         function PB(II) {
+           return II < 100 ? Math.max(10, 10 * Math.round(II / 10)) : Number(II.toPrecision(2))
```

#### 1189. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14257-L14258` → after: `L14257-L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14257-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14257-L14258) · [Before (L14257-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14257-L14258)

```diff
-         function xb(FF) {
-           return FF < 1e3 ? Math.round(FF) : Number(FF.toPrecision(2))
+         function bB(II) {
+           return II < 1e3 ? Math.round(II) : Number(II.toPrecision(2))
```

#### 1190. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14261-L14263` → after: `L14261-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14261-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14261-L14263) · [Before (L14261-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14261-L14263)

```diff
-         function Tb(FF, LF) {
-           const yF = Math.max(Db, null === LF ? 0 : (LF - FF) * Wb);
-           return Math.min(99, Math.round(FF + yF))
+         function kB(II, LI) {
+           const eI = Math.max(NB, null === LI ? 0 : (LI - II) * ZB);
+           return Math.min(99, Math.round(II + eI))
```

#### 1191. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14266-L14267` → after: `L14266-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14266-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14266-L14267) · [Before (L14266-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14266-L14267)

```diff
-         function ib(FF, LF, yF) {
-           return FF + Math.max(FF * Kb, null === LF ? 0 : (LF - FF) * Wb, yF)
+         function oB(II, LI, eI) {
+           return II + Math.max(II * jB, null === LI ? 0 : (LI - II) * ZB, eI)
```

#### 1192. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14269` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14269) · [Before (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14269)

```diff
-         const db = {
+         const Ih = {
```

#### 1193. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14280-L14284` → after: `L14280-L14284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14280-L14284) · [Before (L14280-L14284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14280-L14284)

```diff
-           Fv = `(\\d{1,2}|${Object.keys(db).join("|")})`,
-           Lv = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Fv}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           yv = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b|\\b${Fv}[\\s-]*minute mark\\b`, "i"),
-           Ev = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Fv}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           Vv = [2, 5, 10, 20, 30];
+           Lh = `(\\d{1,2}|${Object.keys(Ih).join("|")})`,
+           eh = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${Lh}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${Lh}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           Ah = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${Lh}[\\s-]*min(?:ute)?s?\\b|\\b${Lh}[\\s-]*minute mark\\b`, "i"),
+           Xh = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${Lh}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           ah = [2, 5, 10, 20, 30];
```

#### 1194. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14286-L14288` → after: `L14286-L14288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14286-L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14286-L14288) · [Before (L14286-L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14286-L14288)

```diff
-         function Uv(FF) {
-           var LF;
-           return null !== (LF = db[FF.toLowerCase()]) && void 0 !== LF ? LF : Number(FF)
+         function Kh(II) {
+           var LI;
+           return null !== (LI = Ih[II.toLowerCase()]) && void 0 !== LI ? LI : Number(II)
```

#### 1195. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14291-L14292` → after: `L14291-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14291-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14291-L14292) · [Before (L14291-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14291-L14292)

```diff
-         function Zv(FF, LF) {
-           return null === LF || LF * FF < nb ? null : {
+         function Sh(II, LI) {
+           return null === LI || LI * II < OB ? null : {
```

#### 1196. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14294-L14295` → after: `L14294-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14294-L14295) · [Before (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14294-L14295)

```diff
-             days: FF,
-             count: Yb(LF * FF),
+             days: II,
+             count: PB(LI * II),
```

#### 1197. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14300-L14303` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14300-L14303) · [Before (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14300-L14303)

```diff
-         function pv(FF) {
-           if (FF.length < Bb) return null;
-           const LF = FF.slice(1).reduce(((LF, yF, EF) => LF + (yF - FF[EF]) ** 2), 0) / (2 * (FF.length - 1)),
-             yF = FF.slice(-mb);
+         function fh(II) {
+           if (II.length < xB) return null;
+           const LI = II.slice(1).reduce(((LI, eI, AI) => LI + (eI - II[AI]) ** 2), 0) / (2 * (II.length - 1)),
+             eI = II.slice(-iB);
```

#### 1198. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14305-L14307` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14305-L14307) · [Before (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14305-L14307)

```diff
-             low: Math.min(...yF),
-             high: Math.max(...yF),
-             averageMargin: ob * Math.sqrt(LF / mb)
+             low: Math.min(...eI),
+             high: Math.max(...eI),
+             averageMargin: YB * Math.sqrt(LI / iB)
```

#### 1199. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14311-L14312` → after: `L14311-L14312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14311-L14312) · [Before (L14311-L14312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14311-L14312)

```diff
-         function uv(FF, LF) {
-           return null === FF || FF <= 0 || FF * mb < nb ? null : null !== LF ? {
+         function Gh(II, LI) {
+           return null === II || II <= 0 || II * iB < OB ? null : null !== LI ? {
```

#### 1200. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14314` → after: `L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14314) · [Before (L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14314)

```diff
-             days: mb,
+             days: iB,
```

#### 1201. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14316-L14317` → after: `L14316-L14317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14316-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14316-L14317) · [Before (L14316-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14316-L14317)

```diff
-               low: LF.low,
-               high: LF.high
+               low: LI.low,
+               high: LI.high
```

#### 1202. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14321)

```diff
-             days: Math.min(mb, Math.max(cb, Math.ceil(nb / FF))),
+             days: Math.min(iB, Math.max(QB, Math.ceil(OB / II))),
```

#### 1203. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14326-L14336` → after: `L14326-L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14326-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14326-L14336) · [Before (L14326-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14326-L14336)

```diff
-         function Hv(FF, LF) {
-           var yF, EF;
-           const VF = (null !== FF && void 0 !== FF ? FF : "").split("\n").filter((FF => "" !== FF.trim())),
-             UF = 1 === VF.length ? (0, QH.e)(VF[0]) : null;
-           if (null === UF || null === LF) return null;
-           let ZF = UF.path,
-             pF = null !== (yF = LF.get(ZF)) && void 0 !== yF ? yF : null;
-           if (null === pF && !ZF.includes(".")) {
-             const FF = [...LF].filter((FF => {
-               let [LF] = FF;
-               return LF.endsWith(`.${UF.path}`)
+         function uh(II, LI) {
+           var eI, AI;
+           const XI = (null !== II && void 0 !== II ? II : "").split("\n").filter((II => "" !== II.trim())),
+             aI = 1 === XI.length ? (0, zG.i)(XI[0]) : null;
+           if (null === aI || null === LI) return null;
+           let KI = aI.path,
+             SI = null !== (eI = LI.get(KI)) && void 0 !== eI ? eI : null;
+           if (null === SI && !KI.includes(".")) {
+             const II = [...LI].filter((II => {
+               let [LI] = II;
+               return LI.endsWith(`.${aI.path}`)
```

#### 1204. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14338` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14338) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14338)

```diff
-             ZF = 1 === FF.length ? FF[0][0] : ZF, pF = 1 === FF.length ? FF[0][1] : null
+             KI = 1 === II.length ? II[0][0] : KI, SI = 1 === II.length ? II[0][1] : null
```

#### 1205. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14340-L14343` → after: `L14340-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14340-L14343) · [Before (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14340-L14343)

```diff
-           const uF = null === pF ? null : null === (EF = (0, QH.e)(pF)) || void 0 === EF ? void 0 : EF.value,
-             HF = FF => FF.replace(/\s+/g, "");
-           if (null === pF || void 0 === uF || null === uF || HF(uF) === HF(UF.value)) return null;
-           const NF = ZF.lastIndexOf(".");
+           const fI = null === SI ? null : null === (AI = (0, zG.i)(SI)) || void 0 === AI ? void 0 : AI.value,
+             GI = II => II.replace(/\s+/g, "");
+           if (null === SI || void 0 === fI || null === fI || GI(fI) === GI(aI.value)) return null;
+           const uI = KI.lastIndexOf(".");
```

#### 1206. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14345-L14346` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14345-L14346) · [Before (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14345-L14346)

```diff
-             line: pF,
-             inside: -1 === NF ? null : ZF.slice(0, NF)
+             line: SI,
+             inside: -1 === uI ? null : KI.slice(0, uI)
```

#### 1207. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14350-L14355` → after: `L14350-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14350-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14350-L14355) · [Before (L14350-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14350-L14355)

```diff
-         function Nv(FF) {
-           var LF, yF;
-           const EF = null === FF ? null : null !== (LF = null !== (yF = (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, BU.m)("\\w.,"))[0]) && void 0 !== yF ? yF : (0, BU.f)(FF, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === EF ? null : {
-             now: Number(EF[1].replace(/,/g, "")),
-             target: Number(EF[2].replace(/,/g, ""))
+         function yh(II) {
+           var LI, eI;
+           const AI = null === II ? null : null !== (LI = null !== (eI = (0, Ea.e)(II, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Ea.i)("\\w.,"))[0]) && void 0 !== eI ? eI : (0, Ea.e)(II, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === AI ? null : {
+             now: Number(AI[1].replace(/,/g, "")),
+             target: Number(AI[2].replace(/,/g, ""))
```

#### 1208. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14359-L14360` → after: `L14359-L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14359-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14359-L14360) · [Before (L14359-L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14359-L14360)

```diff
-         function rv(FF) {
-           return "playersStillPlaying" === FF ? "sessionDropoff" : FF
+         function Th(II) {
+           return "playersStillPlaying" === II ? "sessionDropoff" : II
```

#### 1209. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14363-L14365` → after: `L14363-L14365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14363-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14363-L14365) · [Before (L14363-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14363-L14365)

```diff
-         function Av(FF, LF, yF, EF) {
-           let VF = null;
-           if (null !== LF) VF = rv(LF.statKey) === rv(yF) ? Nv(LF.change) : null;
+         function Hh(II, LI, eI, AI) {
+           let XI = null;
+           if (null !== LI) XI = Th(LI.statKey) === Th(eI) ? yh(LI.change) : null;
```

#### 1210. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14367-L14387` → after: `L14367-L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14367-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14367-L14387) · [Before (L14367-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14367-L14387)

```diff
-             var UF;
-             const LF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && null !== Nv(FF)));
-             VF = null !== (UF = Nv(FF.target)) && void 0 !== UF ? UF : Nv(null !== LF && void 0 !== LF ? LF : null)
-           }
-           return null === VF || ! function(FF, LF) {
-             return Math.abs(FF - LF) <= (LF >= 10 ? Math.max(.5, .01 * LF) : .05) + 1e-9
-           }(VF.now, EF) || VF.target <= EF ? null : VF.target
-         }
- 
-         function Cv(FF, LF, yF, EF) {
-           var VF, UF, ZF;
-           const pF = function(FF, LF) {
-             const yF = null === FF.target ? void 0 : Sb(FF.target)[0];
-             if (void 0 !== yF) return yF;
-             if (null !== LF) return LF.statKey;
-             const EF = lb(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && Sb(FF).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var aI;
+             const LI = qB(II).find((II => /\b(check|target|aim)\b/i.test(II) && null !== yh(II)));
+             XI = null !== (aI = yh(II.target)) && void 0 !== aI ? aI : yh(null !== LI && void 0 !== LI ? LI : null)
+           }
+           return null === XI || ! function(II, LI) {
+             return Math.abs(II - LI) <= (LI >= 10 ? Math.max(.5, .01 * LI) : .05) + 1e-9
+           }(XI.now, AI) || XI.target <= AI ? null : XI.target
+         }
+ 
+         function vh(II, LI, eI, AI) {
+           var XI, aI, KI;
+           const SI = function(II, LI) {
+             const eI = null === II.target ? void 0 : RB(II.target)[0];
+             if (void 0 !== eI) return eI;
+             if (null !== LI) return LI.statKey;
+             const AI = qB(II).find((II => /\b(check|target|aim)\b/i.test(II) && RB(II).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1211. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14390-L14409` → after: `L14390-L14409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14390-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14390-L14409) · [Before (L14390-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14390-L14409)

```diff
-                 var VF, UF, ZF;
-                 const FF = EF.sessions;
-                 if (null === FF) return null;
-                 const yF = function(FF) {
-                     var LF;
-                     if (null === FF) return null;
-                     if (/\bfirst minute\b/i.test(FF)) return 1;
-                     const yF = FF.replace(/\[\[[^\]]*\]\]/g, ""),
-                       EF = null !== (LF = (0, BU.f)(yF, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, BU.m)("\\w."))[0]) && void 0 !== LF ? LF : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(yF);
-                     return null === EF ? null : Number(EF[1])
-                   }(LF.target),
-                   pF = null === yF ? function(FF, LF) {
-                     var yF;
-                     if (null === FF) return null;
-                     const EF = FF => FF >= 1 && void 0 !== LF[FF],
-                       VF = Ev.exec(FF);
- ... (4 more removed lines; see GitHub link above)
+                 var XI, aI, KI;
+                 const II = AI.sessions;
+                 if (null === II) return null;
+                 const eI = function(II) {
+                     var LI;
+                     if (null === II) return null;
+                     if (/\bfirst minute\b/i.test(II)) return 1;
+                     const eI = II.replace(/\[\[[^\]]*\]\]/g, ""),
+                       AI = null !== (LI = (0, Ea.e)(eI, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Ea.i)("\\w."))[0]) && void 0 !== LI ? LI : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(eI);
+                     return null === AI ? null : Number(AI[1])
+                   }(LI.target),
+                   SI = null === eI ? function(II, LI) {
+                     var eI;
+                     if (null === II) return null;
+                     const AI = II => II >= 1 && void 0 !== LI[II],
+                       XI = Xh.exec(II);
+ ... (4 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14413-L14420` → after: `L14413-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14413-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14413-L14420) · [Before (L14413-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14413-L14420)

```diff
-                     for (const pF of Lv) {
-                       const LF = pF.exec(FF);
-                       if (null !== LF) {
-                         const FF = Uv(LF[1]),
-                           yF = Vv.find((LF => LF > FF && EF(LF)));
-                         return void 0 === yF ? null : {
-                           minutes: yF,
-                           after: FF
+                     for (const SI of eh) {
+                       const LI = SI.exec(II);
+                       if (null !== LI) {
+                         const II = Kh(LI[1]),
+                           eI = ah.find((LI => LI > II && AI(LI)));
+                         return void 0 === eI ? null : {
+                           minutes: eI,
+                           after: II
```

#### 1213. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14424-L14427` → after: `L14424-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14424-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14424-L14427) · [Before (L14424-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14424-L14427)

```diff
-                     const UF = yv.exec(FF),
-                       ZF = null === UF ? null : Uv(null !== (yF = UF[1]) && void 0 !== yF ? yF : UF[2]);
-                     return null !== ZF && EF(ZF) ? {
-                       minutes: ZF,
+                     const aI = Ah.exec(II),
+                       KI = null === aI ? null : Kh(null !== (eI = aI[1]) && void 0 !== eI ? eI : aI[2]);
+                     return null !== KI && AI(KI) ? {
+                       minutes: KI,
```

#### 1214. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14430-L14435` → after: `L14430-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14430-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14430-L14435) · [Before (L14430-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14430-L14435)

```diff
-                   }(LF.title, FF.percents) : null,
-                   uF = null !== (VF = null !== yF && void 0 !== yF ? yF : null === pF || void 0 === pF ? void 0 : pF.minutes) && void 0 !== VF ? VF : "dropoff" === (null === (UF = EF.problem) || void 0 === UF ? void 0 : UF.kind) ? EF.problem.minute : UL.i,
-                   HF = FF.percents[uF],
-                   NF = Zv(FF.days, EF.dailyPlays);
-                 return void 0 === HF || uF < 1 || null === NF ? null : {
-                   measure: null === pF || null === pF.after ? {
+                   }(LI.title, II.percents) : null,
+                   fI = null !== (XI = null !== eI && void 0 !== eI ? eI : null === SI || void 0 === SI ? void 0 : SI.minutes) && void 0 !== XI ? XI : "dropoff" === (null === (aI = AI.problem) || void 0 === aI ? void 0 : aI.kind) ? AI.problem.minute : aL.j,
+                   GI = II.percents[fI],
+                   uI = Sh(II.days, AI.dailyPlays);
+                 return void 0 === GI || fI < 1 || null === uI ? null : {
+                   measure: null === SI || null === SI.after ? {
```

#### 1215. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14437` → after: `L14437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14437) · [Before (L14437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14437)

```diff
-                     minutes: uF
+                     minutes: fI
```

#### 1216. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14440-L14441` → after: `L14440-L14441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14440-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14440-L14441) · [Before (L14440-L14441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14440-L14441)

```diff
-                     minutes: uF,
-                     after: pF.after
+                     minutes: fI,
+                     after: SI.after
```

#### 1217. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14443-L14445` → after: `L14443-L14445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14443-L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14443-L14445) · [Before (L14443-L14445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14443-L14445)

```diff
-                   now: Math.round(HF),
-                   helped: Tb(HF, null !== (ZF = FF.typicalPercents[uF]) && void 0 !== ZF ? ZF : null),
-                   wait: NF
+                   now: Math.round(GI),
+                   helped: kB(GI, null !== (KI = II.typicalPercents[fI]) && void 0 !== KI ? KI : null),
+                   wait: uI
```

#### 1218. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14449-L14454` → after: `L14449-L14454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14449-L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14449-L14454) · [Before (L14449-L14454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14449-L14454)

```diff
-                 const FF = jb(EF.flowSteps, yF, EF.problem);
-                 if (null === FF || FF.fromPlayers < Ib) return null;
-                 const LF = function(FF, LF, yF) {
-                     const EF = Math.max(LF.fromPlayers, ...FF.filter((FF => FF.group === LF.group)).map((FF => FF.fromPlayers)));
-                     return null === yF || yF <= 0 || EF <= yF ? {
-                       players: LF.fromPlayers,
+                 const II = gB(AI.flowSteps, eI, AI.problem);
+                 if (null === II || II.fromPlayers < MB) return null;
+                 const LI = function(II, LI, eI) {
+                     const AI = Math.max(LI.fromPlayers, ...II.filter((II => II.group === LI.group)).map((II => II.fromPlayers)));
+                     return null === eI || eI <= 0 || AI <= eI ? {
+                       players: LI.fromPlayers,
```

#### 1219. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14457` → after: `L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14457) · [Before (L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14457)

```diff
-                       players: LF.fromPlayers * yF / EF,
+                       players: LI.fromPlayers * eI / AI,
```

#### 1220. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14460-L14462` → after: `L14460-L14462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14460-L14462) · [Before (L14460-L14462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14460-L14462)

```diff
-                   }(EF.flowSteps, FF, EF.weeklyPlayers),
-                   VF = LF.isScaled && LF.players < 100 ? Math.round(LF.players) : Yb(LF.players),
-                   UF = {
+                   }(AI.flowSteps, II, AI.weeklyPlayers),
+                   XI = LI.isScaled && LI.players < 100 ? Math.round(LI.players) : PB(LI.players),
+                   aI = {
```

#### 1221. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14464-L14465` → after: `L14464-L14465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14464-L14465) · [Before (L14464-L14465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14464-L14465)

```diff
-                     days: hb,
-                     count: VF,
+                     days: VB,
+                     count: XI,
```

#### 1222. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14471-L14473` → after: `L14471-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14471-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14471-L14473) · [Before (L14471-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14471-L14473)

```diff
-                     from: FF.from,
-                     to: FF.to,
-                     isOrLater: FF.isOrLater
+                     from: II.from,
+                     to: II.to,
+                     isOrLater: II.isOrLater
```

#### 1223. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14475-L14477` → after: `L14475-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14475-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14475-L14477) · [Before (L14475-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14475-L14477)

```diff
-                   now: Math.round(FF.share),
-                   helped: Tb(FF.share, Gv(EF.flowSteps, FF)),
-                   wait: UF
+                   now: Math.round(II.share),
+                   helped: kB(II.share, Jh(AI.flowSteps, II)),
+                   wait: aI
```

#### 1224. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14481-L14485` → after: `L14481-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14481-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14481-L14485) · [Before (L14481-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14481-L14485)

```diff
-                 const FF = jb(EF.progressSteps, yF, EF.problem);
-                 if (null === FF || FF.fromPlayers < Ib) return null;
-                 const LF = Tb(FF.share, Gv(EF.progressSteps, FF)),
-                   VF = null !== EF.weeklyPlayers ? 2 * EF.weeklyPlayers / hb : null === EF.dailyPlays ? 1 / 0 : 2 * EF.dailyPlays,
-                   UF = Yb(Math.max(nb, Math.min(.1 * FF.fromPlayers, VF)));
+                 const II = gB(AI.progressSteps, eI, AI.problem);
+                 if (null === II || II.fromPlayers < MB) return null;
+                 const LI = kB(II.share, Jh(AI.progressSteps, II)),
+                   XI = null !== AI.weeklyPlayers ? 2 * AI.weeklyPlayers / VB : null === AI.dailyPlays ? 1 / 0 : 2 * AI.dailyPlays,
+                   aI = PB(Math.max(OB, Math.min(.1 * II.fromPlayers, XI)));
```

#### 1225. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14489-L14492` → after: `L14489-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14489-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14489-L14492) · [Before (L14489-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14489-L14492)

```diff
-                     from: FF.from,
-                     to: FF.to,
-                     fromPlayers: FF.fromPlayers,
-                     toPlayers: FF.toPlayers
+                     from: II.from,
+                     to: II.to,
+                     fromPlayers: II.fromPlayers,
+                     toPlayers: II.toPlayers
```

#### 1226. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14494-L14496` → after: `L14494-L14496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14494-L14496) · [Before (L14494-L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14494-L14496)

```diff
-                   selection: FF.selection,
-                   now: Math.round(FF.share),
-                   helped: LF,
+                   selection: II.selection,
+                   now: Math.round(II.share),
+                   helped: LI,
```

#### 1227. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14499-L14503` → after: `L14499-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14499-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14499-L14503) · [Before (L14499-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14499-L14503)

```diff
-                     at: FF.from,
-                     players: FF.fromPlayers + UF,
-                     more: UF,
-                     helpedAt: FF.to,
-                     helpedPlayers: Jv(FF.toPlayers, LF, UF)
+                     at: II.from,
+                     players: II.fromPlayers + aI,
+                     more: aI,
+                     helpedAt: II.to,
+                     helpedPlayers: ch(II.toPlayers, LI, aI)
```

#### 1228. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14508-L14513` → after: `L14508-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14508-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14508-L14513) · [Before (L14508-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14508-L14513)

```diff
-                 var pF;
-                 const FF = EF.playsPerDay,
-                   LF = pv(EF.dailySeries.plays),
-                   yF = uv(EF.dailyPlays, LF);
-                 if (null === FF || null === yF) return null;
-                 const VF = Math.max(ib(FF.now, FF.typical, 1), FF.now + (null !== (pF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== pF ? pF : 0));
+                 var SI;
+                 const II = AI.playsPerDay,
+                   LI = fh(AI.dailySeries.plays),
+                   eI = Gh(AI.dailyPlays, LI);
+                 if (null === II || null === eI) return null;
+                 const XI = Math.max(oB(II.now, II.typical, 1), II.now + (null !== (SI = null === LI || void 0 === LI ? void 0 : LI.averageMargin) && void 0 !== SI ? SI : 0));
```

#### 1229. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14518-L14521` → after: `L14518-L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14518-L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14518-L14521) · [Before (L14518-L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14518-L14521)

```diff
-                   now: Math.round(FF.now),
-                   helped: VF < 1e3 ? Math.round(VF) : Number(VF.toPrecision(3)),
-                   wait: "days" === yF.kind && null !== yF.swing ? {
-                     ...yF,
+                   now: Math.round(II.now),
+                   helped: XI < 1e3 ? Math.round(XI) : Number(XI.toPrecision(3)),
+                   wait: "days" === eI.kind && null !== eI.swing ? {
+                     ...eI,
```

#### 1230. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14523-L14524` → after: `L14523-L14524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14523-L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14523-L14524) · [Before (L14523-L14524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14523-L14524)

```diff
-                       low: xb(yF.swing.low),
-                       high: xb(yF.swing.high)
+                       low: bB(eI.swing.low),
+                       high: bB(eI.swing.high)
```

#### 1231. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14526` → after: `L14526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14526) · [Before (L14526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14526)

```diff
-                   } : yF
+                   } : eI
```

#### 1232. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14530-L14535` → after: `L14530-L14535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14530-L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14530-L14535) · [Before (L14530-L14535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14530-L14535)

```diff
-                 var uF;
-                 const FF = EF.averageSessionMinutes,
-                   LF = pv(EF.dailySeries.sessionMinutes),
-                   yF = uv(EF.dailyPlays, LF);
-                 if (null === FF || null === yF) return null;
-                 const VF = FF => Math.round(10 * FF) / 10;
+                 var fI;
+                 const II = AI.averageSessionMinutes,
+                   LI = fh(AI.dailySeries.sessionMinutes),
+                   eI = Gh(AI.dailyPlays, LI);
+                 if (null === II || null === eI) return null;
+                 const XI = II => Math.round(10 * II) / 10;
```

#### 1233. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14540-L14543` → after: `L14540-L14543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14540-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14540-L14543) · [Before (L14540-L14543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14540-L14543)

```diff
-                   now: VF(FF.now),
-                   helped: VF(Math.max(ib(FF.now, FF.typical, .1), FF.now + (null !== (uF = null === LF || void 0 === LF ? void 0 : LF.averageMargin) && void 0 !== uF ? uF : 0))),
-                   wait: "days" === yF.kind && null !== yF.swing ? {
-                     ...yF,
+                   now: XI(II.now),
+                   helped: XI(Math.max(oB(II.now, II.typical, .1), II.now + (null !== (fI = null === LI || void 0 === LI ? void 0 : LI.averageMargin) && void 0 !== fI ? fI : 0))),
+                   wait: "days" === eI.kind && null !== eI.swing ? {
+                     ...eI,
```

#### 1234. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14545-L14546` → after: `L14545-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14545-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14545-L14546) · [Before (L14545-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14545-L14546)

```diff
-                       low: VF(yF.swing.low),
-                       high: VF(yF.swing.high)
+                       low: XI(eI.swing.low),
+                       high: XI(eI.swing.high)
```

#### 1235. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14548` → after: `L14548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14548) · [Before (L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14548)

```diff
-                   } : yF
+                   } : eI
```

#### 1236. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14552-L14555` → after: `L14552-L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14552-L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14552-L14555) · [Before (L14552-L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14552-L14555)

```diff
-                 const FF = EF.sessionsPerPlayer,
-                   LF = null === FF ? null : Zv(FF.days, EF.dailyPlays);
-                 if (null === FF || null === LF) return null;
-                 const yF = FF => Math.round(100 * FF) / 100;
+                 const II = AI.sessionsPerPlayer,
+                   LI = null === II ? null : Sh(II.days, AI.dailyPlays);
+                 if (null === II || null === LI) return null;
+                 const eI = II => Math.round(100 * II) / 100;
```

#### 1237. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14559)

```diff
-                     days: FF.days
+                     days: II.days
```

#### 1238. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14561-L14563)

```diff
-                   now: yF(FF.now),
-                   helped: yF(FF.now + Math.max(.05, null === FF.typical ? 0 : (FF.typical - FF.now) * Wb)),
-                   wait: LF
+                   now: eI(II.now),
+                   helped: eI(II.now + Math.max(.05, null === II.typical ? 0 : (II.typical - II.now) * ZB)),
+                   wait: LI
```

#### 1239. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14569-L14573` → after: `L14569-L14573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14569-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14569-L14573) · [Before (L14569-L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14569-L14573)

```diff
-           }(pF, FF, [null !== (VF = FF.title) && void 0 !== VF ? VF : "", ...lb(FF), null !== (UF = FF.target) && void 0 !== UF ? UF : ""].join("\n"), LF);
-           if (null === uF) return null;
-           const HF = Av(FF, yF, pF, uF.now);
-           let NF = null === HF ? uF.helped : Math.min(uF.helped, HF);
-           if (null !== HF && HF - NF < (NF - uF.now) / 2 && (NF = HF), NF <= uF.now) return null;
+           }(SI, II, [null !== (XI = II.title) && void 0 !== XI ? XI : "", ...qB(II), null !== (aI = II.target) && void 0 !== aI ? aI : ""].join("\n"), LI);
+           if (null === fI) return null;
+           const GI = Hh(II, eI, SI, fI.now);
+           let uI = null === GI ? fI.helped : Math.min(fI.helped, GI);
+           if (null !== GI && GI - uI < (uI - fI.now) / 2 && (uI = GI), uI <= fI.now) return null;
```

#### 1240. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14575-L14579` → after: `L14575-L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14575-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14575-L14579) · [Before (L14575-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14575-L14579)

```diff
-             measure: rF
-           } = uF, AF = "players" === uF.wait.kind && "progressStep" === rF.kind ? {
-             ...uF.wait,
-             helpedPlayers: Jv(rF.toPlayers, NF, uF.wait.more)
-           } : uF.wait;
+             measure: yI
+           } = fI, TI = "players" === fI.wait.kind && "progressStep" === yI.kind ? {
+             ...fI.wait,
+             helpedPlayers: ch(yI.toPlayers, uI, fI.wait.more)
+           } : fI.wait;
```

#### 1241. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14581-L14587` → after: `L14581-L14587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14581-L14587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14581-L14587) · [Before (L14581-L14587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14581-L14587)

```diff
-             statKey: pF,
-             ...uF,
-             selection: null !== (ZF = uF.selection) && void 0 !== ZF ? ZF : null,
-             helped: NF,
-             goal: HF,
-             wait: AF,
-             undo: Hv(FF.code, EF)
+             statKey: SI,
+             ...fI,
+             selection: null !== (KI = fI.selection) && void 0 !== KI ? KI : null,
+             helped: uI,
+             goal: GI,
+             wait: TI,
+             undo: uh(II.code, AI)
```

#### 1242. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14591-L14592` → after: `L14591-L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14591-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14591-L14592) · [Before (L14591-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14591-L14592)

```diff
-         function Jv(FF, LF, yF) {
-           return Math.round(FF + LF / 100 * yF)
+         function ch(II, LI, eI) {
+           return Math.round(II + LI / 100 * eI)
```

#### 1243. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14595-L14601` → after: `L14595-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14595-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14595-L14601) · [Before (L14595-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14595-L14601)

```diff
-         function Gv(FF, LF) {
-           return function(FF) {
-             if (0 === FF.length) return null;
-             const LF = [...FF].sort(((FF, LF) => FF - LF)),
-               yF = Math.floor(LF.length / 2);
-             return LF.length % 2 === 1 ? LF[yF] : (LF[yF - 1] + LF[yF]) / 2
-           }(FF.filter((FF => FF !== LF && FF.group === LF.group && !FF.isBranch && FF.fromPlayers >= Ib)).map((FF => FF.share)))
+         function Jh(II, LI) {
+           return function(II) {
+             if (0 === II.length) return null;
+             const LI = [...II].sort(((II, LI) => II - LI)),
+               eI = Math.floor(LI.length / 2);
+             return LI.length % 2 === 1 ? LI[eI] : (LI[eI - 1] + LI[eI]) / 2
+           }(II.filter((II => II !== LI && II.group === LI.group && !II.isBranch && II.fromPlayers >= MB)).map((II => II.share)))
```

#### 1244. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14604-L14605` → after: `L14604-L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14604-L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14604-L14605) · [Before (L14604-L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14604-L14605)

```diff
-         function ev(FF) {
-           return FF.toLocaleString("en-US", {
+         function Bh(II) {
+           return II.toLocaleString("en-US", {
```

#### 1245. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14610-L14611` → after: `L14610-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14610-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14610-L14611) · [Before (L14610-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14610-L14611)

```diff
-         function bv(FF, LF) {
-           return 1 === FF ? LF("last 1 minute or more") : `${LF("last")} ${FF} ${LF("minutes or more")}`
+         function hh(II, LI) {
+           return 1 === II ? LI("last 1 minute or more") : `${LI("last")} ${II} ${LI("minutes or more")}`
```

#### 1246. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14614` → after: `L14614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14614) · [Before (L14614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14614)

```diff
-         function vv(FF) {
+         function ph(II) {
```

#### 1247. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14616-L14617` → after: `L14616-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14616-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14616-L14617) · [Before (L14616-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14616-L14617)

```diff
-             stat: FF.statKey,
-             selection: FF.selection
+             stat: II.statKey,
+             selection: II.selection
```

#### 1248. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14621) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14621)

```diff
-         function Qv(FF, LF) {
+         function zh(II, LI) {
```

#### 1249. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14623-L14628` → after: `L14623-L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14623-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14623-L14628) · [Before (L14623-L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14623-L14628)

```diff
-             measure: yF,
-             now: EF,
-             wait: VF
-           } = FF, UF = "players" === VF.kind || 7 === VF.days ? LF("in a week") : `${LF("in")} ${VF.days} ${LF("days")}`;
-           let ZF;
-           switch (yF.kind) {
+             measure: eI,
+             now: AI,
+             wait: XI
+           } = II, aI = "players" === XI.kind || 7 === XI.days ? LI("in a week") : `${LI("in")} ${XI.days} ${LI("days")}`;
+           let KI;
+           switch (eI.kind) {
```

#### 1250. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14630` → after: `L14630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14630) · [Before (L14630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14630)

```diff
-               ZF = [`${LF("if more than")} ${EF} ${LF("in 100")} ${LF("sessions")} ${bv(yF.minutes,LF)}`];
+               KI = [`${LI("if more than")} ${AI} ${LI("in 100")} ${LI("sessions")} ${hh(eI.minutes,LI)}`];
```

#### 1251. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14633-L14637` → after: `L14633-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14633-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14633-L14637) · [Before (L14633-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14633-L14637)

```diff
-               ZF = [`${LF("if more players at")} `, {
-                 code: yF.from
-               }, ` ${LF("reach")} `, {
-                 code: yF.to
-               }, yF.isOrLater ? ` ${LF("or a later one")}` : "", ` ${LF("than now")} (${EF} ${LF("in 100")})`];
+               KI = [`${LI("if more players at")} `, {
+                 code: eI.from
+               }, ` ${LI("reach")} `, {
+                 code: eI.to
+               }, eI.isOrLater ? ` ${LI("or a later one")}` : "", ` ${LI("than now")} (${AI} ${LI("in 100")})`];
```

#### 1252. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14640` → after: `L14640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14640) · [Before (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14640)

```diff
-               ZF = [`${LF("if more players at")} ${yF.from} ${LF("reach")} ${yF.to} ${LF("than now")} (${EF} ${LF("in 100")})`];
+               KI = [`${LI("if more players at")} ${eI.from} ${LI("reach")} ${eI.to} ${LI("than now")} (${AI} ${LI("in 100")})`];
```

#### 1253. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14643` → after: `L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14643) · [Before (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14643)

```diff
-               ZF = [LF("if most days have more plays than now")];
+               KI = [LI("if most days have more plays than now")];
```

#### 1254. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14646` → after: `L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14646) · [Before (L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14646)

```diff
-               ZF = [`${LF("if sessions last longer than now")} (${ev(EF)} ${LF("minutes")})`];
+               KI = [`${LI("if sessions last longer than now")} (${Bh(AI)} ${LI("minutes")})`];
```

#### 1255. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14649-L14672` → after: `L14649-L14672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14649-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14649-L14672) · [Before (L14649-L14672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14649-L14672)

```diff
-               ZF = [LF("if players come back more often than now")]
-           }
-           return [`${LF("Check")} `, vv(FF), ` ${UF}: `, ...ZF, `, ${LF("it helped")}.`]
-         }
-         const Mv = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           wv = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           av = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function Rv(FF) {
-           return Mv.test(FF) || wv.test(FF) && !av.test(FF)
-         }
- 
-         function qv(FF) {
-           let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const yF = FF.steps.filter((FF => Rv(FF.text))),
-             EF = new Set(LF ? yF.slice(1) : yF);
- ... (8 more removed lines; see GitHub link above)
+               KI = [LI("if players come back more often than now")]
+           }
+           return [`${LI("Check")} `, ph(II), ` ${aI}: `, ...KI, `, ${LI("it helped")}.`]
+         }
+         const dh = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           Ch = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           wh = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function mh(II) {
+           return dh.test(II) || Ch.test(II) && !wh.test(II)
+         }
+ 
+         function Uh(II) {
+           let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const eI = II.steps.filter((II => mh(II.text))),
+             AI = new Set(LI ? eI.slice(1) : eI);
+ ... (8 more added lines; see GitHub link above)
```

#### 1256. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14676-L14716` → after: `L14676-L14716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14676-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14676-L14716) · [Before (L14676-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14676-L14716)

```diff
-             ...FF,
-             blocks: UF,
-             steps: FF.steps.filter(VF)
-           }
-         }
-         const gv = Ou,
-           fv = 10,
-           tv = 3,
-           Xv = 8,
-           kv = /tutorial|onboarding/i,
-           Pv = /event|flow|heatmap|order players/i,
-           nv = .15,
-           Iv = .1,
-           Dv = 3,
-           Wv = .25,
-           Kv = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...II,
+             blocks: aI,
+             steps: II.steps.filter(XI)
+           }
+         }
+         const sh = tf,
+           Wh = 10,
+           Fh = 3,
+           lh = 8,
+           nh = /tutorial|onboarding/i,
+           Dh = /event|flow|heatmap|order players/i,
+           Oh = .15,
+           Mh = .1,
+           Nh = 3,
+           Zh = .25,
+           jh = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1257. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14718` → after: `L14718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14718) · [Before (L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14718)

```diff
-               VF = (FF, LF) => {
+               XI = (II, LI) => {
```

#### 1258. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14720-L14724` → after: `L14720-L14724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14720-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14720-L14724) · [Before (L14720-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14720-L14724)

```diff
-                   from: ov(FF.from),
-                   to: ov(FF.to),
-                   isOrLater: FF.isOrLater,
-                   fromPlayers: FF.fromPlayers,
-                   lost: FF.lost,
+                   from: Yh(II.from),
+                   to: Yh(II.to),
+                   isOrLater: II.isOrLater,
+                   fromPlayers: II.fromPlayers,
+                   lost: II.lost,
```

#### 1259. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14728-L14730` → after: `L14728-L14730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14728-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14728-L14730) · [Before (L14728-L14730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14728-L14730)

```diff
-                   share: FF.share,
-                   players: (yF = FF.fromPlayers, ZF > 0 ? Math.min(yF, ZF) : yF),
-                   later: LF
+                   share: II.share,
+                   players: (eI = II.fromPlayers, KI > 0 ? Math.min(eI, KI) : eI),
+                   later: LI
```

#### 1260. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14732` → after: `L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14732) · [Before (L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14732)

```diff
-                 var yF
+                 var eI
```

#### 1261. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14734-L14741` → after: `L14734-L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14734-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14734-L14741) · [Before (L14734-L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14734-L14741)

```diff
-               pF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && EF.includes(FF)));
-             return [...new Set(pF)].map((LF => {
-               const yF = function(FF, LF) {
-                   const yF = new Set([LF]),
-                     EF = [LF];
-                   for (; EF.length > 0;) {
-                     const LF = EF.shift();
-                     for (const VF of FF) VF.from !== LF || yF.has(VF.to) || (yF.add(VF.to), EF.push(VF.to))
+               SI = [aI.step, aI.mostLost, II.lowestShare].filter((II => null !== II && AI.includes(II)));
+             return [...new Set(SI)].map((LI => {
+               const eI = function(II, LI) {
+                   const eI = new Set([LI]),
+                     AI = [LI];
+                   for (; AI.length > 0;) {
+                     const LI = AI.shift();
+                     for (const XI of II) XI.from !== LI || eI.has(XI.to) || (eI.add(XI.to), AI.push(XI.to))
```

#### 1262. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14743-L14746` → after: `L14743-L14746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14743-L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14743-L14746) · [Before (L14743-L14746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14743-L14746)

```diff
-                   return yF
-                 }(FF.steps, LF.to),
-                 UF = EF.filter((FF => FF !== LF && yF.has(FF.from)));
-               return VF(LF, UF.map((FF => VF(FF, []))))
+                   return eI
+                 }(II.steps, LI.to),
+                 aI = AI.filter((II => II !== LI && eI.has(II.from)));
+               return XI(LI, aI.map((II => XI(II, []))))
```

#### 1263. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14749` → after: `L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14749) · [Before (L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14749)

```diff
-           if ("progressStep" === (null === UF || void 0 === UF ? void 0 : UF.kind)) {
+           if ("progressStep" === (null === aI || void 0 === aI ? void 0 : aI.kind)) {
```

#### 1264. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14751-L14757` → after: `L14751-L14757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14751-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14751-L14757) · [Before (L14751-L14757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14751-L14757)

```diff
-               progression: FF
-             } = UF, LF = FF.values[0].players, yF = FF.steps.filter((FF => FF.from.players >= LF * Iv)), EF = (yF, EF) => ({
-               from: Bv(FF.eventType, yF.from.value),
-               to: Bv(FF.eventType, yF.to.value),
-               isOrLater: yF.reached > yF.to.players,
-               fromPlayers: yF.from.players,
-               lost: yF.lost,
+               progression: II
+             } = aI, LI = II.values[0].players, eI = II.steps.filter((II => II.from.players >= LI * Mh)), AI = (eI, AI) => ({
+               from: xh(II.eventType, eI.from.value),
+               to: xh(II.eventType, eI.to.value),
+               isOrLater: eI.reached > eI.to.players,
+               fromPlayers: eI.from.players,
+               lost: eI.lost,
```

#### 1265. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14761-L14762` → after: `L14761-L14762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14761-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14761-L14762) · [Before (L14761-L14762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14761-L14762)

```diff
-                 gameCategory: FF.gameCategory,
-                 eventType: FF.eventType,
+                 gameCategory: II.gameCategory,
+                 eventType: II.eventType,
```

#### 1266. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14765-L14769` → after: `L14765-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14765-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14765-L14769) · [Before (L14765-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14765-L14769)

```diff
-               share: yF.share,
-               players: yF.from.players * Math.min(1, LF > 0 && ZF > 0 ? ZF / LF : 1),
-               later: EF
-             }), VF = [UF.step, UF.mostLost, FF.lowestShare].filter((FF => null !== FF && yF.includes(FF)));
-             return [...new Set(VF)].map((FF => EF(FF, yF.slice(yF.indexOf(FF) + 1).map((FF => EF(FF, []))))))
+               share: eI.share,
+               players: eI.from.players * Math.min(1, LI > 0 && KI > 0 ? KI / LI : 1),
+               later: AI
+             }), XI = [aI.step, aI.mostLost, II.lowestShare].filter((II => null !== II && eI.includes(II)));
+             return [...new Set(XI)].map((II => AI(II, eI.slice(eI.indexOf(II) + 1).map((II => AI(II, []))))))
```

#### 1267. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14774-L14791` → after: `L14774-L14791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14774-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14774-L14791) · [Before (L14774-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14774-L14791)

```diff
-         function Sv(FF, LF) {
-           const yF = (0, eu.k)(FF);
-           return yF.startsWith(`${LF}: `) ? yF.slice(LF.length + 2) : null
-         }
- 
-         function lv(FF, LF) {
-           var yF, EF;
-           const VF = function(FF) {
-             var LF, yF, EF, VF;
-             const UF = null !== (LF = null === (yF = FF.playerTotals) || void 0 === yF ? void 0 : yF.playerTotals) && void 0 !== LF ? LF : {},
-               ZF = null !== (EF = null === (VF = FF.flow) || void 0 === VF ? void 0 : VF.edges) && void 0 !== EF ? EF : [];
-             let pF = null;
-             return (0, eu.b)(UF, ((LF, yF, EF) => {
-               var VF;
-               const UF = null === (VF = FF.worldCode) || void 0 === VF ? void 0 : VF.events.find((FF => FF.isLiteralType && FF.eventType === yF));
-               if (!kv.test(yF) || void 0 === UF || null !== UF.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function Rh(II, LI) {
+           const eI = (0, Jf.i)(II);
+           return eI.startsWith(`${LI}: `) ? eI.slice(LI.length + 2) : null
+         }
+ 
+         function qh(II, LI) {
+           var eI, AI;
+           const XI = function(II) {
+             var LI, eI, AI, XI;
+             const aI = null !== (LI = null === (eI = II.playerTotals) || void 0 === eI ? void 0 : eI.playerTotals) && void 0 !== LI ? LI : {},
+               KI = null !== (AI = null === (XI = II.flow) || void 0 === XI ? void 0 : XI.edges) && void 0 !== AI ? AI : [];
+             let SI = null;
+             return (0, Jf.d)(aI, ((LI, eI, AI) => {
+               var XI;
+               const aI = null === (XI = II.worldCode) || void 0 === XI ? void 0 : XI.events.find((II => II.isLiteralType && II.eventType === eI));
+               if (!nh.test(eI) || void 0 === aI || null !== aI.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1268. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14793-L14794` → after: `L14793-L14794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14793-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14793-L14794) · [Before (L14793-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14793-L14794)

```diff
-                     value: LF,
-                     players: yF
+                     value: LI,
+                     players: eI
```

#### 1269. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14796-L14797` → after: `L14796-L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14796-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14796-L14797) · [Before (L14796-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14796-L14797)

```diff
-                 })).sort(((FF, LF) => LF.players - FF.players)),
-                 HF = new Map(uF.map(((FF, LF) => {
+                 })).sort(((II, LI) => LI.players - II.players)),
+                 GI = new Map(fI.map(((II, LI) => {
```

#### 1270. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14799-L14801` → after: `L14799-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14799-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14799-L14801) · [Before (L14799-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14799-L14801)

```diff
-                     value: yF
-                   } = FF;
-                   return [yF, LF]
+                     value: eI
+                   } = II;
+                   return [eI, LI]
```

#### 1271. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14803` → after: `L14803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14803) · [Before (L14803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14803)

```diff
-                 NF = uF.every((FF => {
+                 uI = fI.every((II => {
```

#### 1272. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14805-L14807` → after: `L14805-L14807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14805-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14805-L14807) · [Before (L14805-L14807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14805-L14807)

```diff
-                     value: LF
-                   } = FF;
-                   return UF.values.includes(LF)
+                     value: LI
+                   } = II;
+                   return aI.values.includes(LI)
```

#### 1273. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14809` → after: `L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14809) · [Before (L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14809)

```diff
-                 rF = uF.slice(1).every(((FF, LF) => {
+                 yI = fI.slice(1).every(((II, LI) => {
```

#### 1274. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14811-L14813` → after: `L14811-L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14811-L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14811-L14813) · [Before (L14811-L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14811-L14813)

```diff
-                     players: yF
-                   } = FF;
-                   return yF < uF[LF].players
+                     players: eI
+                   } = II;
+                   return eI < fI[LI].players
```

#### 1275. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14815-L14819` → after: `L14815-L14819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14815-L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14815-L14819) · [Before (L14815-L14819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14815-L14819)

```diff
-                 AF = ZF.some((FF => {
-                   var LF, EF;
-                   const VF = HF.get(null !== (LF = Sv(FF.from, yF)) && void 0 !== LF ? LF : ""),
-                     UF = HF.get(null !== (EF = Sv(FF.to, yF)) && void 0 !== EF ? EF : "");
-                   return void 0 !== VF && void 0 !== UF && VF > UF
+                 TI = KI.some((II => {
+                   var LI, AI;
+                   const XI = GI.get(null !== (LI = Rh(II.from, eI)) && void 0 !== LI ? LI : ""),
+                     aI = GI.get(null !== (AI = Rh(II.to, eI)) && void 0 !== AI ? AI : "");
+                   return void 0 !== XI && void 0 !== aI && XI > aI
```

#### 1276. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14821-L14825` → after: `L14821-L14825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14821-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14821-L14825) · [Before (L14821-L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14821-L14825)

```diff
-                 CF = null === pF || uF[0].players > pF.values[0].players;
-               uF.length >= tv && NF && rF && !AF && CF && (pF = {
-                 gameCategory: LF,
-                 eventType: yF,
-                 values: uF
+                 HI = null === SI || fI[0].players > SI.values[0].players;
+               fI.length >= Fh && uI && yI && !TI && HI && (SI = {
+                 gameCategory: LI,
+                 eventType: eI,
+                 values: fI
```

#### 1277. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14827-L14830` → after: `L14827-L14830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14827-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14827-L14830) · [Before (L14827-L14830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14827-L14830)

```diff
-             })), pF
-           }(FF);
-           if (null === VF) return [];
-           const UF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
+             })), SI
+           }(II);
+           if (null === XI) return [];
+           const aI = null !== (eI = null === (AI = II.stats) || void 0 === AI ? void 0 : AI.rankingWindow.uniquePlayers) && void 0 !== eI ? eI : 0,
```

#### 1278. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14832-L14838` → after: `L14832-L14838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14832-L14838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14832-L14838) · [Before (L14832-L14838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14832-L14838)

```diff
-               values: ZF,
-               eventType: pF
-             } = VF,
-             uF = ZF[0].players,
-             HF = {
-               gameCategory: VF.gameCategory,
-               eventType: pF,
+               values: KI,
+               eventType: SI
+             } = XI,
+             fI = KI[0].players,
+             GI = {
+               gameCategory: XI.gameCategory,
+               eventType: SI,
```

#### 1279. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14841-L14846` → after: `L14841-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14841-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14841-L14846) · [Before (L14841-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14841-L14846)

```diff
-             NF = ZF.slice(1).flatMap(((FF, yF) => {
-               const EF = ZF[yF];
-               return EF.players >= LF && EF.players >= uF * Iv ? [{
-                 from: EF,
-                 to: FF,
-                 lost: EF.players - FF.players
+             uI = KI.slice(1).flatMap(((II, eI) => {
+               const AI = KI[eI];
+               return AI.players >= LI && AI.players >= fI * Mh ? [{
+                 from: AI,
+                 to: II,
+                 lost: AI.players - II.players
```

#### 1280. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14849-L14851` → after: `L14849-L14851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14849-L14851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14849-L14851) · [Before (L14849-L14851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14849-L14851)

```diff
-             rF = (FF, LF) => ({
-               from: FF.from.value,
-               to: FF.to.value,
+             yI = (II, LI) => ({
+               from: II.from.value,
+               to: II.to.value,
```

#### 1281. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14853-L14854` → after: `L14853-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14853-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14853-L14854) · [Before (L14853-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14853-L14854)

```diff
-               fromPlayers: FF.from.players,
-               lost: FF.lost,
+               fromPlayers: II.from.players,
+               lost: II.lost,
```

#### 1282. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14857-L14861` → after: `L14857-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14857-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14857-L14861) · [Before (L14857-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14857-L14861)

```diff
-               selection: HF,
-               group: pF,
-               share: FF.to.players / FF.from.players,
-               players: FF.from.players * Math.min(1, uF > 0 && UF > 0 ? UF / uF : 1),
-               later: LF
+               selection: GI,
+               group: SI,
+               share: II.to.players / II.from.players,
+               players: II.from.players * Math.min(1, fI > 0 && aI > 0 ? aI / fI : 1),
+               later: LI
```

#### 1283. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14863-L14868` → after: `L14863-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14863-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14863-L14868) · [Before (L14863-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14863-L14868)

```diff
-             AF = [...NF].sort(((FF, LF) => LF.lost - FF.lost))[0],
-             CF = [...NF].sort(((FF, LF) => FF.to.players / FF.from.players - LF.to.players / LF.from.players))[0];
-           return [...new Set([AF, CF])].flatMap((FF => {
-             if (void 0 === FF) return [];
-             const LF = NF.slice(NF.indexOf(FF) + 1).map((FF => rF(FF, [])));
-             return [rF(FF, LF)]
+             TI = [...uI].sort(((II, LI) => LI.lost - II.lost))[0],
+             HI = [...uI].sort(((II, LI) => II.to.players / II.from.players - LI.to.players / LI.from.players))[0];
+           return [...new Set([TI, HI])].flatMap((II => {
+             if (void 0 === II) return [];
+             const LI = uI.slice(uI.indexOf(II) + 1).map((II => yI(II, [])));
+             return [yI(II, LI)]
```

#### 1284. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14872` → after: `L14872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14872) · [Before (L14872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14872)

```diff
-         function Ov(FF, LF) {
+         function th(II, LI) {
```

#### 1285. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14874-L14880` → after: `L14874-L14880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14874-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14874-L14880) · [Before (L14874-L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14874-L14880)

```diff
-             share: yF,
-             players: EF,
-             later: VF,
-             ...UF
-           } = FF, ZF = 1 - yF - nv;
-           return ZF > 0 && EF >= LF && UF.fromPlayers >= LF ? {
-             ...UF,
+             share: eI,
+             players: AI,
+             later: XI,
+             ...aI
+           } = II, KI = 1 - eI - Oh;
+           return KI > 0 && AI >= LI && aI.fromPlayers >= LI ? {
+             ...aI,
```

#### 1286. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14882` → after: `L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14882) · [Before (L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14882)

```diff
-             score: ZF * EF
+             score: KI * AI
```

#### 1287. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14886-L14891` → after: `L14886-L14891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14886-L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14886-L14891) · [Before (L14886-L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14886-L14891)

```diff
-         function jv(FF, LF, yF, EF, VF, UF) {
-           if (yF.length < tv || yF[0].players < EF) return null;
-           const ZF = yF.slice(1).flatMap(((FF, LF) => {
-             const UF = yF[LF],
-               ZF = VF > 0 ? Math.min(UF.players, VF) : UF.players;
-             return UF.players >= EF ? [(1 - Math.min(1, FF.players / UF.players) - nv) * ZF] : []
+         function gh(II, LI, eI, AI, XI, aI) {
+           if (eI.length < Fh || eI[0].players < AI) return null;
+           const KI = eI.slice(1).flatMap(((II, LI) => {
+             const aI = eI[LI],
+               KI = XI > 0 ? Math.min(aI.players, XI) : aI.players;
+             return aI.players >= AI ? [(1 - Math.min(1, II.players / aI.players) - Oh) * KI] : []
```

#### 1288. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14895-L14912` → after: `L14895-L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14895-L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14895-L14912) · [Before (L14895-L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14895-L14912)

```diff
-             eventType: FF,
-             order: LF,
-             values: yF.slice(0, Xv),
-             hasMore: yF.length > Xv,
-             selection: UF,
-             score: (0, uF.H)(ZF, 0)
-           }
-         }
- 
-         function Yv(FF, LF, yF) {
-           var EF, VF, UF, ZF;
-           const pF = null !== (EF = null === (VF = FF.stats) || void 0 === VF ? void 0 : VF.rankingWindow.uniquePlayers) && void 0 !== EF ? EF : 0,
-             uF = null !== (UF = null === (ZF = LF.dropoff) || void 0 === ZF ? void 0 : ZF.mostAboveMedian) && void 0 !== UF ? UF : null;
-           if (null === uF || pF < yF) return null;
-           const HF = HA(uF);
-           if (null === HF.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: II,
+             order: LI,
+             values: eI.slice(0, lh),
+             hasMore: eI.length > lh,
+             selection: aI,
+             score: (0, fI.I)(KI, 0)
+           }
+         }
+ 
+         function Ph(II, LI, eI) {
+           var AI, XI, aI, KI;
+           const SI = null !== (AI = null === (XI = II.stats) || void 0 === XI ? void 0 : XI.rankingWindow.uniquePlayers) && void 0 !== AI ? AI : 0,
+             fI = null !== (aI = null === (KI = LI.dropoff) || void 0 === KI ? void 0 : KI.mostAboveMedian) && void 0 !== aI ? aI : null;
+           if (null === fI || SI < eI) return null;
+           const GI = uT(fI);
+           if (null === GI.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1289. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14914-L14917` → after: `L14914-L14917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14914-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14914-L14917) · [Before (L14914-L14917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14914-L14917)

```diff
-             minute: HF.minute,
-             ended: HF.endedPercent,
-             typicalEnded: HF.medianEndedPercent,
-             score: NF / 100 * pF
+             minute: GI.minute,
+             ended: GI.endedPercent,
+             typicalEnded: GI.medianEndedPercent,
+             score: uI / 100 * SI
```

#### 1290. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14921-L14922` → after: `L14921-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14921-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14921-L14922) · [Before (L14921-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14921-L14922)

```diff
-         function xv(FF, LF) {
-           const yF = 1 === FF.events.filter((FF => FF.eventType === LF.eventType)).length;
+         function bh(II, LI) {
+           const eI = 1 === II.events.filter((II => II.eventType === LI.eventType)).length;
```

#### 1291. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14924-L14926` → after: `L14924-L14926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14924-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14924-L14926) · [Before (L14924-L14926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14924-L14926)

```diff
-             gameCategory: FF.gameCategoryId,
-             eventType: LF.eventType,
-             eventValue: yF ? null : LF.eventValue
+             gameCategory: II.gameCategoryId,
+             eventType: LI.eventType,
+             eventValue: eI ? null : LI.eventValue
```

#### 1292. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14930-L14934` → after: `L14930-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14930-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14930-L14934) · [Before (L14930-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14930-L14934)

```diff
-         function Tv(FF, LF) {
-           var yF, EF;
-           const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0,
-             UF = [...FF.heatmaps].sort(((FF, LF) => LF.players.totalCount - FF.players.totalCount))[0];
-           if (void 0 === UF || VF < LF) return null;
+         function kh(II, LI) {
+           var eI, AI;
+           const XI = null !== (eI = null === (AI = II.stats) || void 0 === AI ? void 0 : AI.rankingWindow.uniquePlayers) && void 0 !== eI ? eI : 0,
+             aI = [...II.heatmaps].sort(((II, LI) => LI.players.totalCount - II.players.totalCount))[0];
+           if (void 0 === aI || XI < LI) return null;
```

#### 1293. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14936-L14943` → after: `L14936-L14943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14936-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14936-L14943) · [Before (L14936-L14943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14936-L14943)

```diff
-             areas: ZF,
-             total: pF
-           } = XC(UF.players), uF = ZF[0];
-           if (void 0 === uF || pF <= 0 || uF.count / pF < Wv) return null;
-           const HF = FF => ({
-               x: FF.x,
-               z: FF.z,
-               y: FF.busiestY
+             areas: KI,
+             total: SI
+           } = lH(aI.players), fI = KI[0];
+           if (void 0 === fI || SI <= 0 || fI.count / SI < Zh) return null;
+           const GI = II => ({
+               x: II.x,
+               z: II.z,
+               y: II.busiestY
```

#### 1294. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14945` → after: `L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14945) · [Before (L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14945)

```diff
-             NF = uF.count / pF;
+             uI = fI.count / SI;
```

#### 1295. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14948-L14953` → after: `L14948-L14953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14948-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14948-L14953) · [Before (L14948-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14948-L14953)

```diff
-             category: UF.gameCategoryId,
-             square: HF(uF),
-             share: NF,
-             next: ZF.slice(1, 1 + cv).filter((FF => FF.count / pF >= Kv)).map((FF => ({
-               square: HF(FF),
-               share: FF.count / pF
+             category: aI.gameCategoryId,
+             square: GI(fI),
+             share: uI,
+             next: KI.slice(1, 1 + Qh).filter((II => II.count / SI >= jh)).map((II => ({
+               square: GI(II),
+               share: II.count / SI
```

#### 1296. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14956` → after: `L14956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14956) · [Before (L14956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14956)

```diff
-               gameCategory: UF.gameCategoryId,
+               gameCategory: aI.gameCategoryId,
```

#### 1297. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14960-L14976` → after: `L14960-L14976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14960-L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14960-L14976) · [Before (L14960-L14976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14960-L14976)

```diff
-             score: (NF - Wv) * VF
-           }
-         }
-         const iv = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           dv = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function FQ(FF, LF) {
-           var yF, EF, VF, UF;
-           if (! function(FF) {
-               var LF, yF, EF, VF;
-               const UF = FF.worldCode;
-               return [...(null !== (LF = null === UF || void 0 === UF ? void 0 : UF.functions) && void 0 !== LF ? LF : []).map((FF => FF.name)), ...(null !== (yF = null === UF || void 0 === UF ? void 0 : UF.constants) && void 0 !== yF ? yF : []).map((FF => FF.name)), ...(null !== … [truncated]
-             }(FF)) return null;
-           const ZF = FF.heatmaps.some((FF => FF.players.totalCount > 0 || FF.events.some((FF => FF.heatmap.totalCount > 0)))),
-             pF = FF.missing.some((FF => Pv.test(FF)));
-           if ((null !== (yF = null === (EF = FF.flow) || void 0 === EF ? void 0 : EF.edges.length) && void 0 !== yF ? yF : 0) > 0 || LF.progressions.length > 0 || ZF || pF) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (uI - Zh) * XI
+           }
+         }
+         const oh = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           Ip = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Lp(II, LI) {
+           var eI, AI, XI, aI;
+           if (! function(II) {
+               var LI, eI, AI, XI;
+               const aI = II.worldCode;
+               return [...(null !== (LI = null === aI || void 0 === aI ? void 0 : aI.functions) && void 0 !== LI ? LI : []).map((II => II.name)), ...(null !== (eI = null === aI || void 0 === aI ? void 0 : aI.constants) && void 0 !== eI ? eI : []).map((II => II.name)), ...(null !== … [truncated]
+             }(II)) return null;
+           const KI = II.heatmaps.some((II => II.players.totalCount > 0 || II.events.some((II => II.heatmap.totalCount > 0)))),
+             SI = II.missing.some((II => Dh.test(II)));
+           if ((null !== (eI = null === (AI = II.flow) || void 0 === AI ? void 0 : AI.edges.length) && void 0 !== eI ? eI : 0) > 0 || LI.progressions.length > 0 || KI || SI) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1298. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14979` → after: `L14979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14979) · [Before (L14979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14979)

```diff
-             line: sr(FF.worldCode, uF),
+             line: ry(II.worldCode, fI),
```

#### 1299. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14984-L14997` → after: `L14984-L14997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14984-L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14984-L14997) · [Before (L14984-L14997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14984-L14997)

```diff
-         function LQ(FF) {
-           var LF, yF, EF, VF;
-           const UF = bC(FF),
-             ZF = null !== (LF = null === (yF = FF.stats) || void 0 === yF ? void 0 : yF.rankingWindow.uniquePlayers) && void 0 !== LF ? LF : 0,
-             pF = ZF >= fv && ZF < gv,
-             uF = pF ? fv : gv,
-             HF = function(FF, LF) {
-               return FF.flatMap((FF => {
-                 const yF = Ov(FF, LF);
-                 if (null === yF) return [];
-                 const EF = FF.later.map((FF => Ov(FF, LF))).filter((FF => null !== FF && FF.lost >= yF.lost * hv)).sort(((FF, LF) => LF.lost - FF.lost))[0];
-                 return [void 0 === EF ? yF : {
-                   ...yF,
-                   next: EF
+         function ep(II) {
+           var LI, eI, AI, XI;
+           const aI = hH(II),
+             KI = null !== (LI = null === (eI = II.stats) || void 0 === eI ? void 0 : eI.rankingWindow.uniquePlayers) && void 0 !== LI ? LI : 0,
+             SI = KI >= Wh && KI < sh,
+             fI = SI ? Wh : sh,
+             GI = function(II, LI) {
+               return II.flatMap((II => {
+                 const eI = th(II, LI);
+                 if (null === eI) return [];
+                 const AI = II.later.map((II => th(II, LI))).filter((II => null !== II && II.lost >= eI.lost * Vh)).sort(((II, LI) => LI.lost - II.lost))[0];
+                 return [void 0 === AI ? eI : {
+                   ...eI,
+                   next: AI
```

#### 1300. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L14999-L15004` → after: `L14999-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R14999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L14999-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L14999-L15004) · [Before (L14999-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L14999-L15004)

```diff
-               })).sort(((FF, LF) => LF.score - FF.score)).slice(0, mv)
-             }([...sv(FF, UF, uF), ...lv(FF, uF)], uF),
-             NF = null !== (EF = pF ? function(FF, LF, yF) {
-               var EF, VF;
-               const UF = uA(null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {}, LF)[0];
-               if (void 0 === UF) return null;
+               })).sort(((II, LI) => LI.score - II.score)).slice(0, ih)
+             }([...rh(II, aI, fI), ...qh(II, fI)], fI),
+             uI = null !== (AI = SI ? function(II, LI, eI) {
+               var AI, XI;
+               const aI = GT(null !== (AI = null === (XI = II.playerTotals) || void 0 === XI ? void 0 : XI.playerTotals) && void 0 !== AI ? AI : {}, LI)[0];
+               if (void 0 === aI) return null;
```

#### 1301. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15006-L15007` → after: `L15006-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15006-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15006-L15007) · [Before (L15006-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15006-L15007)

```diff
-                 eventType: ZF
-               } = UF, pF = UF.values.map((FF => {
+                 eventType: KI
+               } = aI, SI = aI.values.map((II => {
```

#### 1302. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15009-L15011` → after: `L15009-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15009-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15009-L15011) · [Before (L15009-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15009-L15011)

```diff
-                   value: LF,
-                   players: yF
-                 } = FF;
+                   value: LI,
+                   players: eI
+                 } = II;
```

#### 1303. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15013-L15014)

```diff
-                   name: Bv(ZF, LF),
-                   players: yF
+                   name: xh(KI, LI),
+                   players: eI
```

#### 1304. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15016-L15018)

```diff
-               })), uF = {
-                 gameCategory: UF.gameCategory,
-                 eventType: ZF,
+               })), fI = {
+                 gameCategory: aI.gameCategory,
+                 eventType: KI,
```

#### 1305. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15020-L15022` → after: `L15020-L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15020-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15020-L15022) · [Before (L15020-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15020-L15022)

```diff
-               }, HF = jv(ZF, "number", pF, LF, yF, uF), NF = UF.steps.filter((FF => FF.from.players >= zv && 1 - FF.share > nv)).sort(((FF, LF) => FF.share - LF.share || LF.lost - FF.lost))[0];
-               return "ladder" !== (null === HF || void 0 === HF ? void 0 : HF.kind) || void 0 === NF ? HF : {
-                 ...HF,
+               }, GI = gh(KI, "number", SI, LI, eI, fI), uI = aI.steps.filter((II => II.from.players >= Eh && 1 - II.share > Oh)).sort(((II, LI) => II.share - LI.share || LI.lost - II.lost))[0];
+               return "ladder" !== (null === GI || void 0 === GI ? void 0 : GI.kind) || void 0 === uI ? GI : {
+                 ...GI,
```

#### 1306. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15024-L15028` → after: `L15024-L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15024-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15024-L15028) · [Before (L15024-L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15024-L15028)

```diff
-                   from: Bv(ZF, NF.from.value),
-                   to: Bv(ZF, NF.to.value),
-                   fromPlayers: NF.from.players,
-                   reached: NF.reached,
-                   isOrLater: NF.reached > NF.to.players
+                   from: xh(KI, uI.from.value),
+                   to: xh(KI, uI.to.value),
+                   fromPlayers: uI.from.players,
+                   reached: uI.reached,
+                   isOrLater: uI.reached > uI.to.players
```

#### 1307. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15031-L15038` → after: `L15031-L15038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15031-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15031-L15038) · [Before (L15031-L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15031-L15038)

```diff
-             }(FF, uF, ZF) : null) && void 0 !== EF ? EF : 0 === HF.length ? function(FF, LF, yF) {
-               var EF, VF;
-               let UF = null;
-               const ZF = null !== (EF = null === (VF = FF.playerTotals) || void 0 === VF ? void 0 : VF.playerTotals) && void 0 !== EF ? EF : {};
-               return (0, eu.b)(ZF, ((FF, EF, VF) => {
-                 if (!kv.test(EF)) return;
-                 const ZF = jv(EF, "players", Object.entries(VF).map((FF => {
-                   let [LF, yF] = FF;
+             }(II, fI, KI) : null) && void 0 !== AI ? AI : 0 === GI.length ? function(II, LI, eI) {
+               var AI, XI;
+               let aI = null;
+               const KI = null !== (AI = null === (XI = II.playerTotals) || void 0 === XI ? void 0 : XI.playerTotals) && void 0 !== AI ? AI : {};
+               return (0, Jf.d)(KI, ((II, AI, XI) => {
+                 if (!nh.test(AI)) return;
+                 const KI = gh(AI, "players", Object.entries(XI).map((II => {
+                   let [LI, eI] = II;
```

#### 1308. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15040-L15041` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15040-L15041) · [Before (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15040-L15041)

```diff
-                     name: LF,
-                     players: yF
+                     name: LI,
+                     players: eI
```

#### 1309. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15043-L15045` → after: `L15043-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15043-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15043-L15045) · [Before (L15043-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15043-L15045)

```diff
-                 })).sort(((FF, LF) => LF.players - FF.players)), LF, yF, {
-                   gameCategory: FF,
-                   eventType: EF,
+                 })).sort(((II, LI) => LI.players - II.players)), LI, eI, {
+                   gameCategory: II,
+                   eventType: AI,
```

#### 1310. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15048-L15060` → after: `L15048-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15048-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15048-L15060) · [Before (L15048-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15048-L15060)

```diff
-                 "ladder" === (null === ZF || void 0 === ZF ? void 0 : ZF.kind) && (null === UF || ZF.values[0].players > UF.values[0].players) && (UF = ZF)
-               })), UF
-             }(FF, uF, ZF) : null,
-             rF = null === NF ? HF : [NF],
-             AF = Yv(FF, UF, uF),
-             CF = null !== (VF = function(FF, LF) {
-               var yF, EF;
-               const VF = null !== (yF = null === (EF = FF.stats) || void 0 === EF ? void 0 : EF.rankingWindow.uniquePlayers) && void 0 !== yF ? yF : 0;
-               if (VF < LF) return null;
-               let UF = null;
-               for (const ZF of FF.heatmaps)
-                 for (const yF of ZF.events) {
-                   if (!(0, XN.l)(yF.eventType) || null !== (0, Gu.g)(yF.eventType, yF.eventValue, FF.worldCode)) continue;
+                 "ladder" === (null === KI || void 0 === KI ? void 0 : KI.kind) && (null === aI || KI.values[0].players > aI.values[0].players) && (aI = KI)
+               })), aI
+             }(II, fI, KI) : null,
+             yI = null === uI ? GI : [uI],
+             TI = Ph(II, aI, fI),
+             HI = null !== (XI = function(II, LI) {
+               var eI, AI;
+               const XI = null !== (eI = null === (AI = II.stats) || void 0 === AI ? void 0 : AI.rankingWindow.uniquePlayers) && void 0 !== eI ? eI : 0;
+               if (XI < LI) return null;
+               let aI = null;
+               for (const KI of II.heatmaps)
+                 for (const eI of KI.events) {
+                   if (!(0, lu.g)(eI.eventType) || null !== (0, vf.e)(eI.eventType, eI.eventValue, II.worldCode)) continue;
```

#### 1311. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15062-L15065` → after: `L15062-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15062-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15062-L15065) · [Before (L15062-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15062-L15065)

```diff
-                     areas: EF,
-                     total: VF
-                   } = XC(yF.heatmap), pF = EF[0];
-                   void 0 === pF || VF < LF || pF.count / VF < Wv || null !== UF && pF.count <= UF.count || (UF = {
+                     areas: AI,
+                     total: XI
+                   } = lH(eI.heatmap), SI = AI[0];
+                   void 0 === SI || XI < LI || SI.count / XI < Zh || null !== aI && SI.count <= aI.count || (aI = {
```

#### 1312. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15067` → after: `L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15067) · [Before (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15067)

```diff
-                     category: ZF.gameCategoryId,
+                     category: KI.gameCategoryId,
```

#### 1313. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15069-L15071` → after: `L15069-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15069-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15069-L15071) · [Before (L15069-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15069-L15071)

```diff
-                       x: pF.x,
-                       z: pF.z,
-                       y: pF.busiestY
+                       x: SI.x,
+                       z: SI.z,
+                       y: SI.busiestY
```

#### 1314. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15073-L15076` → after: `L15073-L15076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15073-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15073-L15076) · [Before (L15073-L15076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15073-L15076)

```diff
-                     count: pF.count,
-                     total: VF,
-                     death: "" === yF.eventValue ? null : `${yF.eventType}: ${yF.eventValue}`,
-                     selection: xv(ZF, yF)
+                     count: SI.count,
+                     total: XI,
+                     death: "" === eI.eventValue ? null : `${eI.eventType}: ${eI.eventValue}`,
+                     selection: bh(KI, eI)
```

#### 1315. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15079-L15081` → after: `L15079-L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15079-L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15079-L15081) · [Before (L15079-L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15079-L15081)

```diff
-               return null === UF ? null : {
-                 ...UF,
-                 score: (UF.count / UF.total - Wv) * VF
+               return null === aI ? null : {
+                 ...aI,
+                 score: (aI.count / aI.total - Zh) * XI
```

#### 1316. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15083-L15094` → after: `L15083-L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15083-L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15083-L15094) · [Before (L15083-L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15083-L15094)

```diff
-             }(FF, uF)) && void 0 !== VF ? VF : Tv(FF, uF),
-             JF = null !== AF && (0 === rF.length || AF.score > rF[0].score) ? [AF, ...rF] : rF,
-             GF = (null === CF ? JF : [...JF, CF]).map((FF => pF ? {
-               ...FF,
-               fewPlayers: ZF
-             } : FF)),
-             eF = FQ(FF, UF);
-           return null === eF ? GF : [...GF, eF]
-         }
- 
-         function yQ(FF) {
-           return ` ${FF.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const EQ=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function VQ(FF,LF){const yF=yQ(LF);switch(FF.kind){case"step":{const LF=function(FF){var LF,yF;return null!==(LF … [truncated]
+             }(II, fI)) && void 0 !== XI ? XI : kh(II, fI),
+             vI = null !== TI && (0 === yI.length || TI.score > yI[0].score) ? [TI, ...yI] : yI,
+             cI = (null === HI ? vI : [...vI, HI]).map((II => SI ? {
+               ...II,
+               fewPlayers: KI
+             } : II)),
+             JI = Lp(II, aI);
+           return null === JI ? cI : [...cI, JI]
+         }
+ 
+         function Ap(II) {
+           return ` ${II.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Xp=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function ap(II,LI){const eI=Ap(LI);switch(II.kind){case"step":{const LI=function(II){var LI,eI;return null!==(LI … [truncated]
```

#### 1317. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15096` → after: `L15096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15096) · [Before (L15096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15096)

```diff
-             LF[1]
+             LI[1]
```

#### 1318. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15099` → after: `L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15099) · [Before (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15099)

```diff
-             LF[2]
+             LI[2]
```

#### 1319. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15101` → after: `L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15101) · [Before (L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15101)

```diff
-           `]}(FF).some((FF=>function(FF,LF){const yF=yQ(LF).trim();return""!==yF&&FF.includes(`
+           `]}(II).some((II=>function(II,LI){const eI=Ap(LI).trim();return""!==eI&&II.includes(`
```

#### 1320. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15103) · [Before (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15103)

```diff
-             yF
+             eI
```

#### 1321. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15105` → after: `L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15105) · [Before (L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15105)

```diff
-           `)}(yF,FF)));return EF(FF.to)||EF(FF.from)&&null!==LF&&yF.includes(`
+           `)}(eI,II)));return AI(II.to)||AI(II.from)&&null!==LI&&eI.includes(`
```

#### 1322. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15107` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15107) · [Before (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15107)

```diff
-             LF
+             LI
```

#### 1323. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15109` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15109) · [Before (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15109)

```diff
-           `)}case"deaths":case"place":{const{square:yF}=FF;return function(FF){return[...FF.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((FF=>({x:Number(FF[1]),z:Number(FF[2])})))}(LF).some((FF=>function(FF,LF){return FF.x>=LF.x&&FF.x<LF.x+qC&&FF.z>=L … [truncated]
+           `)}case"deaths":case"place":{const{square:eI}=II;return function(II){return[...II.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((II=>({x:Number(II[1]),z:Number(II[2])})))}(LI).some((II=>function(II,LI){return II.x>=LI.x&&II.x<LI.x+UH&&II.z>=L … [truncated]
```

#### 1324. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15111` → after: `L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15111) · [Before (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15111)

```diff
-             EF
+             AI
```

#### 1325. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15115` → after: `L15115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15115) · [Before (L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15115)

```diff
-             EF
+             AI
```

#### 1326. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15119` → after: `L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15119) · [Before (L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15119)

```diff
-             EF
+             AI
```

#### 1327. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15123` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15123) · [Before (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15123)

```diff
-             EF
+             AI
```

#### 1328. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15127` → after: `L15127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15127) · [Before (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15127)

```diff
-             FF
+             II
```

#### 1329. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15129` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15129) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15129)

```diff
-           `)))}}}function UQ(FF,LF,yF){if("young"===yF){var EF;const yF=[FF.reduce(((FF,LF)=>"unseen"!==LF.kind&&(null===FF||LF.score>FF.score)?LF:FF),null),null!==(EF=FF.find((FF=>"unseen"===FF.kind)))&&void 0!==EF?EF:null].find((FF=>null!==FF&&!VQ(FF,LF)));return void 0===yF||n … [truncated]
+           `)))}}}function Kp(II,LI,eI){if("young"===eI){var AI;const eI=[II.reduce(((II,LI)=>"unseen"!==LI.kind&&(null===II||LI.score>II.score)?LI:II),null),null!==(AI=II.find((II=>"unseen"===II.kind)))&&void 0!==AI?AI:null].find((II=>null!==II&&!ap(II,LI)));return void 0===eI||n … [truncated]
```

#### 1330. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15131` → after: `L15131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15131) · [Before (L15131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15131)

```diff
-             FF
+             II
```

#### 1331. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15134)

```diff
-             EF[2]
+             AI[2]
```

#### 1332. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15138) · [Before (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15138)

```diff
-             FF
+             II
```

#### 1333. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15141) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15141)

```diff
-             LF
+             LI
```

#### 1334. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15145)

```diff
-             FF.x
+             II.x
```

#### 1335. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15148)

```diff
-             FF.x + yF
+             II.x + eI
```

#### 1336. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15150` → after: `L15150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15150) · [Before (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15150)

```diff
-             FF.z
+             II.z
```

#### 1337. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15153` → after: `L15153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15153) · [Before (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15153)

```diff
-             FF.z + yF
+             II.z + eI
```

#### 1338. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15156` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15156) · [Before (L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15156)

```diff
-             LF ? ` (height y ${FF.y})` : ""
+             LI ? ` (height y ${II.y})` : ""
```

#### 1339. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15160) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15160)

```diff
-             FF.x + LF
+             II.x + LI
```

#### 1340. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15162` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15162) · [Before (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15162)

```diff
-             FF.z + LF
+             II.z + LI
```

#### 1341. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15166)

```diff
-             LF("deaths")
+             LI("deaths")
```

#### 1342. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15168` → after: `L15168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15168) · [Before (L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15168)

```diff
-           `];const yF=FF.indexOf(": "),EF=-1===yF?null:function(FF){const LF=FF.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((FF=>""!==FF));return LF.length>0&&LF.length<=3&&LF.every((FF=>/^[A-Za-z]+$/.test(FF)&&!/^[a-z]{3,}ed$/i.test(FF)&&!NQ.test(FF.toLowerCase()) … [truncated]
+           `];const eI=II.indexOf(": "),AI=-1===eI?null:function(II){const LI=II.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((II=>""!==II));return LI.length>0&&LI.length<=3&&LI.every((II=>/^[A-Za-z]+$/.test(II)&&!/^[a-z]{3,}ed$/i.test(II)&&!Tp.test(II.toLowerCase()) … [truncated]
```

#### 1343. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15170` → after: `L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15170) · [Before (L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15170)

```diff
-             LF("deaths logged as")
+             LI("deaths logged as")
```

#### 1344. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15174` → after: `L15174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15174) · [Before (L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15174)

```diff
-             EF
+             AI
```

#### 1345. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15177)

```diff
-             LF("deaths")
+             LI("deaths")
```

#### 1346. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15181) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15181)

```diff
-             FF.to
+             II.to
```

#### 1347. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15184) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15184)

```diff
-             yF("or later")
+             eI("or later")
```

#### 1348. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15188)

```diff
-             (0, zU.d)(FF.group)
+             (0, Va.b)(II.group)
```

#### 1349. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15190` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15190) · [Before (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15190)

```diff
-             FF.from
+             II.from
```

#### 1350. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15193` → after: `L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15193) · [Before (L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15193)

```diff
-             FF.to
+             II.to
```

#### 1351. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15197) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15197)

```diff
-             (0, zU.m)(FF.lost)
+             (0, Va.j)(II.lost)
```

#### 1352. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15200)

```diff
-             yF("of the")
+             eI("of the")
```

#### 1353. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15203` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15203) · [Before (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15203)

```diff
-             (0, zU.m)(FF.fromPlayers)
+             (0, Va.j)(II.fromPlayers)
```

#### 1354. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15206` → after: `L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15206) · [Before (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15206)

```diff
-             yF("players who reached")
+             eI("players who reached")
```

#### 1355. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15209` → after: `L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15209) · [Before (L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15209)

```diff
-             FF.from
+             II.from
```

#### 1356. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15212` → after: `L15212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15212) · [Before (L15212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15212)

```diff
-             yF("didn't reach")
+             eI("didn't reach")
```

#### 1357. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15215` → after: `L15215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15215) · [Before (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15215)

```diff
-             VF
+             XI
```

#### 1358. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15217` → after: `L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15217) · [Before (L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15217)

```diff
-             uF
+             fI
```

#### 1359. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15220` → after: `L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15220) · [Before (L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15220)

```diff
-             UF
+             aI
```

#### 1360. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15223` → after: `L15223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15223) · [Before (L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15223)

```diff
-             yF("in 100 players who get to")
+             eI("in 100 players who get to")
```

#### 1361. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15226` → after: `L15226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15226) · [Before (L15226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15226)

```diff
-             FF.from
+             II.from
```

#### 1362. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15229` → after: `L15229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15229) · [Before (L15229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15229)

```diff
-             yF("don't get to")
+             eI("don't get to")
```

#### 1363. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15232` → after: `L15232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15232) · [Before (L15232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15232)

```diff
-             VF
+             XI
```

#### 1364. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15236)

```diff
-             UF
+             aI
```

#### 1365. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15239) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15239)

```diff
-             yF("of every 100 players who reach")
+             eI("of every 100 players who reach")
```

#### 1366. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15242` → after: `L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15242) · [Before (L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15242)

```diff
-             FF.from
+             II.from
```

#### 1367. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15244` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15244) · [Before (L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15244)

```diff
-             (0, zU.m)(FF.fromPlayers)
+             (0, Va.j)(II.fromPlayers)
```

#### 1368. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15246)

```diff
-             yF("don't reach")
+             eI("don't reach")
```

#### 1369. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15249)

```diff
-             VF
+             XI
```

#### 1370. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15251)

```diff
-             (0, zU.m)(FF.fromPlayers - FF.lost)
+             (0, Va.j)(II.fromPlayers - II.lost)
```

#### 1371. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15253)

```diff
-             uF
+             fI
```

#### 1372. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15257` → after: `L15257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15257) · [Before (L15257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15257)

```diff
-             UF
+             aI
```

#### 1373. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15260) · [Before (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15260)

```diff
-             yF("of every 100 players who reach")
+             eI("of every 100 players who reach")
```

#### 1374. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15263` → after: `L15263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15263) · [Before (L15263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15263)

```diff
-             FF.from
+             II.from
```

#### 1375. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15266` → after: `L15266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15266) · [Before (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15266)

```diff
-             yF("don't reach")
+             eI("don't reach")
```

#### 1376. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15269` → after: `L15269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15269) · [Before (L15269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15269)

```diff
-             VF
+             XI
```

#### 1377. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15271` → after: `L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15271) · [Before (L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15271)

```diff
-               (0, zU.m)(FF.lost)
+               (0, Va.j)(II.lost)
```

#### 1378. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15274` → after: `L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15274) · [Before (L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15274)

```diff
-               yF("of")
+               eI("of")
```

#### 1379. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15277` → after: `L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15277) · [Before (L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15277)

```diff
-               (0, zU.m)(FF.fromPlayers)
+               (0, Va.j)(II.fromPlayers)
```

#### 1380. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15279` → after: `L15279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15279) · [Before (L15279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15279)

```diff
-               uF
+               fI
```

#### 1381. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15282` → after: `L15282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15282) · [Before (L15282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15282)

```diff
-             yF("in")
+             eI("in")
```

#### 1382. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15285` → after: `L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15285) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15285)

```diff
-             FF.category
+             II.category
```

#### 1383. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15289) · [Before (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15289)

```diff
-             (0, zU.m)(FF.count)
+             (0, Va.j)(II.count)
```

#### 1384. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15292)

```diff
-             yF("of")
+             eI("of")
```

#### 1385. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15295` → after: `L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15295) · [Before (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15295)

```diff
-             (0, zU.m)(FF.total)
+             (0, Va.j)(II.total)
```

#### 1386. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15297` → after: `L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15297) · [Before (L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15297)

```diff
-           `:null,ZF=ZQ(FF.count,FF.total),pF=rQ(FF.death,yF);return LF?{label:2*FF.count>FF.total?yF("Most deaths"):yF("Many deaths"),parts:[null!==UF&&void 0!==UF?UF:`
+           `:null,KI=Sp(II.count,II.total),SI=Hp(II.death,eI);return LI?{label:2*II.count>II.total?eI("Most deaths"):eI("Many deaths"),parts:[null!==aI&&void 0!==aI?aI:`
```

#### 1387. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15299)

```diff
-             ZF
+             KI
```

#### 1388. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15302)

```diff
-             yF("in 100")
+             eI("in 100")
```

#### 1389. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15306)

```diff
-             yF("happen near")
+             eI("happen near")
```

#### 1390. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15309)

```diff
-             HQ(FF.square)
+             yp(II.square)
```

#### 1391. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15312` → after: `L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15312) · [Before (L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15312)

```diff
-             VF
+             XI
```

#### 1392. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15316)

```diff
-             yF("Death hotspot")
+             eI("Death hotspot")
```

#### 1393. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15319)

```diff
-             VF
+             XI
```

#### 1394. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15321` → after: `L15321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15321) · [Before (L15321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15321)

```diff
-           `,parts:[null!==UF&&void 0!==UF?UF:`
+           `,parts:[null!==aI&&void 0!==aI?aI:`
```

#### 1395. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15323)

```diff
-             ZF
+             KI
```

#### 1396. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15326)

```diff
-             yF("of every 100")
+             eI("of every 100")
```

#### 1397. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15330)

```diff
-             VF
+             XI
```

#### 1398. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15333)

```diff
-             yF("in the past week happened at")
+             eI("in the past week happened at")
```

#### 1399. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15336` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15336) · [Before (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15336)

```diff
-             uQ(FF.square)
+             Gp(II.square)
```

#### 1400. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15340)

```diff
-             yF("in")
+             eI("in")
```

#### 1401. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15343)

```diff
-             FF.category
+             II.category
```

#### 1402. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15347)

```diff
-             yF("near")
+             eI("near")
```

#### 1403. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15350)

```diff
-             HQ(FF.square)
+             yp(II.square)
```

#### 1404. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15353` → after: `L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15353) · [Before (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15353)

```diff
-             EF
+             AI
```

#### 1405. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15355` → after: `L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15355) · [Before (L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15355)

```diff
-             VF
+             XI
```

#### 1406. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15358` → after: `L15358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15358) · [Before (L15358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15358)

```diff
-             yF("in 100 minutes of play")
+             eI("in 100 minutes of play")
```

#### 1407. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15362) · [Before (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15362)

```diff
-             uQ(LF, !1)
+             Gp(LI, !1)
```

#### 1408. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15364` → after: `L15364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15364) · [Before (L15364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15364)

```diff
-               ZQ(EF, 1)
+               Sp(AI, 1)
```

#### 1409. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15367` → after: `L15367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15367) · [Before (L15367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15367)

```diff
-               yF("of 100")
+               eI("of 100")
```

#### 1410. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15370` → after: `L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15370) · [Before (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15370)

```diff
-             yF("Busiest place")
+             eI("Busiest place")
```

#### 1411. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15373` → after: `L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15373) · [Before (L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15373)

```diff
-             EF
+             AI
```

#### 1412. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15377) · [Before (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15377)

```diff
-             uQ(FF.square)
+             Gp(II.square)
```

#### 1413. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15379` → after: `L15379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15379) · [Before (L15379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15379)

```diff
-             yF("with")
+             eI("with")
```

#### 1414. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15382` → after: `L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15382) · [Before (L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15382)

```diff
-             VF
+             XI
```

#### 1415. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15385` → after: `L15385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15385) · [Before (L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15385)

```diff
-             yF("of every 100 minutes played")
+             eI("of every 100 minutes played")
```

#### 1416. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15388` → after: `L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15388) · [Before (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15388)

```diff
-             0 === UF.length ? "" : `; ${yF("next busiest")}: ${UF.join(", ")}`
+             0 === aI.length ? "" : `; ${eI("next busiest")}: ${aI.join(", ")}`
```

#### 1417. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15392)

```diff
-             EF
+             AI
```

#### 1418. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15394` → after: `L15394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15394) · [Before (L15394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15394)

```diff
-             (0, zU.m)(VF)
+             (0, Va.j)(XI)
```

#### 1419. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15397) · [Before (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15397)

```diff
-             0 === LF ? ` ${yF("players")}` : ""
+             0 === LI ? ` ${eI("players")}` : ""
```

#### 1420. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15401)

```diff
-             yF("Players per")
+             eI("Players per")
```

#### 1421. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15404) · [Before (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15404)

```diff
-             FF.eventType
+             II.eventType
```

#### 1422. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15407` → after: `L15407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15407) · [Before (L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15407)

```diff
-             yF("event")
+             eI("event")
```

#### 1423. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15411)

```diff
-             yF("Players at each")
+             eI("Players at each")
```

#### 1424. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15414)

```diff
-             FF.eventType
+             II.eventType
```

#### 1425. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15417) · [Before (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15417)

```diff
-             pQ(UF.from, UF.to)
+             fp(aI.from, aI.to)
```

#### 1426. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15420` → after: `L15420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15420) · [Before (L15420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15420)

```diff
-             UF.isOrLater ? ` ${yF("or later")}` : ""
+             aI.isOrLater ? ` ${eI("or later")}` : ""
```

#### 1427. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15423` → after: `L15423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15423) · [Before (L15423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15423)

```diff
-             yF("loses the most")
+             eI("loses the most")
```

#### 1428. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15425` → after: `L15425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15425) · [Before (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15425)

```diff
-             (0, zU.m)(UF.fromPlayers)
+             (0, Va.j)(aI.fromPlayers)
```

#### 1429. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15428)

```diff
-             (0, zU.m)(UF.reached)
+             (0, Va.j)(aI.reached)
```

#### 1430. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15431)

```diff
-             yF("players")
+             eI("players")
```

#### 1431. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15435)

```diff
-             VF
+             XI
```

#### 1432. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15437` → after: `L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15437) · [Before (L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15437)

```diff
-             LF.join(", ")
+             LI.join(", ")
```

#### 1433. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15440)

```diff
-             FF.hasMore ? ", \u2026" : ""
+             II.hasMore ? ", \u2026" : ""
```

#### 1434. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15443) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15443)

```diff
-             ZF
+             KI
```

#### 1435. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15447) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15447)

```diff
-             VF
+             XI
```

#### 1436. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15450)

```diff
-             yF("This line, first inside")
+             eI("This line, first inside")
```

#### 1437. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15453` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15453) · [Before (L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15453)

```diff
-             yF("would log it")
+             eI("would log it")
```

#### 1438. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15456)

```diff
-             yF("between minute")
+             eI("between minute")
```

#### 1439. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15459` → after: `L15459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15459) · [Before (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15459)

```diff
-             FF.minute - 1
+             II.minute - 1
```

#### 1440. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15462)

```diff
-             yF("and")
+             eI("and")
```

#### 1441. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15465` → after: `L15465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15465) · [Before (L15465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15465)

```diff
-             FF.minute
+             II.minute
```

#### 1442. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15469) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15469)

```diff
-             yF("Minute")
+             eI("Minute")
```

#### 1443. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15472)

```diff
-             FF.minute
+             II.minute
```

#### 1444. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15476)

```diff
-             FF.ended
+             II.ended
```

#### 1445. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15479)

```diff
-             yF("in 100 plays end")
+             eI("in 100 plays end")
```

#### 1446. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15482` → after: `L15482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15482) · [Before (L15482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15482)

```diff
-             EF
+             AI
```

#### 1447. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15484` → after: `L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15484) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15484)

```diff
-             yF("most games")
+             eI("most games")
```

#### 1448. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15486)

```diff
-             FF.typicalEnded
+             II.typicalEnded
```

#### 1449. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15489)

```diff
-             FF.ended
+             II.ended
```

#### 1450. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15492)

```diff
-             yF("of every 100 sessions end")
+             eI("of every 100 sessions end")
```

#### 1451. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15495` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15495) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15495)

```diff
-             EF
+             AI
```

#### 1452. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15498` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15498) · [Before (L15498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15498)

```diff
-             yF("in a typical Bloxd game")
+             eI("in a typical Bloxd game")
```

#### 1453. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15500` → after: `L15500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15500) · [Before (L15500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15500)

```diff
-             FF.typicalEnded
+             II.typicalEnded
```

#### 1454. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15503` → after: `L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15503) · [Before (L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15503)

```diff
-             yF("do")
+             eI("do")
```

#### 1455. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15507)

```diff
-             yF("Only")
+             eI("Only")
```

#### 1456. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15510)

```diff
-             (0, zU.m)(FF.fewPlayers)
+             (0, Va.j)(II.fewPlayers)
```

#### 1457. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15513)

```diff
-             yF("players this week, so this is a hint.")
+             eI("players this week, so this is a hint.")
```

#### 1458. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15517)

```diff
-             yF("Only")
+             eI("Only")
```

#### 1459. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15520)

```diff
-             (0, zU.m)(FF.fewPlayers)
+             (0, Va.j)(II.fewPlayers)
```

#### 1460. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15523)

```diff
-             yF("players this week, so this is a hint:")
+             eI("players this week, so this is a hint:")
```

#### 1461. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15527)

```diff
-             ZF
+             KI
```

#### 1462. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15530)

```diff
-             VF
+             XI
```

#### 1463. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15532)

```diff
-           `,...UF]:[ZF,...EF.parts]}}function JQ(FF,LF){var yF,EF;const VF=null!==(yF=null===(EF=FF.stats)||void 0===EF?void 0:EF.rankingWindow.uniquePlayers)&&void 0!==yF?yF:0;return FF.heatmaps.flatMap((yF=>yF.events.flatMap((EF=>{if(!(0,XN.l)(EF.eventType)||null!==(0,Gu.g)(EF. … [truncated]
+           `,...aI]:[KI,...AI.parts]}}function Jp(II,LI){var eI,AI;const XI=null!==(eI=null===(AI=II.stats)||void 0===AI?void 0:AI.rankingWindow.uniquePlayers)&&void 0!==eI?eI:0;return II.heatmaps.flatMap((eI=>eI.events.flatMap((AI=>{if(!(0,lu.g)(AI.eventType)||null!==(0,vf.e)(AI. … [truncated]
```

#### 1464. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15534)

```diff
-             EF.eventType
+             AI.eventType
```

#### 1465. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15536` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15536) · [Before (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15536)

```diff
-             EF.eventValue
+             AI.eventValue
```

#### 1466. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15538` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15538) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15538)

```diff
-           `,selection:xv(yF,EF),score:(pF.count/ZF-Wv)*VF}]}))))}function GQ(FF){var LF,yF;if((null!==(LF=null===(yF=FF.stats)||void 0===yF?void 0:yF.rankingWindow.uniquePlayers)&&void 0!==LF?LF:0)<gv)return[];const EF=Yv(FF,bC(FF),gv),VF=Tv(FF,gv);return[...null===EF?[]:[EF],... … [truncated]
+           `,selection:bh(eI,AI),score:(SI.count/KI-Zh)*XI}]}))))}function Bp(II){var LI,eI;if((null!==(LI=null===(eI=II.stats)||void 0===eI?void 0:eI.rankingWindow.uniquePlayers)&&void 0!==LI?LI:0)<sh)return[];const AI=Ph(II,hH(II),sh),XI=kh(II,sh);return[...null===AI?[]:[AI],... … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15540` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15540) · [Before (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15540)

```diff
-             LF[yF - 1]
+             LI[eI - 1]
```

#### 1468. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15543)

```diff
-             FF
+             II
```

#### 1469. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15545)

```diff
-           `])).some((FF=>vQ.test(FF)))&&!LF.some((FF=>QQ.test(FF)))}((0,eu.k)(FF.to))&&FF.players>=bQ&&FF.players>=FF.fromPlayers*eQ));if(1!==VF.length)return null;const[UF]=VF;return{step:LF.from,fromPlayers:UF.fromPlayers,event:(0,eu.k)(UF.to),players:UF.players}}function aQ(FF … [truncated]
+           `])).some((II=>zp.test(II)))&&!LI.some((II=>dp.test(II)))}((0,Jf.i)(II.to))&&II.players>=pp&&II.players>=II.fromPlayers*hp));if(1!==XI.length)return null;const[aI]=XI;return{step:LI.from,fromPlayers:aI.fromPlayers,event:(0,Jf.i)(aI.to),players:aI.players}}function mp(II … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15547-L15548` → after: `L15547-L15548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15547-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15547-L15548) · [Before (L15547-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15547-L15548)

```diff
-             ZF.params[VF]
-           })`;return hr(UF,ZF.callback,ZF.params[LF],yF,pF,EF)}}function KQ(FF){return LF=>{const yF=sr(LF,[]);return null!==yF&&FF.test(yF.code)?yF:null}}const cQ=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),mQ=new Set(["e … [truncated]
+             KI.params[XI]
+           })`;return Vy(aI,KI.callback,KI.params[LI],eI,SI,AI)}}function Qp(II){return LI=>{const eI=ry(LI,[]);return null!==eI&&II.test(eI.code)?eI:null}}const ip=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Vp=new Set(["e … [truncated]
```

#### 1471. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15550)

```diff
-             LF("and")
+             LI("and")
```

#### 1472. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15552)

```diff
-           `:", "],{code:yF}]))}const YQ=3;const xQ=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,TQ=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,iQ=3,dQ=.15,FM=5,LM=.1,yM=3,EM=3,VM=2;function UM( … [truncated]
+           `:", "],{code:eI}]))}const bp=3;const kp=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,op=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,Iz=3,Lz=.15,ez=5,Az=.1,Xz=3,az=3,Kz=2;function Sz( … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15554)

```diff
-             FF
+             II
```

#### 1474. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15557)

```diff
-             LF
+             LI
```

#### 1475. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15559)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function uM(FF,LF){return FF.filter((FF=>FF.fromPlayers>=Math.max(FM,LF*LM)&&1-FF.reached/FF.fromPlayers>dQ)).sort(((FF,LF)=>FF.reached/FF.fromPlayers-LF.reached/LF.fromPlayers||LF.fromPlayers-LF.reached-(FF.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function uz(II,LI){return II.filter((II=>II.fromPlayers>=Math.max(ez,LI*Az)&&1-II.reached/II.fromPlayers>Lz)).sort(((II,LI)=>II.reached/II.fromPlayers-LI.reached/LI.fromPlayers||LI.fromPlayers-LI.reached-(II.fro … [truncated]
```

#### 1476. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15561)

```diff
-             uF.from.split(" / ").slice(0, -1).join(" / ")
+             fI.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1477. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15563` → after: `L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15563) · [Before (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15563)

```diff
-             FF.type
+             II.type
```

#### 1478. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15565` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15565) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15565)

```diff
-           `,EF=null!==(ZF=UF.get(yF))&&void 0!==ZF?ZF:{steps:[],firstPlayers:0,lastFrom:uF.from,lastNumber:-1/0};EF.steps.push({from:ZM(uF.from),to:ZM(uF.to),fromPlayers:uF.fromPlayers,reached:uF.players,isEnd:!1}),EF.firstPlayers=Math.max(EF.firstPlayers,uF.fromPlayers),LF.to>EF … [truncated]
+           `,AI=null!==(KI=aI.get(eI))&&void 0!==KI?KI:{steps:[],firstPlayers:0,lastFrom:fI.from,lastNumber:-1/0};AI.steps.push({from:fz(fI.from),to:fz(fI.to),fromPlayers:fI.fromPlayers,reached:fI.players,isEnd:!1}),AI.firstPlayers=Math.max(AI.firstPlayers,fI.fromPlayers),LI.to>AI … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15567)

```diff
-             LF.type
+             LI.type
```

#### 1480. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15570)

```diff
-             LF.value
+             LI.value
```

#### 1481. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15572-L15573` → after: `L15572-L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15572-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15572-L15573) · [Before (L15572-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15572-L15573)

```diff
-           `)})),yF=void 0===FF?uF.steps:[...uF.steps,{from:ZM(FF.from),to:ZM(FF.to),fromPlayers:FF.fromPlayers,reached:FF.players,isEnd:!0}];yF.length>=iQ&&uF.firstPlayers>=LF&&(null===pF||uF.firstPlayers>pF.firstPlayers)&&(pF={steps:yF,firstPlayers:uF.firstPlayers})}return pF}(F … [truncated]
-             LF.toLocaleString("en-US")
+           `)})),eI=void 0===II?fI.steps:[...fI.steps,{from:fz(II.from),to:fz(II.to),fromPlayers:II.fromPlayers,reached:II.players,isEnd:!0}];eI.length>=Iz&&fI.firstPlayers>=LI&&(null===SI||fI.firstPlayers>SI.firstPlayers)&&(SI={steps:eI,firstPlayers:fI.firstPlayers})}return SI}(I … [truncated]
+             LI.toLocaleString("en-US")
```

#### 1482. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15575)

```diff
-             LF
+             LI
```

#### 1483. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15578)

```diff
-             yF(FF.fromPlayers)
+             eI(II.fromPlayers)
```

#### 1484. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15581-L15582` → after: `L15581-L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15581-L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15581-L15582) · [Before (L15581-L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15581-L15582)

```diff
-             yF(FF.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,BU.f)(LF,EF,(0,BU.m)("\\d,.")).length>0}(FF,yF))).slice(0,"young"===EF?0:YC(EF)?VM:EM)}function eM(FF,LF,yF,EF){const VF=YC(yF),UF=LF[0]===FF.steps[0],ZF=EF(UF?"Hardest steps":"Next hardest steps"),pF="week"===FF.since?EF("past week") … [truncated]
+             eI(II.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,Ea.e)(LI,AI,(0,Ea.i)("\\d,.")).length>0}(II,eI))).slice(0,"young"===AI?0:PH(AI)?Kz:az)}function hz(II,LI,eI,AI){const XI=PH(eI),aI=LI[0]===II.steps[0],KI=AI(aI?"Hardest steps":"Next hardest steps"),SI="week"===II.since?AI("past week") … [truncated]
```

#### 1485. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15584)

```diff
-             ZF
+             KI
```

#### 1486. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15586` → after: `L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15586) · [Before (L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15586)

```diff
-             pF
+             SI
```

#### 1487. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15589` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15589) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15589)

```diff
-             EF("get to")
+             AI("get to")
```

#### 1488. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15592)

```diff
-             LF.to
+             LI.to
```

#### 1489. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15596)

```diff
-             FF.isFew ? `${(0,zU.m)(UF)} ${EF("of the")} ${(0,zU.m)(LF.fromPlayers)}` : `${ZF=UF,pF=LF.fromPlayers,String(ZF>0?Math.max(1,Math.round(ZF/pF*100)):0)} ${EF("in 100")}`
+             II.isFew ? `${(0,Va.j)(aI)} ${AI("of the")} ${(0,Va.j)(LI.fromPlayers)}` : `${KI=aI,SI=LI.fromPlayers,String(KI>0?Math.max(1,Math.round(KI/SI*100)):0)} ${AI("in 100")}`
```

#### 1490. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15599)

```diff
-             EF("players who get to")
+             AI("players who get to")
```

#### 1491. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15602)

```diff
-             LF.from
+             LI.from
```

#### 1492. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15605` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15605) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15605)

```diff
-             EF("don't")
+             AI("don't")
```

#### 1493. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15608` → after: `L15608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15608) · [Before (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15608)

```diff
-             VF
+             XI
```

#### 1494. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15610` → after: `L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15610) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15610)

```diff
-           `,uF]}}var ZF,pF;const HF=FF.isFew?(0,zU.m)(UF):`
+           `,fI]}}var KI,SI;const GI=II.isFew?(0,Va.j)(aI):`
```

#### 1495. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15612)

```diff
-             Math.round(UF / LF.fromPlayers * 100)
+             Math.round(aI / LI.fromPlayers * 100)
```

#### 1496. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15615) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15615)

```diff
-             (0, zU.m)(LF.fromPlayers)
+             (0, Va.j)(LI.fromPlayers)
```

#### 1497. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15618)

```diff
-             (0, zU.m)(LF.reached)
+             (0, Va.j)(LI.reached)
```

#### 1498. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15621` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15621) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15621)

```diff
-             EF("players")
+             AI("players")
```

#### 1499. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15623)

```diff
-               HF
+               GI
```

#### 1500. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15626-L15627` → after: `L15626-L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15626-L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15626-L15627) · [Before (L15626-L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15626-L15627)

```diff
-               EF("get no further")
-             }) `,uF]}}))}}const bM=10,vM=.25,QM=.9,MM=20,wM=.15,aM=5,RM=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,qM=3,gM=3,fM=2,tM=5,XM=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               AI("get no further")
+             }) `,fI]}}))}}const pz=10,zz=.25,dz=.9,Cz=20,wz=.15,mz=5,Uz=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,sz=3,Wz=3,Fz=2,lz=5,nz=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1501. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15629` → after: `L15629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15629) · [Before (L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15629)

```diff
-             FF.eventType
+             II.eventType
```

#### 1502. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15632` → after: `L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15632) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15632)

```diff
-             yF
+             eI
```

#### 1503. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15634` → after: `L15634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15634) · [Before (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15634)

```diff
-           `))})))return null;const LF=Object.fromEntries(FF.values.map((FF=>{let{value:LF,players:yF}=FF;return[LF,yF]}))),yF=uA({[FF.gameCategory]:{[FF.eventType]:LF}},aM)[0];if(void 0===yF)return null;const EF=yF.steps.filter((FF=>FF.from.players>=aM&&1-FF.share>wM)).sort(((FF, … [truncated]
+           `))})))return null;const LI=Object.fromEntries(II.values.map((II=>{let{value:LI,players:eI}=II;return[LI,eI]}))),eI=GT({[II.gameCategory]:{[II.eventType]:LI}},mz)[0];if(void 0===eI)return null;const AI=eI.steps.filter((II=>II.from.players>=mz&&1-II.share>wz)).sort(((II, … [truncated]
```

#### 1504. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15636)

```diff
-             GF
+             cI
```

#### 1505. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15638` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15638) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15638)

```diff
-             eF
+             JI
```

#### 1506. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15640)

```diff
-           `);var GF,eF;const bF="numbers"===NF.kind?"eventValues":"spot"===NF.kind?"heatmap":"playersPerEvent";return[{name:JF,eventType:LF.eventType,players:pF,names:nM(LF.eventType,LF.values.map((FF=>{let{value:LF}=FF;return LF}))),valueKeys:LF.values.flatMap((FF=>{let{value:LF … [truncated]
+           `);var cI,JI;const BI="numbers"===uI.kind?"eventValues":"spot"===uI.kind?"heatmap":"playersPerEvent";return[{name:vI,eventType:LI.eventType,players:SI,names:Mz(LI.eventType,LI.values.map((II=>{let{value:LI}=II;return LI}))),valueKeys:LI.values.flatMap((II=>{let{value:LI … [truncated]
```

#### 1507. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15642` → after: `L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15642) · [Before (L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15642)

```diff
-             (0, zU.I)(LF)
+             (0, Va.H)(LI)
```

#### 1508. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15644` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15644) · [Before (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15644)

```diff
-           `;return FF.names.some((FF=>{const LF=(0,zU.I)(FF);return""!==LF&&(yF.includes(`
+           `;return II.names.some((II=>{const LI=(0,Va.H)(II);return""!==LI&&(eI.includes(`
```

#### 1509. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15646` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15646) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15646)

```diff
-             LF
+             LI
```

#### 1510. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15650)

```diff
-             LF
+             LI
```

#### 1511. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15654)

```diff
-             LF
+             LI
```

#### 1512. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15656` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15656) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15656)

```diff
-           es `))}))}function KM(FF,LF){const yF=FF.valueKeys.length<=LF.valueKeys.length?FF:LF,EF=new Set(yF===FF?LF.valueKeys:FF.valueKeys),VF=yF.valueKeys.filter((FF=>EF.has(FF))).length;return VF>0&&2*VF>=yF.valueKeys.length}function cM(FF,LF,yF){const EF="young"===LF,VF={stat … [truncated]
+           es `))}))}function Qz(II,LI){const eI=II.valueKeys.length<=LI.valueKeys.length?II:LI,AI=new Set(eI===II?LI.valueKeys:II.valueKeys),XI=eI.valueKeys.filter((II=>AI.has(II))).length;return XI>0&&2*XI>=eI.valueKeys.length}function iz(II,LI,eI){const AI="young"===LI,XI={stat … [truncated]
```

#### 1513. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15658)

```diff
-             mM(FF, EF, UF, yF)
+             Vz(II, AI, aI, eI)
```

#### 1514. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15662` → after: `L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15662) · [Before (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15662)

```diff
-             (0, zU.m)(VF.players)
+             (0, Va.j)(XI.players)
```

#### 1515. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15665) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15665)

```diff
-             EF("players so far")
+             AI("players so far")
```

#### 1516. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15669)

```diff
-             (0, zU.m)(VF.players)
+             (0, Va.j)(XI.players)
```

#### 1517. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15672)

```diff
-             EF("players sent it")
+             AI("players sent it")
```

#### 1518. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15675` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15675) · [Before (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15675)

```diff
-             yF
+             eI
```

#### 1519. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15679) · [Before (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15679)

```diff
-             VF
+             XI
```

#### 1520. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15681` → after: `L15681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15681) · [Before (L15681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15681)

```diff
-             (0, zU.m)(UF)
+             (0, Va.j)(aI)
```

#### 1521. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15684)

```diff
-             0 === yF || LF ? ` ${EF("players")}` : ""
+             0 === eI || LI ? ` ${AI("players")}` : ""
```

#### 1522. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15688) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15688)

```diff
-             FF.join(", ")
+             II.join(", ")
```

#### 1523. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15691)

```diff
-             VF.hasMore ? ", \u2026" : ""
+             XI.hasMore ? ", \u2026" : ""
```

#### 1524. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15695` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15695) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15695)

```diff
-             UF
+             aI
```

#### 1525. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15697)

```diff
-             yF
+             eI
```

#### 1526. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15700` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15700) · [Before (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15700)

```diff
-             UF
+             aI
```

#### 1527. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15702` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15702) · [Before (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15702)

```diff
-               yF
+               eI
```

#### 1528. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15705` → after: `L15705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15705) · [Before (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15705)

```diff
-               VF.isFirstAndLast ? "" : `, ${EF("most first")}`
+               XI.isFirstAndLast ? "" : `, ${AI("most first")}`
```

#### 1529. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15708` → after: `L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15708) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15708)

```diff
-             VF.to
+             XI.to
```

#### 1530. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15711` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15711) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15711)

```diff
-             EF("or later")
+             AI("or later")
```

#### 1531. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15715)

```diff
-             (0, zU.m)(VF.fromPlayers)
+             (0, Va.j)(XI.fromPlayers)
```

#### 1532. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15718)

```diff
-             EF("players got to")
+             AI("players got to")
```

#### 1533. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15721)

```diff
-             VF.from
+             XI.from
```

#### 1534. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15723)

```diff
-             EF("only")
+             AI("only")
```

#### 1535. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15726` → after: `L15726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15726) · [Before (L15726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15726)

```diff
-             (0, zU.m)(VF.reached)
+             (0, Va.j)(XI.reached)
```

#### 1536. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15729` → after: `L15729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15729) · [Before (L15729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15729)

```diff
-             EF("got to")
+             AI("got to")
```

#### 1537. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15732` → after: `L15732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15732) · [Before (L15732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15732)

```diff
-             FF
+             II
```

#### 1538. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15734)

```diff
-             yF
+             eI
```

#### 1539. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15737)

```diff
-             VF.from
+             XI.from
```

#### 1540. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15740)

```diff
-             FF
+             II
```

#### 1541. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15743)

```diff
-             EF("loses the most")
+             AI("loses the most")
```

#### 1542. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15745` → after: `L15745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15745) · [Before (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15745)

```diff
-             (0, zU.m)(VF.fromPlayers)
+             (0, Va.j)(XI.fromPlayers)
```

#### 1543. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15748` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15748) · [Before (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15748)

```diff
-             (0, zU.m)(VF.reached)
+             (0, Va.j)(XI.reached)
```

#### 1544. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15751` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15751) · [Before (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15751)

```diff
-             EF("players")
+             AI("players")
```

#### 1545. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15753) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15753)

```diff
-             yF
+             eI
```

#### 1546. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15755)

```diff
-             EF("few players")
+             AI("few players")
```

#### 1547. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15759)

```diff
-             EF("the usual number is about")
+             AI("the usual number is about")
```

#### 1548. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15762)

```diff
-             dV(VF.median)
+             oX(XI.median)
```

#### 1549. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15764` → after: `L15764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15764) · [Before (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15764)

```diff
-             EF("this week")
+             AI("this week")
```

#### 1550. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15767` → after: `L15767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15767) · [Before (L15767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15767)

```diff
-             EF("the middle number this week is")
+             AI("the middle number this week is")
```

#### 1551. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15770` → after: `L15770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15770) · [Before (L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15770)

```diff
-             dV(VF.median)
+             oX(XI.median)
```

#### 1552. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15772)

```diff
-             EF("and half are between")
+             AI("and half are between")
```

#### 1553. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15775` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15775) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15775)

```diff
-             dV(VF.p25)
+             oX(XI.p25)
```

#### 1554. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15778` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15778) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15778)

```diff
-             EF("and")
+             AI("and")
```

#### 1555. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15781` → after: `L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15781) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15781)

```diff
-             dV(VF.p75)
+             oX(XI.p75)
```

#### 1556. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15783` → after: `L15783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15783) · [Before (L15783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15783)

```diff
-               (0, zU.m)(VF.players)
+               (0, Va.j)(XI.players)
```

#### 1557. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15786)

```diff
-               EF("players")
+               AI("players")
```

#### 1558. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15789)

```diff
-               FF
+               II
```

#### 1559. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15792` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15792) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15792)

```diff
-             2 * VF.count > VF.total ? EF("most happen near") : EF("lots happen near")
+             2 * XI.count > XI.total ? AI("most happen near") : AI("lots happen near")
```

#### 1560. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15795` → after: `L15795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15795) · [Before (L15795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15795)

```diff
-             VF.x + FF
+             XI.x + II
```

#### 1561. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15797) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15797)

```diff
-             VF.z + FF
+             XI.z + II
```

#### 1562. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15799) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15799)

```diff
-             EF("this week")
+             AI("this week")
```

#### 1563. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15802-L15805` → after: `L15802-L15805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15802-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15802-L15805) · [Before (L15802-L15805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15802-L15805)

```diff
-             function(FF, LF) {
-               const yF = LF > 0 ? Math.round(FF / LF * 100) : 0;
-               return String(FF > 0 ? Math.max(1, yF) : 0)
-             }(VF.count, VF.total)
+             function(II, LI) {
+               const eI = LI > 0 ? Math.round(II / LI * 100) : 0;
+               return String(II > 0 ? Math.max(1, eI) : 0)
+             }(XI.count, XI.total)
```

#### 1564. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15808` → after: `L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15808) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15808)

```diff
-             EF("of every 100 in the past week happened at")
+             AI("of every 100 in the past week happened at")
```

#### 1565. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15811` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15811) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15811)

```diff
-             VF.x
+             XI.x
```

#### 1566. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15814)

```diff
-             EF("to")
+             AI("to")
```

#### 1567. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15817)

```diff
-             VF.x + FF
+             XI.x + II
```

#### 1568. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15819` → after: `L15819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15819) · [Before (L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15819)

```diff
-             VF.z
+             XI.z
```

#### 1569. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15822) · [Before (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15822)

```diff
-             EF("to")
+             AI("to")
```

#### 1570. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L15825` → after: `L15825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R15825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/116.js#L15825) · [Before (L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/116.js#L15825)

```diff
-             VF.z + FF
+             XI.z + II
```
