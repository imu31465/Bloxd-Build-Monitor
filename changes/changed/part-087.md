# Changed — Bundle Modifications Report (Part 087 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `87 / 102` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 26. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296-L297` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/touchAudit.js#L296-L297)

```diff
-           Sw = `touch audit ${dw}\xd7${Hw}${Mw?", game HUD":""}: ${qw.length} targets${Yw.length>0?`, smallest ${Math.min(...Yw)} px`:""}, ${Bw.length} errors, ${zw.length} warnings`;
-         Uw.textContent = [Sw, ...[...Bw, ...zw].map((ww => `${ww.severity} ${ww.rule}: ${ww.label}: ${ww.detail}`)), ...hw.underOverlay.map((ww => `left out: ${ww}`)), "targets:", ...qw.map((ww => `${ww.label} ${ww.w}\xd7${ww.h} at ${ww.x},${ww.y}${ww.frequent?" (frequent)":""}`) … [truncated]
+           fO = `touch audit ${sO}\xd7${AO}${jO?", game HUD":""}: ${RO.length} targets${WO.length>0?`, smallest ${Math.min(...WO)} px`:""}, ${iO.length} errors, ${YO.length} warnings`;
+         MO.textContent = [fO, ...[...iO, ...YO].map((OO => `${OO.severity} ${OO.rule}: ${OO.label}: ${OO.detail}`)), ...EO.underOverlay.map((OO => `left out: ${OO}`)), "targets:", ...RO.map((OO => `${OO.label} ${OO.w}\xd7${OO.h} at ${OO.x},${OO.y}${OO.frequent?" (frequent)":""}`) … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   46422: (ww, Pw, Uw) => {
+   55417: (OO, DO, MO) => {
+     var TO = {
+       "./bedwars/bedwarsClient": [66473, 152, 224, 154, 297, 11],
+       "./bridgeBattle/bridgeBattleClient": [66589, 12],
+       "./buildAFactory2/buildAFactory2Client": [66596, 105, 107, 106, 108, 103, 222, 13],
+       "./carDash/carDashClient": [66636, 108, 14],
+       "./classic/classicClient": [66642, 15],
+       "./classic/smp2/smp2Client": [66647, 16],
+       "./clutch/clutchClient": [66663, 17],
+       "./containmentBreach/containmentBreachClient": [66670, 18],
+       "./cooking/cookingClient": [66801, 19],
+       "./defusal/defusalClient": [66810, 20],
+       "./frontline/frontlineClient": [66812, 105, 107, 106, 108, 103, 21],
+       "./goalRush/goalRushClient": [66833, 22],
+       "./greenville/greenvilleClient": [66835, 221, 23],
+       "./hideseek/hideseekClient": [66939, 24],
+ ... (26 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L7` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L47-L48) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L7)

```diff
-       b: () => uw,
-       f: () => jw
+       d: () => HO,
+       h: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9-L10` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L50-L51) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9-L10)

```diff
-     var Fw = Uw(166),
-       Dw = Uw(44838);
+     var TO = MO(115),
+       SO = MO(44901);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L54) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13)

```diff
-       return "pet" === ww || "aura" === ww ? (0, Dw.d)(Pw, ww) : null
+       return "pet" === OO || "aura" === OO ? (0, SO.b)(DO, OO) : null
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L18` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L59) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18)

```diff
-       return null !== (Uw = null !== (uw = (0, Fw.e)(ww, Pw)) && void 0 !== uw ? uw : null === (jw = (0, Dw.f)(Pw)) || void 0 === jw ? void 0 : jw.ownInFirstPerson) && void 0 !== Uw && Uw
+       return null !== (MO = null !== (HO = (0, TO.e)(OO, DO)) && void 0 !== HO ? HO : null === (IO = (0, SO.d)(DO)) || void 0 === IO ? void 0 : IO.ownInFirstPerson) && void 0 !== MO && MO
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L21` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L62) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L21)

```diff
-   42031: (ww, Pw, Uw) => {
+   42088: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L34` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L75) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L34)

```diff
-       d: () => uw,
+       b: () => HO,
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L39` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L80) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L39)

```diff
-   42033: (ww, Pw, Uw) => {
+   42095: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L83` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L124) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L83)

```diff
-   38617: (ww, Pw, Uw) => {
+   38938: (OO, DO, MO) => {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L126) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85)

```diff
-       b: () => uw,
+       c: () => HO,
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L87-L89` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L128-L130) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L87-L89)

```diff
-       g: () => ow,
-       j: () => Lw,
-       l: () => pw
+       h: () => kO,
+       k: () => aO,
+       m: () => uO
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L91-L92` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132-L133) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L91-L92)

```diff
-     var Fw = Uw(127),
-       Dw = Uw(2372);
+     var TO = MO(96),
+       SO = MO(2349);
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L97` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L138) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L97)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${uw}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${HO}`
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L111` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L152) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L111)

```diff
-   39051: (ww, Pw, Uw) => {
+   39177: (OO, DO, MO) => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L113-L114` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L154-L155) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L113-L114)

```diff
-       b: () => jw,
-       c: () => uw
+       c: () => IO,
+       f: () => HO
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L116` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L157) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L116)

```diff
-     var Fw = Uw(12450);
+     var TO = MO(12899);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L160) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119)

```diff
-         throw new Error(Fw.d.viewerLoadFailed.text)
+         throw new Error(TO.e.viewerLoadFailed.text)
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L135` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L176) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L135)

```diff
-   55275: (ww, Pw, Uw) => {
+   55414: (OO, DO, MO) => {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L138` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L179) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L138)

```diff
-       f: () => Dw
+       e: () => SO
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L150` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L191) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L150)

```diff
-   12450: (ww, Pw, Uw) => {
+   12899: (OO, DO, MO) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L152-L155` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L193-L196) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L152-L155)

```diff
-       d: () => jw,
-       g: () => Lw,
-       j: () => Kw,
-       m: () => ow
+       e: () => IO,
+       h: () => aO,
+       l: () => QO,
+       p: () => kO
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L157` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L198) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L157)

```diff
-     var Fw = Uw(25);
+     var TO = MO(18);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L276` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L317) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L276)

```diff
-       Fw.l.Kt("hideBottomMessage", ww.text)
+       TO.k.kL("hideBottomMessage", OO.text)
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L281-L282` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L322-L323) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L281-L282)

```diff
-       const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
-       Fw.l.Kt("showBottomMessage", {
+       const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
+       TO.k.kL("showBottomMessage", {
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L289` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L330) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L289)

```diff
-   41640: (ww, Pw, Uw) => {
+   38897: (OO, DO, MO) => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L291` → after: `L332-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L332-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L332-L348) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L291)

```diff
-       b: () => Kw,
+       c: () => HO,
+       g: () => SO
+     });
+     var TO = MO(13);
+ 
+     function SO(OO, DO) {
+       return OO && !DO
+     }
+ 
+     function HO() {
+       return SO(TO.e.get("isTouchScreen"), TO.e.get("clientEscMenuOptions").touchActionButtons)
+     }
+   },
+   41688: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => QO,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L294-L295` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L351) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L294-L295)

```diff
-       h: () => ow,
-       j: () => nw
+       i: () => wO
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L297-L299` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L353-L355) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L297-L299)

```diff
-     var Fw = Uw(802),
-       Dw = Uw(2372),
-       uw = Uw(7782);
+     var TO = MO(679),
+       SO = MO(2349),
+       HO = MO(7740);
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L329-L332` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L385-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L385-L388) · [Before (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L329-L332)

```diff
-         Qt: 1,
-         kPw: 2,
-         xPw: 3,
-         PQ: 4
+         LL: 1,
+         KDO: 2,
+         UDO: 3,
+         Jg: 4
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L366` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L422) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L366)

```diff
-         this.steps = new jw(pw, tw), this.events = new jw(Qw.length, tw), this.frames = new jw(hw.length, tw), this.cameraSets = new jw(uw.g, 256), this.changes = new jw(Zw.length, 256)
+         this.steps = new IO(uO, LO), this.events = new IO(zO.length, LO), this.frames = new IO(EO.length, LO), this.cameraSets = new IO(HO.f, 256), this.changes = new IO(xO.length, 256)
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L387` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L443) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L387)

```diff
-         ww[Pw + 6] !== ow.PQ && (null === (Uw = this.rings) || void 0 === Uw || Uw.steps.push(ww, Pw))
+         OO[DO + 6] !== kO.Jg && (null === (MO = this.rings) || void 0 === MO || MO.steps.push(OO, DO))
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L418` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L474) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L418)

```diff
-         return [`look records (${this.startedClient}): ${ew.join(",")}`, ...null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.steps.lines()) && void 0 !== ww ? ww : [], `mousemove events: ${Qw.join(",")}`, ...null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.event … [truncated]
+         return [`look records (${this.startedClient}): ${gO.join(",")}`, ...null !== (OO = null === MO || void 0 === MO ? void 0 : MO.steps.lines()) && void 0 !== OO ? OO : [], `mousemove events: ${zO.join(",")}`, ...null !== (DO = null === MO || void 0 === MO ? void 0 : MO.event … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L427` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L483) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L427)

```diff
-             const uw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.rows(Fw, Dw)) && void 0 !== Uw ? Uw : [];
+             const HO = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.rows(TO, SO)) && void 0 !== MO ? MO : [];
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L435-L436` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L491-L492) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L435-L436)

```diff
-           version: Fw.d,
-           client: null !== (Uw = this.startedClient) && void 0 !== Uw ? Uw : "not started",
+           version: TO.b,
+           client: null !== (MO = this.startedClient) && void 0 !== MO ? MO : "not started",
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L447` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L503) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L447)

```diff
-           Ie: null !== document.pointerLockElement,
+           qg: null !== document.pointerLockElement,
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L468` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L524) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L468)

```diff
-   46418: (ww, Pw, Uw) => {
+   46434: (OO, DO, MO) => {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L482-L483` → after: `L537-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L537-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537-L539) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L482-L483)

```diff
-       h: () => Dw,
-       j: () => Fw
+       f: () => IO,
+       j: () => SO,
+       l: () => TO
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L489` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L545) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L489)

```diff
-   12488: (ww, Pw, Uw) => {
+   12941: (OO, DO, MO) => {
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L491` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L547) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L491)

```diff
-       b: () => jw
+       e: () => IO
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L493-L495` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549-L551) · [Before (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L493-L495)

```diff
-     var Fw = Uw(18),
-       Dw = Uw(1177),
-       uw = Uw(127);
+     var TO = MO(13),
+       SO = MO(1105),
+       HO = MO(96);
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L498-L499` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554-L555) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L498-L499)

```diff
-       const ww = Fw.d.get("clientEscMenuOptions");
-       return Fw.d.get("isTouchScreen") || (0, uw.isMobile)() ? (0, Dw.s)(ww) : ww.mouseSensitivity
+       const OO = TO.e.get("clientEscMenuOptions");
+       return TO.e.get("isTouchScreen") || (0, HO.isMobile)() ? (0, SO.l)(OO) : OO.mouseSensitivity
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L502` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L502)

```diff
-   55270: (ww, Pw, Uw) => {
+   12768: (OO, DO, MO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L505` → after: `L561-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L561-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L561-L584) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L505)

```diff
-       f: () => Dw
+       d: () => IO,
+       e: () => uO,
+       g: () => kO
+     });
+     var TO = MO(18);
+     const SO = "touchSprintChanged";
+     let HO = !0;
+ 
+     function IO() {
+       return HO
+     }
+ 
+     function uO(OO) {
+       OO !== HO && (HO = OO, TO.k.kL(SO, OO))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L514` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L593) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L514)

```diff
-   43677: (ww, Pw, Uw) => {
+   43800: (OO, DO, MO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L517-L518` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L596-L597) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517-L518)

```diff
-       f: () => ow,
-       h: () => pw
+       e: () => kO,
+       i: () => uO
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L520-L521` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L599-L600) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L520-L521)

```diff
-     var Fw = Uw(1591),
-       Dw = Uw(43663);
+     var TO = MO(1552),
+       SO = MO(43782);
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L527` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L527)

```diff
-       if (Uw === Dw.uc) return;
+       if (MO === SO.Cc) return;
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L532` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L611) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L532)

```diff
-       return (0, Fw.d)(ow, !1, pw === Dw.wd ? null : pw)
+       return (0, TO.c)(kO, !1, uO === SO.Ud ? null : uO)
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L537` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L616) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537)

```diff
-       if (Fw.length > Dw.Cb) return !1;
+       if (TO.length > SO.zb) return !1;
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L544` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L623) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L544)

```diff
-       if (jw === Dw.uc) return;
+       if (IO === SO.Cc) return;
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L549` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L628) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549)

```diff
-   38521: (ww, Pw, Uw) => {
+   38877: (OO, DO, MO) => {
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L552` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L631) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L552)

```diff
-       f: () => ow
+       c: () => kO
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L633) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554)

```diff
-     var Fw = Uw(18);
+     var TO = MO(13);
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L561` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L640) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L561)

```diff
-       return null === (ww = Fw.d.get("showDistantNametags")) || void 0 === ww || ww
+       return null === (OO = TO.e.get("showDistantNametags")) || void 0 === OO || OO
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L570` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L649) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L570)

```diff
-       }()) && void 0 !== ww ? ww : pw() ? 0 : Dw
+       }()) && void 0 !== OO ? OO : uO() ? 0 : SO
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L573` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L652) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L573)

```diff
-   46416: (ww, Pw, Uw) => {
+   46429: (OO, DO, MO) => {
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L579` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L658) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L579)

```diff
-       drainTextRerasters: () => UK.b,
+       drainTextRerasters: () => uQ.d,
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L586-L587` → after: `L665-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L665-L666) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L586-L587)

```diff
-       loadTextIcons: () => UK.f,
-       rasterText: () => PK.d,
+       loadTextIcons: () => uQ.g,
+       rasterText: () => IQ.c,
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L589-L591` → after: `L668-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L668-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L668-L670) · [Before (L589-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L589-L591)

```diff
-       readDrawCensus: () => Xt.h,
-       setTextHost: () => UK.o,
-       setTextLocalPlayer: () => UK.q,
+       readDrawCensus: () => Dg.i,
+       setTextHost: () => uQ.n,
+       setTextLocalPlayer: () => uQ.o,
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L596-L597` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675-L676) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L596-L597)

```diff
-       textChanged: () => UK.v,
-       warmText: () => PK.f,
+       textChanged: () => uQ.t,
+       warmText: () => IQ.h,
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L601-L604` → after: `L680-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L680-L683) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601-L604)

```diff
-     Uw(41778);
-     var Fw = Uw(1392),
-       Dw = Uw(42109),
-       uw = Uw(472);
+     MO(41836);
+     var TO = MO(1357),
+       SO = MO(42199),
+       HO = MO(390);
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L606-L619` → after: `L685-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L685-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L685-L698) · [Before (L606-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L606-L619)

```diff
-     var pw = Uw(25),
-       ow = Uw(6304),
-       Lw = Uw(42102),
-       Kw = Uw(1632),
-       tw = Uw(785),
-       ew = Uw(45369),
-       Qw = Uw(7773),
-       hw = Uw(41417),
-       Ew = Uw(43663);
-     const Zw = Ew.Gb / 4,
-       gw = Ew.w.PlaySound,
-       Ww = Ew.w.SoundReset,
-       nw = Qw.U.ReplayFailed,
-       sw = Qw.U.RecorderEvent;
+     var uO = MO(18),
+       kO = MO(6326),
+       aO = MO(42190),
+       QO = MO(1609),
+       LO = MO(664),
+       gO = MO(45441),
+       zO = MO(7734),
+       EO = MO(41494),
+       PO = MO(43782);
+     const xO = PO.Db / 4,
+       XO = PO.m.PlaySound,
+       pO = PO.m.SoundReset,
+       wO = zO.Y.ReplayFailed,
+       CO = zO.Y.RecorderEvent;
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L623` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L702) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L623)

```diff
-         this.core = ww, this.memory = Pw, this.audio = Uw, this.serverIds = new Int32Array(256).fill(Ew.Ic), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = OO, this.memory = DO, this.audio = MO, this.serverIds = new Int32Array(256).fill(PO.Tc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L628` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L707) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L628)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.vww(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.UOO(), this.ensureViews()), this.scratchPtr
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L641` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L720) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L641)

```diff
-         return Ew.y.localId(this.apiView, 0)
+         return PO.q.localId(this.apiView, 0)
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L644` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L723) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L644)

```diff
-         return Ew.y.localDeaths(this.apiView, 0)
+         return PO.q.localDeaths(this.apiView, 0)
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L648-L650` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L727-L729) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L648-L650)

```diff
-           Pw = Ew.y.entRenderPtr(ww, 0),
-           Uw = Ew.y.entVisPtr(ww, 0),
-           Fw = Ew.y.entCapacity(ww, 0);
+           DO = PO.q.entRenderPtr(OO, 0),
+           MO = PO.q.entVisPtr(OO, 0),
+           TO = PO.q.entCapacity(OO, 0);
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L655` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L655)

```diff
-           this.renderCapacity = ww && Dw ? Fw : 0, this.render = ww && Dw ? ww : new Float32Array(0), this.vis = ww && Dw ? Dw : new Uint8Array(0)
+           this.renderCapacity = OO && SO ? TO : 0, this.render = OO && SO ? OO : new Float32Array(0), this.vis = OO && SO ? SO : new Uint8Array(0)
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L660` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L660)

```diff
-           return (0, hw.p)(ww, this.memory().buffer, Pw, Uw, Fw)
+           return (0, EO.r)(OO, this.memory().buffer, DO, MO, TO)
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L667` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L746) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L667)

```diff
-           return (0, hw.f)(this.memory().buffer, ww, Pw, Uw, Fw)
+           return (0, EO.h)(this.memory().buffer, OO, DO, MO, TO)
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L675` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L754) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675)

```diff
-         return (null === Fw || void 0 === Fw ? void 0 : Fw.buffer) === this.memory().buffer && Fw.byteOffset === Uw && Fw.byteLength >= ww ? Fw : (this.scratchView = this.memoryData(Uw, ww, 8, Pw), this.scratchView)
+         return (null === TO || void 0 === TO ? void 0 : TO.buffer) === this.memory().buffer && TO.byteOffset === MO && TO.byteLength >= OO ? TO : (this.scratchView = this.memoryData(MO, OO, 8, DO), this.scratchView)
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L678` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L757) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L678)

```diff
-         this.keepCorruption(new hw.e(ww))
+         this.keepCorruption(new EO.d(OO))
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L681` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L760) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L681)

```diff
-         if (!(ww instanceof hw.e)) throw ww;
+         if (!(OO instanceof EO.d)) throw OO;
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L699-L700` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778-L779) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L699-L700)

```diff
-             Dw = Lw + Qw.T;
-           if (Uw === Ew.w.EntitySpawned) {
+             SO = aO + zO.W;
+           if (MO === PO.m.EntitySpawned) {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L702-L706` → after: `L781-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L781-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781-L785) · [Before (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L702-L706)

```diff
-             if (Fw !== Ew.Kb.BYTES) throw qw(Uw, Lw, Fw);
-             const ww = Ew.Kb.serverId(uw, Dw);
-             this.spawned(ww, Ew.Kb.index(uw, Dw), Ew.Kb.kind(uw, Dw)), null === (jw = Pw.entityAdded) || void 0 === jw || jw.call(Pw, ww)
-           } else if ((Uw === Ew.w.ChunkSlot || Uw === Ew.w.EntityInfoChanged) && !(0, Ew.Wd)(Uw, uw, Dw, Fw, Pw)) throw qw(Uw, Lw, Fw);
-           Lw = Dw + (0, Qw.we)(Fw)
+             if (TO !== PO.Hb.BYTES) throw RO(MO, aO, TO);
+             const OO = PO.Hb.serverId(HO, SO);
+             this.spawned(OO, PO.Hb.index(HO, SO), PO.Hb.kind(HO, SO)), null === (IO = DO.entityAdded) || void 0 === IO || IO.call(DO, OO)
+           } else if ((MO === PO.m.ChunkSlot || MO === PO.m.EntityInfoChanged) && !(0, PO.pe)(MO, HO, SO, TO, DO)) throw RO(MO, aO, TO);
+           aO = SO + (0, zO.re)(TO)
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L712` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L791) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L712)

```diff
-           throw ow instanceof hw.e && (this.corruption ??= ow), ow
+           throw kO instanceof EO.d && (this.corruption ??= kO), kO
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L721-L723` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L800-L802) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L721-L723)

```diff
-             uw = Dw + Qw.T;
-           if ((65535 & ww) === Ew.w.EntityDespawned && ww >>> 16 === Ew.Kb.BYTES) {
-             const ww = Ew.Kb.serverId(Uw, uw);
+             HO = SO + zO.W;
+           if ((65535 & OO) === PO.m.EntityDespawned && OO >>> 16 === PO.Hb.BYTES) {
+             const OO = PO.Hb.serverId(MO, HO);
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L725` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L804) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L725)

```diff
-             if (this.despawned(ww, Ew.Kb.index(Uw, uw))) null === (Fw = Pw.entityRemoved) || void 0 === Fw || Fw.call(Pw, ww)
+             if (this.despawned(OO, PO.Hb.index(MO, HO))) null === (TO = DO.entityRemoved) || void 0 === TO || TO.call(DO, OO)
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L727` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L806) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L727)

```diff
-           Dw = uw + (0, Qw.we)(ww >>> 16)
+           SO = HO + (0, zO.re)(OO >>> 16)
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L743` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L822) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L743)

```diff
-             Mw = lw + Qw.T;
+             jO = UO + zO.W;
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L746` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L825) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L746)

```diff
-           else if (Fw === Qw.U.LocalPlayerBound) {
+           else if (TO === zO.Y.LocalPlayerBound) {
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L748` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L827) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L748)

```diff
-             if (dw !== Qw.Db) throw qw(Fw, lw, dw);
+             if (sO !== zO.Gb) throw RO(TO, UO, sO);
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L750` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L829) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L750)

```diff
-           } else if (Fw === Qw.U.LocalHurt) {
+           } else if (TO === zO.Y.LocalHurt) {
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L752` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L752)

```diff
-             if (dw !== Qw.zb) throw qw(Fw, lw, dw);
+             if (sO !== zO.Eb) throw RO(TO, UO, sO);
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L754` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L833) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L754)

```diff
-           } else if (Fw === Qw.U.AttackHit) {
+           } else if (TO === zO.Y.AttackHit) {
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L761-L762` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L840-L841) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L761-L762)

```diff
-             null === (Kw = Pw.attackHit) || void 0 === Kw || Kw.call(Pw, ww, Uw, Dw, 0 !== (uw & Qw.k.Crit), 0 !== (uw & Qw.k.HitSelf))
-           } else if (Fw === Qw.U.PhysicsType) {
+             null === (QO = DO.attackHit) || void 0 === QO || QO.call(DO, OO, MO, SO, 0 !== (HO & zO.l.Crit), 0 !== (HO & zO.l.HitSelf))
+           } else if (TO === zO.Y.PhysicsType) {
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L764` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L764)

```diff
-             if (dw !== Qw.gc) throw qw(Fw, lw, dw);
+             if (sO !== zO.ec) throw RO(TO, UO, sO);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L766` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L845) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L766)

```diff
-           } else if (Fw === Qw.U.VehicleEffect) {
+           } else if (TO === zO.Y.VehicleEffect) {
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L771` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L850) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L771)

```diff
-           } else if (Fw === Qw.U.ZoomChanged) {
+           } else if (TO === zO.Y.ZoomChanged) {
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L773` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L852) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L773)

```diff
-             if (dw !== Qw._d) throw qw(Fw, lw, dw);
+             if (sO !== zO.ae) throw RO(TO, UO, sO);
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L775` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L854) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L775)

```diff
-           } else if (Fw === Qw.U.ZoomDisabled) {
+           } else if (TO === zO.Y.ZoomDisabled) {
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L779` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L858) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L779)

```diff
-           } else if (Fw === Qw.U.BhopDisabled) {
+           } else if (TO === zO.Y.BhopDisabled) {
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L783` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L783)

```diff
-           } else if (Fw === Qw.U.GameCamera) {
+           } else if (TO === zO.Y.GameCamera) {
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L786` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L865) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L786)

```diff
-           } else if (Fw === Ew.w.ChunkSlot || Fw === Ew.w.EntityInfoChanged);
+           } else if (TO === PO.m.ChunkSlot || TO === PO.m.EntityInfoChanged);
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L794-L795` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L873-L874) · [Before (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L794-L795)

```diff
-           } else if (Fw >= Ew.Vc && Fw <= Ew.Xc && Fw !== Qw.U.EnvLighting) {
-             if (!(0, Ew.Wd)(Fw, jw, Mw, dw, Pw)) throw qw(Fw, lw, dw);
+           } else if (TO >= PO.id && TO <= PO.md && TO !== zO.Y.EnvLighting) {
+             if (!(0, PO.pe)(TO, IO, jO, sO, DO)) throw RO(TO, UO, sO);
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L802` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L881) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L802)

```diff
-           lw = Mw + (0, Qw.we)(dw)
+           UO = jO + (0, zO.re)(sO)
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L809` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L888) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L809)

```diff
-         const Pw = Ew.y.audioViewPtr(this.apiView, 0),
+         const DO = PO.q.audioViewPtr(this.apiView, 0),
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L812` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L891) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L812)

```diff
-         (null === (ww = Fw) || void 0 === ww ? void 0 : ww.buffer) === Uw && Fw.byteOffset === Pw || (Fw = (0, hw.f)(Uw, Pw, Ew.B.BYTES, 8, "the audio view"), this.audioView = Fw), Fw && this.audio.applyListener(Fw)
+         (null === (OO = TO) || void 0 === OO ? void 0 : OO.buffer) === MO && TO.byteOffset === DO || (TO = (0, EO.h)(MO, DO, PO.s.BYTES, 8, "the audio view"), this.audioView = TO), TO && this.audio.applyListener(TO)
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L815` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L894) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L815)

```diff
-         return this.indexById.get("number" === typeof ww ? ww : +ww)
+         return this.indexById.get("number" === typeof OO ? OO : +OO)
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L818` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L897) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L818)

```diff
-         return ww !== Ew.Ic && ww === Ew.y.localId(this.apiView, 0)
+         return OO !== PO.Tc && OO === PO.q.localId(this.apiView, 0)
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L822` → after: `L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L901) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L822)

```diff
-         return this.readPosition("number" === typeof ww ? ww : +ww, Pw) ? Pw : null
+         return this.readPosition("number" === typeof OO ? OO : +OO, DO) ? DO : null
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L827` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L906) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L827)

```diff
-           for (let ww = 0; ww < 3; ww++) Pw[ww] = Ew.y.localPos(Uw, 0, ww);
+           for (let OO = 0; OO < 3; OO++) DO[OO] = PO.q.localPos(MO, 0, OO);
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L837` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L916) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L837)

```diff
-         for (let uw = 0; uw < 3; uw++) Pw[uw] = this.render[Dw + uw] + Ew.y.origin(Uw, 0, uw);
+         for (let HO = 0; HO < 3; HO++) DO[HO] = this.render[SO + HO] + PO.q.origin(MO, 0, HO);
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L848` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L927) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L848)

```diff
-         return 0 === Uw ? null : 0 !== (Uw & Ew.Td.Alive)
+         return 0 === MO ? null : 0 !== (MO & PO.le.Alive)
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L852` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L931) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L852)

```diff
-         return void 0 === Pw ? this.isLocal("number" === typeof ww ? ww : +ww) ? "Player" : null : lw(this.kinds[Pw])
+         return void 0 === DO ? this.isLocal("number" === typeof OO ? OO : +OO) ? "Player" : null : UO(this.kinds[DO])
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L855` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L934) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L855)

```diff
-         if (Pw >= 1048576) throw new hw.e(`entity ${ww} spawned at index ${Pw}`);
+         if (DO >= 1048576) throw new EO.d(`entity ${OO} spawned at index ${DO}`);
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L860` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L939) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L860)

```diff
-         return this.indexById.get(ww) === Pw && (this.indexById.delete(ww), Uw = !0), Pw < this.serverIds.length && this.serverIds[Pw] === ww && (this.serverIds[Pw] = Ew.Ic, this.kinds[Pw] = 0, this.idStr[Pw] = null), Uw
+         return this.indexById.get(OO) === DO && (this.indexById.delete(OO), MO = !0), DO < this.serverIds.length && this.serverIds[DO] === OO && (this.serverIds[DO] = PO.Tc, this.kinds[DO] = 0, this.idStr[DO] = null), MO
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L867` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L867)

```diff
-         const Fw = new Int32Array(Uw).fill(Ew.Ic);
+         const TO = new Int32Array(MO).fill(PO.Tc);
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L879` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L958) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L879)

```diff
-         this.buffer = ww, this.viewPtr < 0 && (this.viewPtr = this.core.x_()), this.view = new DataView(ww, this.viewPtr, Ew.y.BYTES), this.rereadDirectory()
+         this.buffer = OO, this.viewPtr < 0 && (this.viewPtr = this.core.K8()), this.view = new DataView(OO, this.viewPtr, PO.q.BYTES), this.rereadDirectory()
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L884` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L963) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L884)

```diff
-       return ww >>> Ew.e === Ew.x.Item
+       return OO >>> PO.d === PO.p.Item
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L889-L895` → after: `L968-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L968-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L968-L974) · [Before (L889-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L889-L895)

```diff
-       const Fw = ww & Ew.h;
-       switch (ww >>> Ew.e) {
-         case Ew.x.Lifeform:
-           return null !== (Pw = tw.d[Fw]) && void 0 !== Pw ? Pw : null;
-         case Ew.x.Throwable:
-           return null !== (Uw = ew.l[Fw]) && void 0 !== Uw ? Uw : null;
-         case Ew.x.Mesh:
+       const TO = OO & PO.g;
+       switch (OO >>> PO.d) {
+         case PO.p.Lifeform:
+           return null !== (DO = LO.j[TO]) && void 0 !== DO ? DO : null;
+         case PO.p.Throwable:
+           return null !== (MO = gO.l[TO]) && void 0 !== MO ? MO : null;
+         case PO.p.Mesh:
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L897` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L976) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L897)

```diff
-         case Ew.x.Audio:
+         case PO.p.Audio:
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L899` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L978) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L899)

```diff
-         case Ew.x.Item:
+         case PO.p.Item:
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L908` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L987) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L908)

```diff
-       if (Uw < Qw.Bd.HEAD_BYTES) return null;
+       if (MO < zO.Ed.HEAD_BYTES) return null;
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L912-L913` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L991-L992) · [Before (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L912-L913)

```diff
-         jw = Qw.Bd.HEAD_BYTES + (0, Qw.we)(Dw);
-       if (Fw !== Qw.Bd.UPDATE && Fw !== Qw.Bd.REMOVE || Dw > Uw || jw + uw > Uw) return null;
+         IO = zO.Ed.HEAD_BYTES + (0, zO.re)(SO);
+       if (TO !== zO.Ed.UPDATE && TO !== zO.Ed.REMOVE || SO > MO || IO + HO > MO) return null;
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L920` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L999) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L920)

```diff
-         name: pw(Qw.Bd.HEAD_BYTES, Dw),
+         name: uO(zO.Ed.HEAD_BYTES, SO),
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L926-L935` → after: `L1005-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1005-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1005-L1014) · [Before (L926-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926-L935)

```diff
-       return new hw.e(`event ${ww} at ${Pw} of ${Uw} bytes`)
-     }
-     var Mw = Uw(9371),
-       mw = Uw(448);
-     var fw = Uw(42141),
-       Bw = Uw(2647),
-       zw = Uw(12080),
-       Yw = Uw(44032),
-       Sw = Uw(2577),
-       iw = Uw(42044);
+       return new EO.d(`event ${OO} at ${DO} of ${MO} bytes`)
+     }
+     var jO = MO(9426),
+       eO = MO(372);
+     var yO = MO(42227),
+       iO = MO(2614),
+       YO = MO(12559),
+       WO = MO(44142),
+       fO = MO(2555),
+       NO = MO(42106);
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L972` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1051) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L972)

```diff
-     var KP = Uw(42322);
+     var aD = MO(42397);
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L977` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1056) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L977)

```diff
-       return Math.abs(Pw - Dw) < 1e-9 ? Pw : Dw
+       return Math.abs(DO - SO) < 1e-9 ? DO : SO
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L981` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1060) · [Before (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L981)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Qv = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1026` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1105) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026)

```diff
-           this.phase = "hold", this.Qv = 0, Fw = Math.max(0, ww - Dw), Uw = !0
+           this.phase = "hold", this.vY = 0, TO = Math.max(0, OO - SO), MO = !0
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1030-L1031` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109-L1110) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1030-L1031)

```diff
-           this.Qv += Fw;
-           const ww = Math.min(this.Qv - this.holdMs, this.sinceTurnMs - Xw);
+           this.vY += TO;
+           const OO = Math.min(this.vY - this.holdMs, this.sinceTurnMs - VO);
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1039-L1040` → after: `L1118-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1118-L1119) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1039-L1040)

```diff
-       rG: 0,
-       IG: 0
+       mY: 0,
+       FY: 0
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1076` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1155) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1076)

```diff
-       return "string" === typeof ww ? ww : ZP(ww, 3) ? lP(ww) : void 0
+       return "string" === typeof OO ? OO : PD(OO, 3) ? KD(OO) : void 0
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1102` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1181) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1102)

```diff
-       if (void 0 !== ww) return "string" === typeof ww ? WP.includes(ww) ? ww : void 0 : ZP(ww, 4) ? [aP(ww[0], 0, 1, 0), aP(ww[1], pP, oP, 0), aP(ww[2], 0, 1, 1), aP(ww[3], pP, oP, 1)] : "linear"
+       if (void 0 !== OO) return "string" === typeof OO ? XD.includes(OO) ? OO : void 0 : PD(OO, 4) ? [CD(OO[0], 0, 1, 0), CD(OO[1], ID, uD, 0), CD(OO[2], 0, 1, 1), CD(OO[3], ID, uD, 1)] : "linear"
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1122` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1201) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1122)

```diff
-         holdMs: aP(null !== (Pw = ww.holdMs) && void 0 !== Pw ? Pw : 0, 0, Uw, 0),
+         holdMs: CD(null !== (DO = OO.holdMs) && void 0 !== DO ? DO : 0, 0, MO, 0),
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1159-L1160` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1238-L1239) · [Before (L1159-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1159-L1160)

```diff
-     var GP = Uw(42329),
-       vP = Uw(41853);
+     var dD = MO(42403),
+       qD = MO(41927);
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1168` → after: `L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1247) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1168)

```diff
-       return null !== (Uw = ww.fov) && void 0 !== Uw ? Uw : Pw.getDefaultFov()
+       return null !== (MO = OO.fov) && void 0 !== MO ? MO : DO.getDefaultFov()
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1183` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1262) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1183)

```diff
-         this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.jZ = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Tx = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1187-L1190` → after: `L1266-L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1266-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1266-L1269) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1187-L1190)

```diff
-           heading: (0, iw.r)((0, Sw.j)(null !== (Dw = ww.viewHeading) && void 0 !== Dw ? Dw : 0)),
-           pitch: (0, iw.j)((0, Sw.j)(null !== (uw = ww.viewElevation) && void 0 !== uw ? uw : 45))
-         }, this.closestDistance = null !== (jw = ww.closestDistance) && void 0 !== jw ? jw : Math.min(6, null !== (pw = ww.furthestDistance) && void 0 !== pw ? pw : 1 / 0), this.furthestDistance = null !== (ow = ww.furthestDistance) && void 0 !== ow ? ow : Math.max(64, this.close … [truncated]
-         const Lw = (0, iw.i)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, NO.t)((0, fO.j)(null !== (SO = OO.viewHeading) && void 0 !== SO ? SO : 0)),
+           pitch: (0, NO.i)((0, fO.j)(null !== (HO = OO.viewElevation) && void 0 !== HO ? HO : 45))
+         }, this.closestDistance = null !== (IO = OO.closestDistance) && void 0 !== IO ? IO : Math.min(6, null !== (uO = OO.furthestDistance) && void 0 !== uO ? uO : 1 / 0), this.furthestDistance = null !== (kO = OO.furthestDistance) && void 0 !== kO ? kO : Math.max(64, this.close … [truncated]
+         const aO = (0, NO.g)(this.base.heading, this.base.pitch, this.forward),
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1197-L1200` → after: `L1276-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1276-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1276-L1279) · [Before (L1197-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1197-L1200)

```diff
-         this.placeGoal(null !== (Fw = this.settings.fov) && void 0 !== Fw ? Fw : this.Tt.getBaseFov()), this.goal[4] = (0, iw.t)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const uw = null !== (Dw = this.settings.smoothMs) && void 0 !== Dw ? Dw : 400;
-         !this.started || uw < 1 ? (CP(this.goal, this.smoothed), this.jZ.fill(0), this.started = !0) : RP(this.smoothed, this.jZ, this.goal, uw, ww), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, iw.j)(this.smoothed[5]), Pw.apply(this.angles, Uw);
-         const jw = (0, iw.i)(Uw.heading, Uw.pitch, this.forward);
+         this.placeGoal(null !== (TO = this.settings.fov) && void 0 !== TO ? TO : this.qL.getBaseFov()), this.goal[4] = (0, NO.y)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const HO = null !== (SO = this.settings.smoothMs) && void 0 !== SO ? SO : 400;
+         !this.started || HO < 1 ? (hD(this.goal, this.smoothed), this.Tx.fill(0), this.started = !0) : cD(this.smoothed, this.Tx, this.goal, HO, OO), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, NO.i)(this.smoothed[5]), DO.apply(this.angles, MO);
+         const IO = (0, NO.g)(MO.heading, MO.pitch, this.forward);
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1202` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1281) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1202)

```diff
-         Uw.fov = yP(this.settings, this.Tt)
+         MO.fov = rD(this.settings, this.qL)
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1205` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1284) · [Before (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1205)

```diff
-         ww instanceof OP && (CP(ww.goal, this.goal), CP(ww.smoothed, this.smoothed), CP(ww.jZ, this.jZ), this.framedTargets = ww.framedTargets, this.started = ww.started)
+         OO instanceof JD && (hD(OO.goal, this.goal), hD(OO.smoothed, this.smoothed), hD(OO.Tx, this.Tx), this.framedTargets = OO.framedTargets, this.started = OO.started)
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1208` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1287) · [Before (L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1208)

```diff
-         this.jZ.fill(0), this.started = !1
+         this.Tx.fill(0), this.started = !1
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1219` → after: `L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1298) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1219)

```diff
-           const ww = this.targets.aimPoint(this.Tt.localPlayerId);
+           const OO = this.targets.aimPoint(this.qL.localPlayerId);
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1236-L1238` → after: `L1315-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1315-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1315-L1317) · [Before (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1236-L1238)

```diff
-           jw = Math.atan(uw * (!0 === this.settings.letterbox ? vP.e : 1)),
-           pw = Math.atan(uw * this.Tt.getAspectRatio()),
-           ow = (Dw + (null !== (Pw = this.settings.padding) && void 0 !== Pw ? Pw : 2)) / Math.sin(Math.min(jw, pw));
+           IO = Math.atan(HO * (!0 === this.settings.letterbox ? qD.d : 1)),
+           uO = Math.atan(HO * this.qL.getAspectRatio()),
+           kO = (SO + (null !== (DO = this.settings.padding) && void 0 !== DO ? DO : 2)) / Math.sin(Math.min(IO, uO));
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1250` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1329) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1250)

```diff
-         this.limits = ww, this.yawOffset = 0, this.pitchOffset = 0, this.sQ = 0, this.pointedAt = null
+         this.limits = OO, this.yawOffset = 0, this.pitchOffset = 0, this.Lz = 0, this.pointedAt = null
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1253` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1332) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1253)

```diff
-         this.limits && (this.yawOffset = ww.yawOffset, this.pitchOffset = ww.pitchOffset, this.sQ = ww.sQ)
+         this.limits && (this.yawOffset = OO.yawOffset, this.pitchOffset = OO.pitchOffset, this.Lz = OO.Lz)
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1258-L1260` → after: `L1337-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1337-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1337-L1339) · [Before (L1258-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1258-L1260)

```diff
-         const Fw = Number.isFinite(Pw.rG) ? Pw.rG : 0,
-           Dw = Number.isFinite(Pw.IG) ? Pw.IG : 0;
-         if (Pw.pointedAt) this.sQ = 0, this.pointedAt = {
+         const TO = Number.isFinite(DO.mY) ? DO.mY : 0,
+           SO = Number.isFinite(DO.FY) ? DO.FY : 0;
+         if (DO.pointedAt) this.Lz = 0, this.pointedAt = {
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1264` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1343) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1264)

```diff
-         else if (0 !== Fw || 0 !== Dw) this.sQ = 0, this.yawOffset += Fw, this.pitchOffset += Dw;
+         else if (0 !== TO || 0 !== SO) this.Lz = 0, this.yawOffset += TO, this.pitchOffset += SO;
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1266-L1267` → after: `L1345-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1345-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1345-L1346) · [Before (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1266-L1267)

```diff
-           const Pw = Math.max(0, this.sQ + ww - 200) - Math.max(0, this.sQ - 200);
-           if (this.sQ += ww, void 0 !== Uw.returnMs && Pw > 0) {
+           const DO = Math.max(0, this.Lz + OO - 200) - Math.max(0, this.Lz - 200);
+           if (this.Lz += OO, void 0 !== MO.returnMs && DO > 0) {
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1275` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1354) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1275)

```diff
-         if (ww.maxYaw >= 180) this.yawOffset = (0, iw.s)(0, this.yawOffset);
+         if (OO.maxYaw >= 180) this.yawOffset = (0, NO.x)(0, this.yawOffset);
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1284-L1286` → after: `L1363-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1363-L1365) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1284-L1286)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, iw.s)(ww.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ww.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const Uw = (0, iw.j)(ww.pitch + this.pitchOffset);
-         this.pitchOffset = Uw - ww.pitch, Pw.heading = (0, iw.r)(ww.heading + this.yawOffset), Pw.pitch = Uw
+         this.pointedAt && this.limits && (this.yawOffset = (0, NO.x)(OO.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - OO.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const MO = (0, NO.i)(OO.pitch + this.pitchOffset);
+         this.pitchOffset = MO - OO.pitch, DO.heading = (0, NO.t)(OO.heading + this.yawOffset), DO.pitch = MO
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1289` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1368) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1289)

```diff
-         Pw.heading = (0, iw.r)(ww.heading - this.yawOffset), Pw.pitch = (0, iw.j)(ww.pitch - this.pitchOffset)
+         DO.heading = (0, NO.t)(OO.heading - this.yawOffset), DO.pitch = (0, NO.i)(OO.pitch - this.pitchOffset)
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1317` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1396) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1317)

```diff
-       for (let jw = 0; jw < 3; jw++) uw[jw] = Dw ? ww[jw] * Fw : Uw[jw] - Pw[jw];
+       for (let IO = 0; IO < 3; IO++) HO[IO] = SO ? OO[IO] * TO : MO[IO] - DO[IO];
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1340-L1343` → after: `L1419-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1419-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1419-L1422) · [Before (L1340-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1340-L1343)

```diff
-       const pw = uw ? ww : 2 * Pw - Uw,
-         ow = jw ? Uw : 2 * Pw - ww,
-         Lw = uw ? Fw : Dw,
-         Kw = jw ? Dw : Fw,
+       const uO = HO ? OO : 2 * DO - MO,
+         kO = IO ? MO : 2 * DO - OO,
+         aO = HO ? TO : SO,
+         QO = IO ? SO : TO,
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1362` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1441) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1362)

```diff
-       return Math.abs(ww.pitch) >= iw.e
+       return Math.abs(OO.pitch) >= NO.c
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1390` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1469) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1390)

```diff
-         if (uw > 0 && "aim" !== Lw && "aim" !== Kw && this.liveTangent(ww, pw)) return Uw.heading = (0, iw.r)(pw.heading), void(Uw.pitch = pw.pitch);
+         if (HO > 0 && "aim" !== aO && "aim" !== QO && this.liveTangent(OO, uO)) return MO.heading = (0, NO.t)(uO.heading), void(MO.pitch = uO.pitch);
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1395-L1397` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1474-L1476) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1395-L1397)

```diff
-           Qw = (0, iw.t)(pw.heading, ow.heading),
-           hw = PU(ww, tw ? (0, iw.t)(pw.heading, this.beforeAngles.heading) : 0, pw.heading, Qw, ew ? (0, iw.t)(Qw, this.afterAngles.heading) : 0, tw, ew);
-         Uw.heading = (0, iw.r)(hw), Uw.pitch = (0, iw.j)(PU(ww, this.beforeAngles.pitch, pw.pitch, ow.pitch, this.afterAngles.pitch, tw, ew))
+           zO = (0, NO.y)(uO.heading, kO.heading),
+           EO = OM(OO, LO ? (0, NO.y)(uO.heading, this.beforeAngles.heading) : 0, uO.heading, zO, gO ? (0, NO.y)(zO, this.afterAngles.heading) : 0, LO, gO);
+         MO.heading = (0, NO.t)(EO), MO.pitch = (0, NO.i)(OM(OO, this.beforeAngles.pitch, uO.pitch, kO.pitch, this.afterAngles.pitch, LO, gO))
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1409` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1488) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1409)

```diff
-         if (Dw.lookDirection) return (0, iw.m)(Dw.lookDirection, Fw), "aim";
+         if (SO.lookDirection) return (0, NO.o)(SO.lookDirection, TO), "aim";
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1412` → after: `L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1491) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1412)

```diff
-           if (ww) return (0, iw.q)(Pw, ww, Fw), "aim"
+           if (OO) return (0, NO.r)(DO, OO, TO), "aim"
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1422` → after: `L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1501) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1422)

```diff
-         return JP(Dw) > 1e-9 ? ((0, iw.m)(Dw, Pw), !0) : !(IP(Uw, Fw) < TP) && ((0, iw.m)(NP(Uw, Fw, ww.u < .5 ? ww.toTangent : ww.fromTangent, Dw), Pw), !0)
+         return FD(SO) > 1e-9 ? ((0, NO.o)(SO, DO), !0) : !(vD(MO, TO) < mD) && ((0, NO.o)(bD(MO, TO, OO.u < .5 ? OO.toTangent : OO.fromTangent, SO), DO), !0)
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1427` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1506) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1427)

```diff
-         if (JP(Dw) > 1e-9) return (0, iw.m)(Dw, {
+         if (FD(SO) > 1e-9) return (0, NO.o)(SO, {
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1431-L1432` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1510-L1511) · [Before (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1431-L1432)

```diff
-         const uw = null !== (Fw = this.restDirectionTo(Uw, Uw + 1, ww, Pw)) && void 0 !== Fw ? Fw : this.restDirectionTo(Uw, Uw - 1, ww, Pw);
-         return uw ? (0, iw.m)(uw, {
+         const HO = null !== (TO = this.restDirectionTo(MO, MO + 1, OO, DO)) && void 0 !== TO ? TO : this.restDirectionTo(MO, MO - 1, OO, DO);
+         return HO ? (0, NO.o)(HO, {
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1452` → after: `L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1531) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1452)

```diff
-       }(ww.lookDirection, Pw.lookDirection) : (Fw = ww.lookAt, Dw = Pw.lookAt, "object" !== typeof Fw || "object" !== typeof Dw ? Fw === Dw : IP(Fw, Dw) < TP);
+       }(OO.lookDirection, DO.lookDirection) : (TO = OO.lookAt, SO = DO.lookAt, "object" !== typeof TO || "object" !== typeof SO ? TO === SO : vD(TO, SO) < mD);
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1479` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1558) · [Before (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1479)

```diff
-             easing: (0, KP.m)(null !== (Pw = ww.easing) && void 0 !== Pw ? Pw : "linear")
+             easing: (0, aD.r)(null !== (DO = OO.easing) && void 0 !== DO ? DO : "linear")
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1493-L1496` → after: `L1572-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1572-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1572-L1575) · [Before (L1493-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1493-L1496)

```diff
-             const jw = null !== ww && void 0 !== ww ? ww : bP(null !== Uw && void 0 !== Uw ? Uw : Pw, Pw),
-               pw = null !== Uw && void 0 !== Uw ? Uw : bP(null !== ww && void 0 !== ww ? ww : Pw, Pw),
-               ow = ww ? Fw : Dw,
-               Lw = Uw ? Dw : Fw,
+             const IO = null !== OO && void 0 !== OO ? OO : GD(null !== MO && void 0 !== MO ? MO : DO, DO),
+               uO = null !== MO && void 0 !== MO ? MO : GD(null !== OO && void 0 !== OO ? OO : DO, DO),
+               kO = OO ? TO : SO,
+               aO = MO ? SO : TO,
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1533` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1612) · [Before (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1533)

```diff
-         return Uw.index = Fw, Uw.toIndex = Dw, Uw.segmentMs = uw, Uw.u = uw > 0 ? (0, KP.k)((ww - Pw[Fw].timeMs) / uw, Pw[Fw].easing) : 1, Uw.curved = this.smooth && uw > 0, Uw.beforeIndex = this.prevNodes[Fw], Uw.afterIndex = this.nextNodes[Dw], Uw.beforeMs = this.prevGaps[Fw],  … [truncated]
+         return MO.index = TO, MO.toIndex = SO, MO.segmentMs = HO, MO.u = HO > 0 ? (0, aD.q)((OO - DO[TO].timeMs) / HO, DO[TO].easing) : 1, MO.curved = this.smooth && HO > 0, MO.beforeIndex = this.prevNodes[TO], MO.afterIndex = this.nextNodes[SO], MO.beforeMs = this.prevGaps[TO],  … [truncated]
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1547` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1626) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1547)

```diff
-         return null !== (Uw = this.nodes[ww].keyframe.fov) && void 0 !== Uw ? Uw : Pw
+         return null !== (MO = this.nodes[OO].keyframe.fov) && void 0 !== MO ? MO : DO
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1552` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1631) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1552)

```diff
-         return Fw >= 0 && Fw <= Uw ? Fw : this.loopMs <= 0 || Uw < 2 ? -1 : Fw < 0 ? Uw - 1 : 1
+         return TO >= 0 && TO <= MO ? TO : this.loopMs <= 0 || MO < 2 ? -1 : TO < 0 ? MO - 1 : 1
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1560` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1639) · [Before (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1560)

```diff
-         const Fw = 0 === ww ? Uw : ww;
+         const TO = 0 === OO ? MO : OO;
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1570` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1649) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1570)

```diff
-         this.Tt = ww, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Pw => ww.getEntityPosition(Pw), this.readAimP … [truncated]
+         this.qL = OO, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = DO => OO.getEntityPosition(DO), this.readAimP … [truncated]
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1573` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1652) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1573)

```diff
-         return "string" !== typeof ww ? ZP(ww, 3) ? ww : null : this.resolve(ww, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof OO ? PD(OO, 3) ? OO : null : this.resolve(OO, this.readAimPoint, this.lastAimPoints)
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1576-L1577` → after: `L1655-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1655-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1655-L1656) · [Before (L1576-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1576-L1577)

```diff
-         const Pw = "string" === typeof ww ? this.Tt.getEntityAimPoint(ww) : ww;
-         return Pw && ZP(Pw, 3) ? Pw : null
+         const DO = "string" === typeof OO ? this.qL.getEntityAimPoint(OO) : OO;
+         return DO && PD(DO, 3) ? DO : null
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1583-L1584` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1662-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1662-L1663) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1583-L1584)

```diff
-         const Pw = jU(this.lastHeadings, ww, this.Tt.getEntityHeading(ww));
-         return void 0 !== Pw ? Pw : ww === this.Tt.localPlayerId ? 0 : this.heading(this.Tt.localPlayerId)
+         const DO = HM(this.lastHeadings, OO, this.qL.getEntityHeading(OO));
+         return void 0 !== DO ? DO : OO === this.qL.localPlayerId ? 0 : this.heading(this.qL.localPlayerId)
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1588` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1667) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1588)

```diff
-         return null !== (Pw = jU(this.lastPitches, ww, this.Tt.getEntityPitch(ww))) && void 0 !== Pw ? Pw : 0
+         return null !== (DO = HM(this.lastPitches, OO, this.qL.getEntityPitch(OO))) && void 0 !== DO ? DO : 0
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1592` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1671) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1592)

```diff
-         return null !== (Pw = jU(this.lastLookHeadings, ww, this.Tt.getEntityLookHeading(ww))) && void 0 !== Pw ? Pw : this.heading(ww)
+         return null !== (DO = HM(this.lastLookHeadings, OO, this.qL.getEntityLookHeading(OO))) && void 0 !== DO ? DO : this.heading(OO)
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1597` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1676) · [Before (L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1597)

```diff
-         return Fw && ZP(Fw, 3) ? (Dw || (Dw = [0, 0, 0], Uw.set(ww, Dw)), Dw[0] = Fw[0], Dw[1] = Fw[1], Dw[2] = Fw[2], Dw) : Dw || (ww === this.Tt.localPlayerId ? null : this.resolve(this.Tt.localPlayerId, Pw, Uw))
+         return TO && PD(TO, 3) ? (SO || (SO = [0, 0, 0], MO.set(OO, SO)), SO[0] = TO[0], SO[1] = TO[1], SO[2] = TO[2], SO) : SO || (OO === this.qL.localPlayerId ? null : this.resolve(this.qL.localPlayerId, DO, MO))
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1613` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1692) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1613)

```diff
-           pw = jw < 0 || uw <= jw ? uw : uw + (jw - uw) * Math.exp(-Fw / 150);
+           uO = IO < 0 || HO <= IO ? HO : HO + (IO - HO) * Math.exp(-TO / 150);
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1648` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1727) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1648)

```diff
-       if (Pw) return void(0, iw.m)(Pw, Dw);
+       if (DO) return void(0, NO.o)(DO, SO);
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1650` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1729) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1650)

```diff
-       uw && (0, iw.q)(ww, uw, Dw)
+       HO && (0, NO.r)(OO, HO, SO)
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1654` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1733) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1654)

```diff
-         this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.base = tU(Fw)
+         this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.base = QM(TO)
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1659` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1738) · [Before (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1659)

```diff
-         hP(Dw.position, Uw.position), QU(Dw.position, Dw.lookDirection, null !== (Fw = Dw.lookAt) && void 0 !== Fw ? Fw : this.Tt.localPlayerId, this.targets, this.base), Pw.apply(this.base, Uw), Uw.fov = yP(Dw, this.Tt)
+         zD(SO.position, MO.position), gM(SO.position, SO.lookDirection, null !== (TO = SO.lookAt) && void 0 !== TO ? TO : this.qL.localPlayerId, this.targets, this.base), DO.apply(this.base, MO), MO.fov = rD(SO, this.qL)
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1670` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1749) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1670)

```diff
-         this.settings = ww, this.Tt = Pw, this.targets = Uw, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.jZ = [0, 0, 0], this.started = !1, this.pull = new KU, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = OO, this.qL = DO, this.targets = MO, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Tx = [0, 0, 0], this.started = !1, this.pull = new aM, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1678` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1757) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1678)

```diff
-           pw = null !== (Dw = jw.target) && void 0 !== Dw ? Dw : this.Tt.localPlayerId,
+           uO = null !== (SO = IO.target) && void 0 !== SO ? SO : this.qL.localPlayerId,
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1685-L1687` → after: `L1764-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1764-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1764-L1766) · [Before (L1685-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1685-L1687)

```diff
-         ow && (tw = this.foundFeet && IP(this.lastFeet, ow) > 32 + .1 * ww, hP(ow, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (ew = Lw ? this.targets.aimPoint(pw) : null) && void 0 !== ew ? ew : ow, pw), Kw || this.drag.orbit(this.goal, null !== (Qw = this.targe … [truncated]
-         const hw = null !== (uw = jw.smoothMs) && void 0 !== uw ? uw : 0;
-         !this.started || hw < 1 || tw ? (hP(this.goal, this.smoothed), this.jZ.fill(0), this.started = !0) : RP(this.smoothed, this.jZ, this.goal, hw, ww), tw && this.pull.reset(), hP(this.smoothed, Uw.position);
+         kO && (LO = this.foundFeet && vD(this.lastFeet, kO) > 32 + .1 * OO, zD(kO, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (gO = aO ? this.targets.aimPoint(uO) : null) && void 0 !== gO ? gO : kO, uO), QO || this.drag.orbit(this.goal, null !== (zO = this.targe … [truncated]
+         const EO = null !== (HO = IO.smoothMs) && void 0 !== HO ? HO : 0;
+         !this.started || EO < 1 || LO ? (zD(this.goal, this.smoothed), this.Tx.fill(0), this.started = !0) : cD(this.smoothed, this.Tx, this.goal, EO, OO), LO && this.pull.reset(), zD(this.smoothed, MO.position);
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1699` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1778) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1699)

```diff
-             Dw = (0, iw.r)(this.eyeHeading + (0, iw.s)(this.eyeHeading, Pw) * Fw),
+             SO = (0, NO.t)(this.eyeHeading + (0, NO.x)(this.eyeHeading, DO) * TO),
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1701-L1702` → after: `L1780-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1780-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1780-L1781) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1701-L1702)

```diff
-             jw = pw !== this.Tt.localPlayerId && Number.isFinite(Dw) && Number.isFinite(uw) && !tw;
-           this.eyeHeading = jw ? Dw : (0, iw.r)(Pw), this.eyePitch = jw ? uw : Uw, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             IO = uO !== this.qL.localPlayerId && Number.isFinite(SO) && Number.isFinite(HO) && !LO;
+           this.eyeHeading = IO ? SO : (0, NO.t)(DO), this.eyePitch = IO ? HO : MO, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1705` → after: `L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1784) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1705)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, QU(Zw, jw.lookDirection, null !== (gw = jw.lookAt) && void 0 !== gw ? gw : pw, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, gM(xO, IO.lookDirection, null !== (XO = IO.lookAt) && void 0 !== XO ? XO : uO, this.targets, this.base)
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1707` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1786) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1707)

```diff
-         Pw.apply(Kw && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Uw), Uw.fov = yP(jw, this.Tt)
+         DO.apply(QO && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, MO), MO.fov = rD(IO, this.qL)
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1710` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1789) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1710)

```diff
-         ww instanceof EU && Cw(ww.settings.target, this.settings.target) && ((0, iw.l)(ww.base, this.base), hP(ww.goal, this.goal), hP(ww.lastFeet, this.lastFeet), this.foundFeet = ww.foundFeet, hP(ww.smoothed, this.smoothed), hP(ww.jZ, this.jZ), this.started = ww.started, this.e … [truncated]
+         OO instanceof EM && rO(OO.settings.target, this.settings.target) && ((0, NO.l)(OO.base, this.base), zD(OO.goal, this.goal), zD(OO.lastFeet, this.lastFeet), this.foundFeet = OO.foundFeet, zD(OO.smoothed, this.smoothed), zD(OO.Tx, this.Tx), this.started = OO.started, this.e … [truncated]
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1713` → after: `L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1792) · [Before (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1713)

```diff
-         eU(this.base, ww), this.jZ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         LM(this.base, OO), this.Tx.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1725` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1725)

```diff
-         }(this.Tt, Fw, jw, uw), uw, jw, Pw);
+         }(this.qL, TO, IO, HO), HO, IO, DO);
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1746` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1746)

```diff
-         this.settings = ww, this.Tt = Pw, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ww.keyframes.length > 0 ? new uU(ww.keyframes, null === (Dw = ww.smooth) || void 0 === Dw || Dw, null !== (uw = ww.loop) && void 0  … [truncated]
+         this.settings = OO, this.qL = DO, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = OO.keyframes.length > 0 ? new SM(OO.keyframes, null === (SO = OO.smooth) || void 0 === SO || SO, null !== (HO = OO.loop) && void 0  … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1755` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1834) · [Before (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1755)

```diff
-         const Fw = yP(this.settings, this.Tt);
+         const TO = rD(this.settings, this.qL);
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1774` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1853) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1774)

```diff
-         this.settings = ww, this.Tt = Pw, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = OO, this.qL = DO, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1787` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1866) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1787)

```diff
-         }), this.look = new cP(ww.playerLook), this.targets = null !== (Fw = null === Uw || void 0 === Uw ? void 0 : Uw.targets) && void 0 !== Fw ? Fw : new pU(Pw);
+         }), this.look = new BD(OO.playerLook), this.targets = null !== (TO = null === MO || void 0 === MO ? void 0 : MO.targets) && void 0 !== TO ? TO : new IM(DO);
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1808` → after: `L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1887) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1808)

```diff
-         return this.look.update(ww, Pw), this.mode.update(ww, this.look, this.pose, Pw), gP(this.pose) ? EP(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(OO, DO), this.mode.update(OO, this.look, this.pose, DO), xD(this.pose) ? ED(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1817` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1896) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1817)

```diff
-         this.Tt = ww, this.settings = {
+         this.qL = OO, this.settings = {
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1853` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1932) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1853)

```diff
-             playerFacing: (Dw = ww.playerFacing, nP.includes(Dw) ? Dw : void 0),
+             playerFacing: (SO = OO.playerFacing, pD.includes(SO) ? SO : void 0),
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1864` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1943) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1864)

```diff
-                 ...ww, ...Fw, target: "string" === typeof ww.target ? ww.target : void 0, anchor: (jw = ww.anchor, sP.includes(jw) ? jw : void 0), lookAt: dP(ww.lookAt), offset: (uw = ww.offset, Array.isArray(uw) ? [aP(uw[0], -Tw, Tw, 0), aP(uw[1], -Tw, Tw, 0), aP(uw[2], -Tw, Tw, … [truncated]
+                 ...OO, ...TO, target: "string" === typeof OO.target ? OO.target : void 0, anchor: (IO = OO.anchor, wD.includes(IO) ? IO : void 0), lookAt: UD(OO.lookAt), offset: (HO = OO.offset, Array.isArray(HO) ? [CD(HO[0], -mO, mO, 0), CD(HO[1], -mO, mO, 0), CD(HO[2], -mO, mO, … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1882` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1961) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1882)

```diff
-           shot: "default" === Pw.mode ? null : new WU(Pw, this.Tt, null)
+           shot: "default" === DO.mode ? null : new XM(DO, this.qL, null)
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1893` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1972) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893)

```diff
-           jw = EP(this.hasOutput ? this.output : this.Tt.getDefaultPose(), {
+           IO = ED(this.hasOutput ? this.output : this.qL.getDefaultPose(), {
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1899-L1900` → after: `L1978-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1978-L1979) · [Before (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1899-L1900)

```diff
-         if (this.shot = "default" === ww.mode ? null : new WU(ww, this.Tt, Pw ? null : this.shot), Dw) return;
-         const pw = Pw || !this.shot && !this.hasOutput ? 0 : null !== (Uw = ww.blendInMs) && void 0 !== Uw ? Uw : 0;
+         if (this.shot = "default" === OO.mode ? null : new XM(OO, this.qL, DO ? null : this.shot), SO) return;
+         const uO = DO || !this.shot && !this.hasOutput ? 0 : null !== (MO = OO.blendInMs) && void 0 !== MO ? MO : 0;
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1981) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1902)

```diff
-         const ow = (0, KP.m)(null !== (Fw = ww.blendEasing) && void 0 !== Fw ? Fw : "easeInOut");
+         const kO = (0, aD.r)(null !== (TO = OO.blendEasing) && void 0 !== TO ? TO : "easeInOut");
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1925` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2004) · [Before (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1925)

```diff
-         const Uw = Number.isFinite(ww) && ww > 0 ? ww : 0;
+         const MO = Number.isFinite(OO) && OO > 0 ? OO : 0;
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1939` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2018) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1939)

```diff
-         const Dw = this.shot ? this.shot.update(Uw, Pw) : this.Tt.getDefaultPose();
+         const SO = this.shot ? this.shot.update(MO, DO) : this.qL.getDefaultPose();
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1945` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2024) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1945)

```diff
-         if (uw.headingDelta = Number.isFinite(uw.headingDelta) ? (0, iw.t)(uw.headingDelta, Dw.heading - uw.from.heading) : (0, iw.s)(uw.from.heading, Dw.heading), function(ww, Pw, Uw, Fw, Dw) {
+         if (HO.headingDelta = Number.isFinite(HO.headingDelta) ? (0, NO.y)(HO.headingDelta, SO.heading - HO.from.heading) : (0, NO.x)(HO.from.heading, SO.heading), function(OO, DO, MO, TO, SO) {
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947-L1948` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2026-L2027) · [Before (L1947-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1947-L1948)

```diff
-             Dw.heading = (0, iw.r)(ww.heading + Uw * Fw), Dw.pitch = ww.pitch + (Pw.pitch - ww.pitch) * Fw, Dw.fov = ww.fov + (Pw.fov - ww.fov) * Fw
-           }(uw.from, Dw, uw.headingDelta, (0, KP.k)(jw, uw.easing), this.mixed), jw >= 1) {
+             SO.heading = (0, NO.t)(OO.heading + MO * TO), SO.pitch = OO.pitch + (DO.pitch - OO.pitch) * TO, SO.fov = OO.fov + (DO.fov - OO.fov) * TO
+           }(HO.from, SO, HO.headingDelta, (0, aD.q)(IO, HO.easing), this.mixed), IO >= 1) {
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1961-L1962` → after: `L2040-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2040-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2040-L2041) · [Before (L1961-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1961-L1962)

```diff
-         gP(ww) ? EP(ww, Pw) : this.hasOutput || EP(this.Tt.getDefaultPose(), Pw), Pw.pitch = (0, iw.j)(Pw.pitch);
-         const Uw = this.Tt.getDefaultFov(),
+         xD(OO) ? ED(OO, DO) : this.hasOutput || ED(this.qL.getDefaultPose(), DO), DO.pitch = (0, NO.i)(DO.pitch);
+         const MO = this.qL.getDefaultFov(),
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1969-L1970` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2048-L2049) · [Before (L1969-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1969-L1970)

```diff
-     var aU = Uw(43701),
-       AU = Uw(4308);
+     var CM = MO(43816),
+       ZM = MO(4209);
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1975` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2054) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975)

```diff
-       return (0 | Pw) === Pw ? Pw : null
+       return (0 | DO) === DO ? DO : null
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1984` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2063) · [Before (L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1984)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.QU = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.OT = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1987-L1989` → after: `L2066-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2066-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2066-L2068) · [Before (L1987-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1987-L1989)

```diff
-         this.defaultPoseRead = !1, this.QU = null;
-         const ww = this.api.queries.directorView() >= Ew.yb.BYTES ? this.api.scratchData(Ew.yb.BYTES, "the director's view") : null;
-         null !== ww && (this.defaultFov = (0, Sw.v)(Ew.yb.fov(ww, 0)), this.baseFov = (0, Sw.v)(Ew.yb.baseFov(ww, 0)), this.aspect = Ew.yb.aspect(ww, 0), this.bodyHeading = Ew.yb.bodyHeading(ww, 0))
+         this.defaultPoseRead = !1, this.OT = null;
+         const OO = this.api.queries.directorView() >= PO.rb.BYTES ? this.api.scratchData(PO.rb.BYTES, "the director's view") : null;
+         null !== OO && (this.defaultFov = (0, fO.B)(PO.rb.fov(OO, 0)), this.baseFov = (0, fO.B)(PO.rb.baseFov(OO, 0)), this.aspect = PO.rb.aspect(OO, 0), this.bodyHeading = PO.rb.bodyHeading(OO, 0))
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1998` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2077) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1998)

```diff
-         const ww = Ew.y.localId(this.api.apiView, 0);
+         const OO = PO.q.localId(this.api.apiView, 0);
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2010-L2011` → after: `L2089-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2089-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2089-L2090) · [Before (L2010-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2010-L2011)

```diff
-         const Uw = Ew.y.localId(this.api.apiView, 0);
-         return Pw === Uw && Uw !== Ew.Ic ? this.viewHeading : this.readEntity(ww) ? this.entityHeading : null
+         const MO = PO.q.localId(this.api.apiView, 0);
+         return DO === MO && MO !== PO.Tc ? this.viewHeading : this.readEntity(OO) ? this.entityHeading : null
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2021` → after: `L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2100) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2021)

```diff
-         return Fw < Uw - 1e-6 ? Fw : null
+         return TO < MO - 1e-6 ? TO : null
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2028` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2107) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2028)

```diff
-         const Pw = this.api.queries.directorDefaultPose() >= Ew.qb.BYTES ? this.api.scratchData(Ew.qb.BYTES, "the director's default pose") : null;
+         const DO = this.api.queries.directorDefaultPose() >= PO.ib.BYTES ? this.api.scratchData(PO.ib.BYTES, "the director's default pose") : null;
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2030-L2031` → after: `L2109-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2109-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2109-L2110) · [Before (L2030-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2030-L2031)

```diff
-         for (let Uw = 0; Uw < 3; Uw++) ww.position[Uw] = Ew.qb.eye(Pw, 0, Uw);
-         return ww.heading = Ew.qb.heading(Pw, 0), ww.pitch = Ew.qb.pitch(Pw, 0), ww
+         for (let MO = 0; MO < 3; MO++) OO.position[MO] = PO.ib.eye(DO, 0, MO);
+         return OO.heading = PO.ib.heading(DO, 0), OO.pitch = PO.ib.pitch(DO, 0), OO
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2045-L2047` → after: `L2124-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2124-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2124-L2126) · [Before (L2045-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2045-L2047)

```diff
-         if (Pw === this.QU) return this.entityLive;
-         this.QU = Pw;
-         const Uw = this.api.queries.directorEntity(Pw) >= Ew.sb.BYTES ? this.api.scratchData(Ew.sb.BYTES, "the director's entity") : null;
+         if (DO === this.OT) return this.entityLive;
+         this.OT = DO;
+         const MO = this.api.queries.directorEntity(DO) >= PO.kb.BYTES ? this.api.scratchData(PO.kb.BYTES, "the director's entity") : null;
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2049-L2051` → after: `L2128-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2128-L2130) · [Before (L2049-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2049-L2051)

```diff
-         for (let uw = 0; uw < 3; uw++) this.entityFeet[uw] = Ew.sb.feet(Uw, 0, uw), this.entityAim[uw] = this.entityFeet[uw];
-         this.entityAim[1] += Ew.sb.eyeHeight(Uw, 0), this.entityHeading = Ew.sb.heading(Uw, 0);
-         const Fw = Ew.sb.pitch(Uw, 0);
+         for (let HO = 0; HO < 3; HO++) this.entityFeet[HO] = PO.kb.feet(MO, 0, HO), this.entityAim[HO] = this.entityFeet[HO];
+         this.entityAim[1] += PO.kb.eyeHeight(MO, 0), this.entityHeading = PO.kb.heading(MO, 0);
+         const TO = PO.kb.pitch(MO, 0);
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2053` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2132) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2053)

```diff
-         const Dw = Ew.sb.lookHeading(Uw, 0);
+         const SO = PO.kb.lookHeading(MO, 0);
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2070-L2072` → after: `L2149-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2149-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2149-L2151) · [Before (L2070-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070-L2072)

```diff
-         this.options = ww, this.Tt = void 0, this.director = void 0, this.latest = HU, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           rG: 0,
-           IG: 0
+         this.options = OO, this.qL = void 0, this.director = void 0, this.latest = sM, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           mY: 0,
+           FY: 0
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2081` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2160) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2081)

```diff
-         }, this.lastAnswer = Ew.nb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.nQ = new Int32Array(3 * Ew.vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ew.vd), this.Tt = new dU(ww.api), this.director = new sU(this.T … [truncated]
+         }, this.lastAnswer = PO.gb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.Qz = new Int32Array(3 * PO.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * PO.Rd), this.qL = new UM(OO.api), this.director = new wM(this.q … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2086` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2165) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2086)

```diff
-           Pw = (0, aU.b)(ww)
+           DO = (0, CM.d)(OO)
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2093` → after: `L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2172) · [Before (L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2093)

```diff
-         const ow = this.answeredPose && 0 === (Fw & Ew.ub.Held);
+         const kO = this.answeredPose && 0 === (TO & PO.nb.Held);
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2099` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2178) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2099)

```diff
-           Lw = !this.threw && this.answeredPose && !ow ? this.sendLastPose() : Ew.nb.None, this.threw = !0
+           aO = !this.threw && this.answeredPose && !kO ? this.sendLastPose() : PO.gb.None, this.threw = !0
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2101` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2180) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2101)

```diff
-         return this.answeredPose = Lw !== Ew.nb.None, this.holding = this.answeredPose && !ow, null === (jw = (pw = this.options).showFacing) || void 0 === jw || jw.call(pw, this.holding ? this.facing : null), Lw
+         return this.answeredPose = aO !== PO.gb.None, this.holding = this.answeredPose && !kO, null === (IO = (uO = this.options).showFacing) || void 0 === IO || IO.call(uO, this.holding ? this.facing : null), aO
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2109` → after: `L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2188) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2109)

```diff
-           Tt: jw
+           qL: IO
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2112` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2112)

```diff
-         if (0 !== (Fw & Ew.ub.Held) || jw.setViewHeading((0, iw.r)(jw.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (TO & PO.nb.Held) || IO.setViewHeading((0, NO.t)(IO.bodyHeading)), void 0 !== this.pending) {
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2116` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2195) · [Before (L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2116)

```diff
-         this.readLook((0, AU.c)(Pw), (0, AU.c)(Uw), Fw, (0, AU.c)(Dw), (0, AU.c)(uw));
+         this.readLook((0, ZM.e)(DO), (0, ZM.e)(MO), TO, (0, ZM.e)(SO), (0, ZM.e)(HO));
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2118` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2197) · [Before (L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2118)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !pw) return Ew.nb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !uO) return PO.gb.None;
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2120` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2199) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2120)

```diff
-         return hP(pw.position, ow.position), ow.heading = (0, iw.r)(pw.heading), ow.pitch = (0, iw.j)(pw.pitch), ow.fovRadians = (0, Sw.j)(pw.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return zD(uO.position, kO.position), kO.heading = (0, NO.t)(uO.heading), kO.pitch = (0, NO.i)(uO.pitch), kO.fovRadians = (0, fO.j)(uO.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2123` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2202) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2123)

```diff
-         if ("default" === this.director.getSettings().mode) return Ew.nb.Pose;
+         if ("default" === this.director.getSettings().mode) return PO.gb.Pose;
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2126` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2205) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2126)

```diff
-             return Ew.nb.FaceCamera;
+             return PO.gb.FaceCamera;
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2128` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2207) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2128)

```diff
-             return Ew.nb.FaceCursor;
+             return PO.gb.FaceCursor;
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2130` → after: `L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2209) · [Before (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2130)

```diff
-             return Ew.nb.FaceMovement
+             return PO.gb.FaceMovement
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2140` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2219) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2140)

```diff
-         return 0 === this.options.api.queries.directorPose(ww[0], ww[1], ww[2], Pw, Uw, Fw) ? Ew.nb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(OO[0], OO[1], OO[2], DO, MO, TO) ? PO.gb.None : this.lastAnswer
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2154` → after: `L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2233) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2154)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new sU(this.Tt), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ww = … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new wM(this.qL), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (OO = … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2162` → after: `L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2241) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2162)

```diff
-           const Uw = "default" === ww.mode ? "movement" : null !== (Pw = ww.playerFacing) && void 0 !== Pw ? Pw : "movement";
+           const MO = "default" === OO.mode ? "movement" : null !== (DO = OO.playerFacing) && void 0 !== DO ? DO : "movement";
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2176-L2177` → after: `L2255-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2255-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2255-L2256) · [Before (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2176-L2177)

```diff
-         const jw = 0 !== (Uw & Ew.ub.LookPointed);
-         if (null === this.mouseTurns && !jw) return uw.rG = 0, uw.IG = 0, void(uw.pointedAt = void 0);
+         const IO = 0 !== (MO & PO.nb.LookPointed);
+         if (null === this.mouseTurns && !IO) return HO.mY = 0, HO.FY = 0, void(HO.pointedAt = void 0);
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2260) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2181)

```diff
-           Tt: ow
+           qL: kO
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2184` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2263) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2184)

```diff
-           return uw.rG = 0, uw.IG = 0, uw.pointedAt = void 0, void 0 !== Fw ? Dw ? (uw.pointedAt = Fw, ww) : (0, iw.r)(Fw.heading) : Dw ? (uw.rG = Pw, uw.IG = Uw, ww) : (0, iw.r)(ww + Pw)
+           return HO.mY = 0, HO.FY = 0, HO.pointedAt = void 0, void 0 !== TO ? SO ? (HO.pointedAt = TO, OO) : (0, NO.t)(TO.heading) : SO ? (HO.mY = DO, HO.FY = MO, OO) : (0, NO.t)(OO + DO)
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2189` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2268) · [Before (L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2189)

```diff
-           Uw = Math.min(ww.length, Ew.vd);
+           MO = Math.min(OO.length, PO.Rd);
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2191` → after: `L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2270) · [Before (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191)

```diff
-           for (let Uw = 0; Uw < 3; Uw++) Pw[3 * Fw + Uw] = Math.floor(ww[Fw][Uw] / Ew.J);
+           for (let MO = 0; MO < 3; MO++) DO[3 * TO + MO] = Math.floor(OO[TO][MO] / PO.A);
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2196` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2275) · [Before (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2196)

```diff
-           nQ: Pw,
+           Qz: DO,
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2205` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2284) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2205)

```diff
-         null !== ww && (0, Ew.tf)(ww, 0, this.nQ, this.centresLen) && (this.centresUnsent = !1)
+         null !== OO && (0, PO.Nf)(OO, 0, this.Qz, this.centresLen) && (this.centresUnsent = !1)
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2209` → after: `L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2288) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2209)

```diff
-         return null !== (ww = null === (Pw = (Uw = this.options).screen) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : qU
+         return null !== (OO = null === (DO = (MO = this.options).screen) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : AM
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2213` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2292) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2213)

```diff
-         return (null !== (ww = this.options.isPageHidden) && void 0 !== ww ? ww : MU)()
+         return (null !== (OO = this.options.isPageHidden) && void 0 !== OO ? OO : RM)()
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2217` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296) · [Before (L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2217)

```diff
-         return null !== (ww = null === (Pw = (Uw = this.options).now) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : performance.now()
+         return null !== (OO = null === (DO = (MO = this.options).now) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : performance.now()
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2220-L2224` → after: `L2299-L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2299-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2299-L2303) · [Before (L2220-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2220-L2224)

```diff
-     var fU = Uw(958);
-     var BU = Uw(41429);
-     const zU = Ew.J * Ew.J * Ew.J,
-       YU = Math.log2(Ew.J),
-       SU = Ew.J - 1,
+     var eM = MO(861);
+     var yM = MO(41504);
+     const iM = PO.A * PO.A * PO.A,
+       YM = Math.log2(PO.A),
+       WM = PO.A - 1,
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2226` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2226)

```diff
-       kU = Ew.T.BYTES / 4,
+       NM = PO.L.BYTES / 4,
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2230` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2309) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2230)

```diff
-       return ww * Ew.J * Ew.J + Pw * Ew.J + Uw
+       return OO * PO.A * PO.A + DO * PO.A + MO
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2250` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250)

```diff
-         this.table = ww, this.slot = Pw, this.generation = Uw, this.epoch = Fw, this.Be = new vU(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = xU, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = OO, this.slot = DO, this.generation = MO, this.epoch = TO, this.wg = new qM(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = lM, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2252` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2331) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2252)

```diff
-       get vPw() {
+       get ADO() {
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2257` → after: `L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2336) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2257)

```diff
-           Pw = this.layers ??= new Uint16Array(Ew.J);
+           DO = this.layers ??= new Uint16Array(PO.A);
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2314-L2315` → after: `L2393-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2393-L2394) · [Before (L2314-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2314-L2315)

```diff
-       const Uw = ww[Pw * Ew.J];
-       for (let Fw = 0; Fw < Ew.J; Fw++) {
+       const MO = OO[DO * PO.A];
+       for (let TO = 0; TO < PO.A; TO++) {
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2317` → after: `L2396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2396) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2317)

```diff
-         for (let Pw = 0; Pw < Ew.J; Pw++)
+         for (let DO = 0; DO < PO.A; DO++)
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2332-L2334` → after: `L2411-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2411-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2411-L2413) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2332-L2334)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, uw === Ew.W.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (uw !== Ew.W.Stored && uw !== Ew.W.Unloaded) throw new hw.e(`ChunkSlot flags ${uw}`);
-         const jw = (0, BU.e)(ww, Pw, Uw);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, HO === PO.P.ResetAll) return this.chunks.clear(), void this.epoch++;
+         if (HO !== PO.P.Stored && HO !== PO.P.Unloaded) throw new EO.d(`ChunkSlot flags ${HO}`);
+         const IO = (0, yM.c)(OO, DO, MO);
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2336` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2415) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2336)

```diff
-         if (uw === Ew.W.Unloaded) return void this.chunks.delete(jw);
+         if (HO === PO.P.Unloaded) return void this.chunks.delete(IO);
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2346-L2347` → after: `L2425-L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2425-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2425-L2426) · [Before (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2346-L2347)

```diff
-           Pw = Ew.y.chunkSlotsPtr(ww, 0),
-           Uw = Ew.y.chunkSlotsLen(ww, 0);
+           DO = PO.q.chunkSlotsPtr(OO, 0),
+           MO = PO.q.chunkSlotsLen(OO, 0);
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2352-L2353` → after: `L2431-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2431-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2431-L2432) · [Before (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2352-L2353)

```diff
-           Pw = Ew.y.walkThroughPtr(ww, 0),
-           Uw = Ew.y.walkThroughLen(ww, 0);
+           DO = PO.q.walkThroughPtr(OO, 0),
+           MO = PO.q.walkThroughLen(OO, 0);
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2366` → after: `L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2445) · [Before (L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2366)

```diff
-         ww !== this.slotsBuffer && (this.slotsBuffer = ww, this.slots = null !== (Pw = (0, hw.p)(Uint32Array, ww, this.slotsPtr, this.slotsLen * kU, "the chunk directory")) && void 0 !== Pw ? Pw : OU);
+         OO !== this.slotsBuffer && (this.slotsBuffer = OO, this.slots = null !== (DO = (0, EO.r)(Uint32Array, OO, this.slotsPtr, this.slotsLen * NM, "the chunk directory")) && void 0 !== DO ? DO : JM);
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2372` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2451) · [Before (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2372)

```diff
-           return null !== (Uw = (0, hw.p)(Uint16Array, ww, Pw, zU, "a chunk's voxels")) && void 0 !== Uw ? Uw : xU
+           return null !== (MO = (0, EO.r)(Uint16Array, OO, DO, iM, "a chunk's voxels")) && void 0 !== MO ? MO : lM
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2374` → after: `L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2453) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374)

```diff
-           if (!(Fw instanceof hw.e)) throw Fw;
+           if (!(TO instanceof EO.d)) throw TO;
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2380` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2459) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2380)

```diff
-         return null !== (Fw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) && void 0 !== Fw ? Fw : null
+         return null !== (TO = this.chunks.get((0, yM.c)(OO, DO, MO))) && void 0 !== TO ? TO : null
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2393` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2472) · [Before (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2393)

```diff
-         return null !== (Fw = pw.written(ow)) && void 0 !== Fw ? Fw : pw.voxelData()[ow]
+         return null !== (TO = uO.written(kO)) && void 0 !== TO ? TO : uO.voxelData()[kO]
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2402` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2402)

```diff
-         return null !== (Fw = null === (Dw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) || void 0 === Dw ? void 0 : Dw.vPw) && void 0 !== Fw ? Fw : null
+         return null !== (TO = null === (SO = this.chunks.get((0, yM.c)(OO, DO, MO))) || void 0 === SO ? void 0 : SO.ADO) && void 0 !== TO ? TO : null
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2405` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2484) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2405)

```diff
-         const ow = Ew.J;
+         const kO = PO.A;
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2414` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2493) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2414)

```diff
-               const Ew = this.chunks.get((0, BU.e)(Dw, Kw, Fw));
+               const PO = this.chunks.get((0, yM.c)(SO, QO, TO));
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2419` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2498) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2419)

```diff
-                 nw = Ew.zE,
+                 wO = PO.iP,
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2441` → after: `L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2520) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441)

```diff
-           const tw = fU.h.ft,
+           const LO = eM.g.UL,
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2458-L2459` → after: `L2537-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537-L2538) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2458-L2459)

```diff
-                   dw = sw.zE,
-                   Hw = sw.Be,
+                   sO = CO.iP,
+                   AO = CO.wg,
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2480` → after: `L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2559) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2480)

```diff
-           return null !== (Fw = this.chunks.get((0, BU.e)(ww, Pw, Uw))) && void 0 !== Fw ? Fw : null
+           return null !== (TO = this.chunks.get((0, yM.c)(OO, DO, MO))) && void 0 !== TO ? TO : null
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2499` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2578) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2499)

```diff
-         ww !== this.walkBuffer && (this.walkBuffer = ww, this.walk = null !== (Pw = (0, hw.p)(Uint32Array, ww, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Pw ? Pw : OU);
+         OO !== this.walkBuffer && (this.walkBuffer = OO, this.walk = null !== (DO = (0, EO.r)(Uint32Array, OO, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== DO ? DO : JM);
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2504` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2583) · [Before (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2504)

```diff
-         const Fw = (0, BU.e)(ww >> YU, Pw >> YU, Uw >> YU);
+         const TO = (0, yM.c)(OO >> YM, DO >> YM, MO >> YM);
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2508-L2516` → after: `L2587-L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2587-L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2587-L2595) · [Before (L2508-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2508-L2516)

```diff
-     var JU = Uw(46418),
-       VU = Uw(45234),
-       rU = Uw(45350),
-       IU = Uw(38132),
-       XU = Uw(18),
-       NU = Uw(46422),
-       bU = Uw(42031),
-       wF = Uw(38538),
-       PF = Uw(46428);
+     var FM = MO(46434),
+       tM = MO(45267),
+       oM = MO(45423),
+       vM = MO(38582),
+       VM = MO(13),
+       bM = MO(46437),
+       GM = MO(42088),
+       nM = MO(38897),
+       OT = MO(46444);
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2526` → after: `L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2605) · [Before (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2526)

```diff
-       FF = PF.c / PF.j * 1e3 + 200;
+       MT = OT.g / OT.m * 1e3 + 200;
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2532-L2533` → after: `L2611-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2611-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2611-L2612) · [Before (L2532-L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2532-L2533)

```diff
-         const Uw = (0, PF.m)(ww, Pw);
-         null !== Uw && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(ww)}: 100 are already waiting to be sent`) : (this.held.push({
+         const MO = (0, OT.p)(OO, DO);
+         null !== MO && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(OO)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2542` → after: `L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2621) · [Before (L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2542)

```diff
-         return this.sentAt.length < PF.c || this.clock.now() - this.sentAt[0] >= FF
+         return this.sentAt.length < OT.g || this.clock.now() - this.sentAt[0] >= MT
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2545` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2624) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2545)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > PF.c && this.sentAt.shift(), this.send(ww)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > OT.g && this.sentAt.shift(), this.send(OO)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2548` → after: `L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2627) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2548)

```diff
-         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= PF.g) return;
+         if (0 === this.held.length || this.clock.now() - this.held[0].heldAt <= OT.j) return;
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2553` → after: `L2632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2632) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2553)

```diff
-           return Pw.hj
+           return DO.gQ
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2555` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2634) · [Before (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2555)

```diff
-         this.held.length = 0, console.warn(`Dropping ${ww.length} game messages, the oldest held over ${PF.g} ms: ${JSON.stringify(ww)}`)
+         this.held.length = 0, console.warn(`Dropping ${OO.length} game messages, the oldest held over ${OT.j} ms: ${JSON.stringify(OO)}`)
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2569` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2648) · [Before (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569)

```diff
-     var uF = Uw(4378),
+     var ST = MO(4294),
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2579` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2658) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2579)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${ww}":`, Pw), [...pF]
+         return console.warn(`Invalid groundArrowPath colour "${OO}":`, DO), [...IT]
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2582-L2583` → after: `L2661-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2661-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2661-L2662) · [Before (L2582-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2582-L2583)

```diff
-     var LF = Uw(38123),
-       KF = Uw(38113);
+     var kT = MO(38579),
+       aT = MO(38565);
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3114-L3117` → after: `L3193-L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3193-L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3193-L3196) · [Before (L3114-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3114-L3117)

```diff
-     var WF = Uw(12773),
-       nF = Uw(38091),
-       sF = Uw(1691),
-       aF = Uw(38115);
+     var XT = MO(13258),
+       pT = MO(38543),
+       wT = MO(1687),
+       CT = MO(38572);
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3126-L3127` → after: `L3205-L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3205-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3205-L3206) · [Before (L3126-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3126-L3127)

```diff
-     var BF = Uw(38086),
-       zF = Uw(978);
+     var yT = MO(38538),
+       iT = MO(888);
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3173` → after: `L3252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3252) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3173)

```diff
-     var SF = Uw(43858);
+     var WT = MO(43978);
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3195` → after: `L3274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3274) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3195)

```diff
-       return 1 === Uw ? Pw : Pw + Math.floor(Fw() * Uw)
+       return 1 === MO ? DO : DO + Math.floor(TO() * MO)
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3228` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3307) · [Before (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3228)

```diff
-       yF = fU.h.FQ * fU.h.playerEyeToHeightRatio,
+       rT = eM.g.mg * eM.g.playerEyeToHeightRatio,
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3257` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3336) · [Before (L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3257)

```diff
-         this.createHowl = ww, this.listener = Pw, this.now = Uw, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = OO, this.listener = DO, this.now = MO, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3267-L3268` → after: `L3346-L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3346-L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3346-L3347) · [Before (L3267-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3267-L3268)

```diff
-             const Lw = 0 !== (Dw & Ew.Kd.Loop);
-             (0, sF.l)("audio") && QF[Fw].startsWith("water") && (0, sF.i)("audio", `water: play ${QF[Fw]} volume ${jw.toFixed(2)}${Lw?" loop":""}${Dw&Ew.Kd.TwoD?"":" spatial (not the local player's)"}`), Dw & Ew.Kd.TwoD ? this.start(Fw, !1, jw, uw, pw, Lw, xF(Fw)) : this.startSpa … [truncated]
+             const aO = 0 !== (SO & PO.fe.Loop);
+             (0, wT.k)("audio") && gT[TO].startsWith("water") && (0, wT.f)("audio", `water: play ${gT[TO]} volume ${IO.toFixed(2)}${aO?" loop":""}${SO&PO.fe.TwoD?"":" spatial (not the local player's)"}`), SO & PO.fe.TwoD ? this.start(TO, !1, IO, HO, uO, aO, lT(TO)) : this.startSpa … [truncated]
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3284` → after: `L3363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3363) · [Before (L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3284)

```diff
-             void 0 !== Dw && this.fade(Dw, Pw, Uw, 0 !== (Fw & Ew.Gd.StopAfter))
+             void 0 !== SO && this.fade(SO, DO, MO, 0 !== (TO & PO.be.StopAfter))
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3306` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3385) · [Before (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3306)

```diff
-           if (nF.b.has(tF[hF[ww]])) continue;
+           if (pT.c.has(QT[zT[OO]])) continue;
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3326` → after: `L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3405) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3326)

```diff
-               of Pw) this.howls.delete(ww), "loaded" === Uw.state() ? (0, WF.i)(Uw) : Uw.unload()
+               of DO) this.howls.delete(OO), "loaded" === MO.state() ? (0, XT.k)(MO) : MO.unload()
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3330` → after: `L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3409) · [Before (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3330)

```diff
-         if (ww < Ew.w.PlaySound || ww > Ew.w.SoundReset) return !1;
+         if (OO < PO.m.PlaySound || OO > PO.m.SoundReset) return !1;
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3332` → after: `L3411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3411) · [Before (L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3332)

```diff
-           return (0, Ew.Wd)(ww, Pw, Uw, Fw, this.handlers)
+           return (0, PO.pe)(OO, DO, MO, TO, this.handlers)
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3338` → after: `L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3417) · [Before (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3338)

```diff
-         const Pw = 0 !== Ew.B.underwater(ww, 0);
+         const DO = 0 !== PO.s.underwater(OO, 0);
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3340` → after: `L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3419) · [Before (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3340)

```diff
-         const Uw = 0 !== Ew.B.waterNear(ww, 0);
+         const MO = 0 !== PO.s.waterNear(OO, 0);
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3350` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3429) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3350)

```diff
-         for (let jw = 0; jw < 3; jw++) Fw[2 - jw] = Ew.B.listener(ww, 0, jw), Fw[5 - jw] = Ew.B.forward(ww, 0, jw), Fw[8 - jw] = Ew.B.up(ww, 0, jw);
+         for (let IO = 0; IO < 3; IO++) TO[2 - IO] = PO.s.listener(OO, 0, IO), TO[5 - IO] = PO.s.forward(OO, 0, IO), TO[8 - IO] = PO.s.up(OO, 0, IO);
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3364` → after: `L3443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3443) · [Before (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3364)

```diff
-         if (null === pw) return SF.c;
+         if (null === uO) return WT.e;
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3366` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3445) · [Before (L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3366)

```diff
-           Lw = pw[1] > 1 ? pw : null;
+           aO = uO[1] > 1 ? uO : null;
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3377` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3456) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3377)

```diff
-         if (!Number.isFinite(Kw) || !Number.isFinite(tw) || !Number.isFinite(ew)) return SF.c;
+         if (!Number.isFinite(QO) || !Number.isFinite(LO) || !Number.isFinite(gO)) return WT.e;
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3383` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3462) · [Before (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3383)

```diff
-           if (Qw = ww * ww + Pw * Pw + Uw * Uw, Qw > Dw * Dw) return SF.c
+           if (zO = OO * OO + DO * DO + MO * MO, zO > SO * SO) return WT.e
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3386` → after: `L3465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3465) · [Before (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3386)

```diff
-         return hw ? this.gameSound(hw.howl, hw.id, !0) : SF.c
+         return EO ? this.gameSound(EO.howl, EO.id, !0) : WT.e
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3393` → after: `L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3472) · [Before (L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3393)

```diff
-           for (const [ww, Pw] of this.live) Pw.fadeMs = 0, Pw.gain = Pw.rel * this.master, (0, WF.g)(Pw.howl, Pw.gain, ww)
+           for (const [OO, DO] of this.live) DO.fadeMs = 0, DO.gain = DO.rel * this.master, (0, XT.h)(DO.howl, DO.gain, OO)
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3416` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3495) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3416)

```diff
-             const pw = this.level > 0 ? Uw / this.level : Uw > 0 && null !== (uw = null === (jw = this.live.get(Pw)) || void 0 === jw ? void 0 : jw.rel) && void 0 !== uw ? uw : 0;
+             const uO = this.level > 0 ? MO / this.level : MO > 0 && null !== (HO = null === (IO = this.live.get(DO)) || void 0 === IO ? void 0 : IO.rel) && void 0 !== HO ? HO : 0;
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3422` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3501) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3422)

```diff
-               return ww > 0 && ww < 1 / 0 ? ww : 1
+               return OO > 0 && OO < 1 / 0 ? OO : 1
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3427` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3506) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3427)

```diff
-             return (null !== (ww = null === (Uw = this.live.get(Pw)) || void 0 === Uw ? void 0 : Uw.rel) && void 0 !== ww ? ww : 0) * this.level
+             return (null !== (OO = null === (MO = this.live.get(DO)) || void 0 === MO ? void 0 : MO.rel) && void 0 !== OO ? OO : 0) * this.level
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3431` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3510) · [Before (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3431)

```diff
-             return null !== (ww = null === (Uw = this.live.get(Pw)) || void 0 === Uw ? void 0 : Uw.rel) && void 0 !== ww ? ww : 0
+             return null !== (OO = null === (MO = this.live.get(DO)) || void 0 === MO ? void 0 : MO.rel) && void 0 !== OO ? OO : 0
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3438` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3517) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3438)

```diff
-                 refDistance: IU.f
+                 refDistance: vM.h
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3476` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3555) · [Before (L3476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3476)

```diff
-         }, Qw.id), tw.pos(pw, jw, uw, Qw.id), !Dw && this.posed && (0, aF.h)() && (0, aF.f)(tF[hF[ww]], QF[ww], uw - this.pose[2], pw - this.pose[0]), Qw
+         }, zO.id), LO.pos(uO, IO, HO, zO.id), !SO && this.posed && (0, CT.j)() && (0, CT.f)(QT[zT[OO]], gT[OO], HO - this.pose[2], uO - this.pose[0]), zO
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3496` → after: `L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3575) · [Before (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3496)

```diff
-         const Lw = ow.play(WF.c),
+         const aO = kO.play(XT.e),
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3498` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3577) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3498)

```diff
-         return (0, WF.g)(ow, Kw, Lw), this.live.set(Lw, {
+         return (0, XT.h)(kO, QO, aO), this.live.set(aO, {
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3547` → after: `L3626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3626) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3547)

```diff
-         Uw && (rF(Uw), Uw.fadeMs = 0, Uw.rel = cF(Pw), Uw.gain = Uw.rel * this.master, (0, WF.g)(Uw.howl, Uw.gain, ww))
+         MO && (oT(MO), MO.fadeMs = 0, MO.rel = BT(DO), MO.gain = MO.rel * this.master, (0, XT.h)(MO.howl, MO.gain, OO))
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3560` → after: `L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3639) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3560)

```diff
-         Dw.fadeMs = Lw ? 0 : pw, Lw ? (0, WF.g)(uw, Dw.gain, ww) : (Dw.fadeFrom = jw, Dw.fadeAt = this.now(), uw.fade(jw, Dw.gain, pw, ww)), Fw && (Lw ? uw.stop(ww) : Dw.stopTimer = setTimeout((() => {
+         SO.fadeMs = aO ? 0 : uO, aO ? (0, XT.h)(HO, SO.gain, OO) : (SO.fadeFrom = IO, SO.fadeAt = this.now(), HO.fade(IO, SO.gain, uO, OO)), TO && (aO ? HO.stop(OO) : SO.stopTimer = setTimeout((() => {
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3586` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3665) · [Before (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3586)

```diff
-     var IF = Uw(43677);
+     var vT = MO(43800);
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3593` → after: `L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3672) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3593)

```diff
-         this.key = ww, this.model = Pw, this.host = Fw, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Uy = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = OO, this.model = DO, this.host = TO, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.uB = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3599` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3678) · [Before (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3599)

```diff
-         !this.oQ && ww >= 0 && ww < this.capacity && ww < Ew.cc.Max && this.uG(ww, ww + 1)
+         !this.Vg && OO >= 0 && OO < this.capacity && OO < PO.mc.Max && this.Fy(OO, OO + 1)
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3602-L3603` → after: `L3681-L3682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3681-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3681-L3682) · [Before (L3602-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3602-L3603)

```diff
-         if (this.oQ) return;
-         (ww = Math.min(Math.max(Math.floor(ww), 0), this.capacity, Ew.cc.Max)) > this.count && this.uG(this.count, ww), this.count = ww;
+         if (this.Vg) return;
+         (OO = Math.min(Math.max(Math.floor(OO), 0), this.capacity, PO.mc.Max)) > this.count && this.Fy(this.count, OO), this.count = OO;
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3608` → after: `L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3687) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3608)

```diff
-         } = this, Dw = this.Uy !== ww, uw = Uw[0] !== Pw[0] || Uw[1] !== Pw[1] || Uw[2] !== Pw[2];
+         } = this, SO = this.uB !== OO, HO = MO[0] !== DO[0] || MO[1] !== DO[1] || MO[2] !== DO[2];
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3619-L3621` → after: `L3698-L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3698-L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3698-L3700) · [Before (L3619-L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3619-L3621)

```diff
-             Pw = ww * JU.d,
-             Uw = Kw * Ew.cc.Bytes,
-             Dw = 0 !== ow[Pw + JU.e] ? Ew.cc.Hidden : 0;
+             DO = OO * FM.e,
+             MO = QO * PO.mc.Bytes,
+             SO = 0 !== kO[DO + FM.f] ? PO.mc.Hidden : 0;
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3624` → after: `L3703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3703) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3624)

```diff
-         if ((0, Ew.Ce)(jw, 0, this.key, ww, Pw, pw, this.tailOf(pw))) {
+         if ((0, PO.Ye)(IO, 0, this.key, OO, DO, uO, this.tailOf(uO))) {
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3626` → after: `L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3705) · [Before (L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3626)

```diff
-           Fw.length = 0, this.Uy = ww, Uw[0] = Pw[0], Uw[1] = Pw[1], Uw[2] = Pw[2]
+           TO.length = 0, this.uB = OO, MO[0] = DO[0], MO[1] = DO[1], MO[2] = DO[2]
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3630` → after: `L3709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3709) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3630)

```diff
-         (ww = Math.ceil(ww)) <= this.capacity || this.oQ || (this.records = XF(this.records, new Float32Array(ww * JU.d)), this.isDirty = XF(this.isDirty, new Uint8Array(ww)), this.tail = new Uint8Array(ww * Ew.cc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (OO = Math.ceil(OO)) <= this.capacity || this.Vg || (this.records = VT(this.records, new Float32Array(OO * FM.e)), this.isDirty = VT(this.isDirty, new Uint8Array(OO)), this.tail = new Uint8Array(OO * PO.mc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3633` → after: `L3712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3712) · [Before (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3633)

```diff
-         this.oQ || (this.oQ = !0, this.host.oQ(this, this.made ? this.key : null))
+         this.Vg || (this.Vg = !0, this.host.Vg(this, this.made ? this.key : null))
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3642` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3721) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3642)

```diff
-           this.made = (0, Ew.Ge)(ww, 0, this.key, Pw, Uw, Fw)
+           this.made = (0, PO.af)(OO, 0, this.key, DO, MO, TO)
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3647` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3726) · [Before (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3647)

```diff
-         const Pw = ww * Ew.cc.Bytes;
+         const DO = OO * PO.mc.Bytes;
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3658-L3659` → after: `L3737-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3737-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3737-L3738) · [Before (L3658-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3658-L3659)

```diff
-     var bF = Uw(789),
-       wD = Uw(46434);
+     var GT = MO(672),
+       nT = MO(46452);
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3677-L3678` → after: `L3756-L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3756-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3756-L3757) · [Before (L3677-L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3677-L3678)

```diff
-         return Uw = ww, bF.p.includes(Uw) ? this.add({
-           lifeform: tw.d.indexOf(ww)
+         return MO = OO, GT.n.includes(MO) ? this.add({
+           lifeform: LO.j.indexOf(OO)
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3704` → after: `L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3783) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3704)

```diff
-         this.key = ww, this.source = Pw, this.scale = Uw, this.host = Fw, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = UD, this.perch = null, this.owed = 1, this.oQ = !1, this.sync()
+         this.key = OO, this.source = DO, this.scale = MO, this.host = TO, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = DS, this.perch = null, this.owed = 1, this.Vg = !1, this.sync()
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3707` → after: `L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3786) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3707)

```diff
-         this.oQ || (this.feet[0] = ww[0], this.feet[1] = ww[1], this.feet[2] = ww[2], this.yaw = Pw, this.owed |= 2, this.sync())
+         this.Vg || (this.feet[0] = OO[0], this.feet[1] = OO[1], this.feet[2] = OO[2], this.yaw = DO, this.owed |= 2, this.sync())
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3710` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3789) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3710)

```diff
-         this.oQ || ww === this.visible || (this.visible = ww, this.owed |= 4, this.sync())
+         this.Vg || OO === this.visible || (this.visible = OO, this.owed |= 4, this.sync())
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3713` → after: `L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3792) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3713)

```diff
-         this.oQ || ww === this.clip || (this.clip = ww, this.clipBytes = null === ww ? UD : PD.encode(ww), this.owed |= 16, this.sync())
+         this.Vg || OO === this.clip || (this.clip = OO, this.clipBytes = null === OO ? DS : OS.encode(OO), this.owed |= 16, this.sync())
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3716` → after: `L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3795) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3716)

```diff
-         this.oQ || (this.perch = ww, this.owed |= 32, this.sync())
+         this.Vg || (this.perch = OO, this.owed |= 32, this.sync())
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3719` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3798) · [Before (L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3719)

```diff
-         this.oQ || (this.oQ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.Vg || (this.Vg = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3723` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3802) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3723)

```diff
-         return this.write(ww) ? (this.host.settled(this, this.oQ), !0) : (this.host.owes(this), !1)
+         return this.write(OO) ? (this.host.settled(this, this.Vg), !0) : (this.host.owes(this), !1)
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3728` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3807) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3728)

```diff
-           if (!("lifeform" in this.source ? (0, Ew.Me)(ww, 0, this.key, this.source.lifeform, this.scale) : (0, Ew.he)(ww, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, PO.ef)(OO, 0, this.key, this.source.lifeform, this.scale) : (0, PO.Fe)(OO, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3734` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3813) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3734)

```diff
-         } = this, Fw = (2 & Pw ? Ew.Dc.Pose : 0) | (4 & Pw ? Ew.Dc.Visible : 0) | (16 & Pw ? Ew.Dc.Clip : 0) | (32 & Pw ? Ew.Dc.Perch : 0);
+         } = this, TO = (2 & DO ? PO.Mc.Pose : 0) | (4 & DO ? PO.Mc.Visible : 0) | (16 & DO ? PO.Mc.Clip : 0) | (32 & DO ? PO.Mc.Perch : 0);
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3737` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3816) · [Before (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3737)

```diff
-           if (!(0, Ew.Le)(ww, 0, this.key, Fw, this.visible ? 1 : 0, Uw ? 1 : 0, this.feet, this.yaw, Uw ? this.host.serverId(Uw.QU) : 0, null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.offset) && void 0 !== Dw ? Dw : FD, null !== (uw = null === Uw || void 0 === Uw ? vo … [truncated]
+           if (!(0, PO.df)(OO, 0, this.key, TO, this.visible ? 1 : 0, MO ? 1 : 0, this.feet, this.yaw, MO ? this.host.serverId(MO.OT) : 0, null !== (SO = null === MO || void 0 === MO ? void 0 : MO.offset) && void 0 !== SO ? SO : MS, null !== (HO = null === MO || void 0 === MO ? vo … [truncated]
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3741` → after: `L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3820) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3741)

```diff
-           if (!(0, Ew.He)(ww, 0, this.key)) return !1;
+           if (!(0, PO.cf)(OO, 0, this.key)) return !1;
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3747` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3826) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3747)

```diff
-     var jD = Uw(44009);
+     var HS = MO(44111);
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3750` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3829) · [Before (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3750)

```diff
-       return (0, jD.b)(), (0, Ew.xf)(ww, Pw, Uw, Fw)
+       return (0, HS.c)(), (0, PO.Rf)(OO, DO, MO, TO)
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3752-L3753` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3831-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3831-L3832) · [Before (L3752-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3752-L3753)

```diff
-     var oD = Uw(43668),
-       LD = Uw(44029);
+     var uS = MO(43789),
+       kS = MO(44133);
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3766` → after: `L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3845) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3766)

```diff
-     const nD = VU.g;
+     const pS = tM.h;
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3770` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3849) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3770)

```diff
-         Uw = Pw && VU.g[Pw.mainMultiblock];
+         MO = DO && tM.h[DO.mainMultiblock];
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3780` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3859) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3780)

```diff
-       if (null === ww || void 0 === ww) return Ew.Ic;
+       if (null === OO || void 0 === OO) return PO.Tc;
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3782` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3861) · [Before (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3782)

```diff
-       return Number.isInteger(Pw) && Pw >= -2147483648 && Pw <= 2147483647 && String(Pw) === String(ww) ? Pw : Ew.Ic
+       return Number.isInteger(DO) && DO >= -2147483648 && DO <= 2147483647 && String(DO) === String(OO) ? DO : PO.Tc
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3786` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3865) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3786)

```diff
-       return (0, Ew.Gf)(ww, 0, Pw, null !== Uw && void 0 !== Uw ? Uw : Number.NaN)
+       return (0, PO.$f)(OO, 0, DO, null !== MO && void 0 !== MO ? MO : Number.NaN)
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3790` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3869) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3790)

```diff
-         this.deps = ww, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new DD((() => thi … [truncated]
+         this.deps = OO, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new TS((() => thi … [truncated]
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3794` → after: `L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3873) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3794)

```diff
-           null !== Pw && pD(Pw, 0, oD.b.GameCodeMessage, (0, aU.c)((0, oD.v)(ww)))
+           null !== DO && IS(DO, 0, uS.d.GameCodeMessage, (0, CM.h)((0, uS.B)(OO)))
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3797` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3876) · [Before (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3797)

```diff
-           oQ: (ww, Pw) => {
+           Vg: (OO, DO) => {
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3806` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3885) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3806)

```diff
-         if (!this.isLocal(ww)) throw new Error(`Attempted to ${Pw} for a player that is not the local player`)
+         if (!this.isLocal(OO)) throw new Error(`Attempted to ${DO} for a player that is not the local player`)
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3809-L3810` → after: `L3888-L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3888-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3888-L3889) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3809-L3810)

```diff
-         const Pw = this.api.pH(ww);
-         if (!Pw) throw new Error(`Entity ${ww} has no replicated position`);
+         const DO = this.api.gC(OO);
+         if (!DO) throw new Error(`Entity ${OO} has no replicated position`);
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3828` → after: `L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3907) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3828)

```diff
-         this.assertLocal(ww, "open shop"), pw.l.Kt("showShopFromServer", {
+         this.assertLocal(OO, "open shop"), uO.k.kL("showShopFromServer", {
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3830` → after: `L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3909) · [Before (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3830)

```diff
-           Xu: Uw
+           xD: MO
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3839` → after: `L3918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3918) · [Before (L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3839)

```diff
-         pw.l.Kt("chat", {
+         uO.k.kL("chat", {
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3848` → after: `L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3927) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3848)

```diff
-         return Pw === Ew.Ic ? void 0 : (0, IF.h)(this.api, Pw)
+         return DO === PO.Tc ? void 0 : (0, vT.i)(this.api, DO)
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3852` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3931) · [Before (L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3852)

```diff
-         return Uw !== Ew.Ic && (0, IF.f)(this.api, Uw, Pw)
+         return MO !== PO.Tc && (0, vT.e)(this.api, MO, DO)
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3868-L3869` → after: `L3947-L3948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3947-L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3947-L3948) · [Before (L3868-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3868-L3869)

```diff
-         if (!Object.hasOwn(Ew.Uc, Uw)) throw new Error(`Unknown other-entity setting ${Uw}`);
-         const Dw = Ew.Uc[Uw],
+         if (!Object.hasOwn(PO.fd, MO)) throw new Error(`Unknown other-entity setting ${MO}`);
+         const SO = PO.fd[MO],
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3871-L3873` → after: `L3950-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3950-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3950-L3952) · [Before (L3871-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3871-L3873)

```diff
-         if (uw === Ew.Ic || !this.deps.beforeWrite()) return;
-         const jw = (0, aU.c)(Fw);
-         if (jw.length > 16384) throw new Error(`The other-entity setting ${Uw}'s value is over 16384 bytes`);
+         if (HO === PO.Tc || !this.deps.beforeWrite()) return;
+         const IO = (0, CM.h)(TO);
+         if (IO.length > 16384) throw new Error(`The other-entity setting ${MO}'s value is over 16384 bytes`);
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3886` → after: `L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3965) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3886)

```diff
-         if (1 === Ew.sb.headingIsDrawn(Pw, 0)) return Ew.sb.heading(Pw, 0);
+         if (1 === PO.kb.headingIsDrawn(DO, 0)) return PO.kb.heading(DO, 0);
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3888` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3967) · [Before (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3888)

```diff
-         return this.isLocal(ww) && 0 === (Ew.y.playerFlags(Uw, 0) & Ew.pd.FreeCam) ? Ew.y.heading(Uw, 0) : null
+         return this.isLocal(OO) && 0 === (PO.q.playerFlags(MO, 0) & PO.Fd.FreeCam) ? PO.q.heading(MO, 0) : null
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3892-L3893` → after: `L3971-L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3971-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3971-L3972) · [Before (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3892-L3893)

```diff
-           Uw = Pw ? Ew.sb.eyeHeight(Pw, 0) : 0;
-         return Uw > 0 ? Uw : null
+           MO = DO ? PO.kb.eyeHeight(DO, 0) : 0;
+         return MO > 0 ? MO : null
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3897` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3976) · [Before (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3897)

```diff
-         return null !== Uw && 0 !== (Ew.sb.armourWorn(Uw, 0) & 1 << tw.b.indexOf(Pw))
+         return null !== MO && 0 !== (PO.kb.armourWorn(MO, 0) & 1 << LO.e.indexOf(DO))
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3901` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3980) · [Before (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3901)

```diff
-         return Pw === Ew.Ic || this.api.queries.directorEntity(Pw) < Ew.sb.BYTES ? null : this.api.scratchData(Ew.sb.BYTES, "the drawn DirectorEntity")
+         return DO === PO.Tc || this.api.queries.directorEntity(DO) < PO.kb.BYTES ? null : this.api.scratchData(PO.kb.BYTES, "the drawn DirectorEntity")
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3905` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3984) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3905)

```diff
-         return Pw !== Ew.Ic && 1 === this.api.queries.entityDrawn(Pw)
+         return DO !== PO.Tc && 1 === this.api.queries.entityDrawn(DO)
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3908` → after: `L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3987) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3908)

```diff
-         return LD.f.ids()
+         return kS.g.ids()
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3912` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3991) · [Before (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3912)

```diff
-         return null !== (Pw = (0, LD.i)(ww)) && void 0 !== Pw ? Pw : null
+         return null !== (DO = (0, kS.j)(OO)) && void 0 !== DO ? DO : null
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3915-L3918` → after: `L3994-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3994-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3994-L3997) · [Before (L3915-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3915-L3918)

```diff
-         const ww = Ew.y.playerFlags(this.api.apiView, 0);
-         return 0 === (ww & Ew.pd.Replay) && this.api.readDrawnPosition(this.api.localId, eD) ? {
-           onGround: 0 !== (ww & Ew.pd.OnGround),
-           jumpHeld: 0 !== (ww & Ew.pd.JumpHeld)
+         const OO = PO.q.playerFlags(this.api.apiView, 0);
+         return 0 === (OO & PO.Fd.Replay) && this.api.readDrawnPosition(this.api.localId, LS) ? {
+           onGround: 0 !== (OO & PO.Fd.OnGround),
+           jumpHeld: 0 !== (OO & PO.Fd.JumpHeld)
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3939` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4018) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3939)

```diff
-         const Uw = (0, bU.d)(XU.d.get("crosshairGameView"), XU.d.get("crosshairShownOverride"));
+         const MO = (0, GM.b)(VM.e.get("crosshairGameView"), VM.e.get("crosshairShownOverride"));
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3944-L3945` → after: `L4023-L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4023-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4023-L4024) · [Before (L3944-L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3944-L3945)

```diff
-           jw = 0 === (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.ZoomFirstPerson),
-           pw = null !== (Pw = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Pw ? Pw : null;
+           IO = 0 === (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.ZoomFirstPerson),
+           uO = null !== (DO = this.tables.getClientOption("gunshotOrigin")) && void 0 !== DO ? DO : null;
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3949` → after: `L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4028) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3949)

```diff
-         }, jw, (0, wF.e)(), pw)
+         }, IO, (0, nM.c)(), uO)
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3952` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4031) · [Before (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3952)

```diff
-         XU.d.set({
+         VM.e.set({
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3969` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4048) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3969)

```diff
-         if (this.isLocal(ww)) return 0 !== (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.Crouching);
+         if (this.isLocal(OO)) return 0 !== (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.Crouching);
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3971` → after: `L4050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4050) · [Before (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3971)

```diff
-         return Pw !== Ew.Ic && 1 === this.api.queries.entityCrouching(Pw)
+         return DO !== PO.Tc && 1 === this.api.queries.entityCrouching(DO)
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3977` → after: `L4056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4056) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3977)

```diff
-         return 0 !== (Ew.y.playerFlags(this.api.apiView, 0) & Ew.pd.AttemptingBreak)
+         return 0 !== (PO.q.playerFlags(this.api.apiView, 0) & PO.Fd.AttemptingBreak)
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3980` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4059) · [Before (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3980)

```diff
-         return this.live.fR()
+         return this.live.hN()
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3984` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4063) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3984)

```diff
-         for (let Pw = 0; Pw < 3; Pw++) hD.origin[Pw] = Ew.y.yPw(ww, 0, Pw), hD.direction[Pw] = Ew.y.actionDir(ww, 0, Pw);
+         for (let DO = 0; DO < 3; DO++) zS.origin[DO] = PO.q.jDO(OO, 0, DO), zS.direction[DO] = PO.q.actionDir(OO, 0, DO);
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4000-L4001` → after: `L4079-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4079-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4079-L4080) · [Before (L4000-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4000-L4001)

```diff
-       RPw(ww, Pw, Uw, Fw, Dw) {
-         return 1 === this.api.queries.terrainBlocked(Fw, ww, Pw, Uw, aD(null !== Dw && void 0 !== Dw ? Dw : null))
+       eDO(OO, DO, MO, TO, SO) {
+         return 1 === this.api.queries.terrainBlocked(TO, OO, DO, MO, CS(null !== SO && void 0 !== SO ? SO : null))
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4019` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4098) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4019)

```diff
-         return this.chunks.Kj(ww, Pw, Uw)
+         return this.chunks.dQ(OO, DO, MO)
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4025` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4104) · [Before (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4025)

```diff
-         return 1 === Fw ? jw : jw.rate(Fw)
+         return 1 === TO ? IO : IO.rate(TO)
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4035` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4114) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4035)

```diff
-         (0, KF.i)(ww)
+         (0, aT.c)(OO)
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4040-L4043` → after: `L4119-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4119-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4119-L4122) · [Before (L4040-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4040-L4043)

```diff
-         if (!jw) return SF.c;
-         const pw = null === Uw || void 0 === Uw ? void 0 : Uw.TF,
-           ow = null !== (Dw = null === Uw || void 0 === Uw ? void 0 : Uw.maxHearDist) && void 0 !== Dw ? Dw : IU.b,
-           Lw = null !== (uw = null === Uw || void 0 === Uw ? void 0 : Uw.refDistance) && void 0 !== uw ? uw : IU.f;
+         if (!IO) return WT.e;
+         const uO = null === MO || void 0 === MO ? void 0 : MO.mD,
+           kO = null !== (SO = null === MO || void 0 === MO ? void 0 : MO.maxHearDist) && void 0 !== SO ? SO : vM.e,
+           aO = null !== (HO = null === MO || void 0 === MO ? void 0 : MO.refDistance) && void 0 !== HO ? HO : vM.h;
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4049` → after: `L4128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4128) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4049)

```diff
-             if (!this.api.readPosition(ww, KD)) return SF.c;
+             if (!this.api.readPosition(OO, aS)) return WT.e;
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4059-L4060` → after: `L4138-L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4138-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4138-L4139) · [Before (L4059-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4059-L4060)

```diff
-           if (0 === Ew.y.viewProj(ww, 0, 3) && 0 === Ew.y.viewProj(ww, 0, 7) && 0 === Ew.y.viewProj(ww, 0, 11)) return null;
-           for (let Pw = 0; Pw < 3; Pw++) tD[Pw] = Ew.y.eye(ww, 0, Pw)
+           if (0 === PO.q.viewProj(OO, 0, 3) && 0 === PO.q.viewProj(OO, 0, 7) && 0 === PO.q.viewProj(OO, 0, 11)) return null;
+           for (let DO = 0; DO < 3; DO++) QS[DO] = PO.q.eye(OO, 0, DO)
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4062` → after: `L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4141) · [Before (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4062)

```diff
-         return Number.isFinite(tD[0] + tD[1] + tD[2]) ? tD : null
+         return Number.isFinite(QS[0] + QS[1] + QS[2]) ? QS : null
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4065` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4144) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4065)

```diff
-         if (!Number.isInteger(Fw) || Fw < 0 || Fw > 65535) throw new Error(`Invalid block id ${Fw}`);
+         if (!Number.isInteger(TO) || TO < 0 || TO > 65535) throw new Error(`Invalid block id ${TO}`);
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4071` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4150) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4071)

```diff
-         if (1 === this.api.queries.Qe(Dw, uw, jw, Fw)) {
+         if (1 === this.api.queries.Tg(SO, HO, IO, TO)) {
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4080` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4159) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4080)

```diff
-         return (0, NU.f)(XU.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, ww)
+         return (0, bM.h)(VM.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, OO)
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4103` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4182) · [Before (L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4103)

```diff
-                 look: Ew.Qb.FlatOnTop,
+                 look: PO.Tb.FlatOnTop,
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4106` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4185) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4106)

```diff
-                 look: Ew.Qb.FlatOpaque,
+                 look: PO.Tb.FlatOpaque,
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4109` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4188) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4109)

```diff
-                 look: Ew.Qb.Flat,
+                 look: PO.Tb.Flat,
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4114` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4193) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4114)

```diff
-                 look: Ew.Qb.Chevrons, colour: [...oF(ww.colour), ww.alpha]
+                 look: PO.Tb.Chevrons, colour: [...uT(OO.colour), OO.alpha]
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4118` → after: `L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4197) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4118)

```diff
-                 look: Ew.Qb.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: PO.Tb.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4130` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4209) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4130)

```diff
-             const Pw = null !== (pw = ww.uvs) && void 0 !== pw ? pw : [];
+             const DO = null !== (uO = OO.uvs) && void 0 !== uO ? uO : [];
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4133` → after: `L4212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4212) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4133)

```diff
-               jw.setFloat32(4 * (3 * Uw + ww), null !== (ow = Pw[ww]) && void 0 !== ow ? ow : 0, !0)
+               IO.setFloat32(4 * (3 * MO + OO), null !== (kO = DO[OO]) && void 0 !== kO ? kO : 0, !0)
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4138-L4139` → after: `L4217-L4218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4217-L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4217-L4218) · [Before (L4138-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4138-L4139)

```diff
-         }(ww, (0, JU.j)(Pw));
-         return (0, Ew.re)(Dw, 0, Fw, uw, jw, Uw, pw, ww.indices.length, ow) && this.liveMeshes.add(Fw), Fw
+         }(OO, (0, FM.l)(DO));
+         return (0, PO.Oe)(SO, 0, TO, HO, IO, MO, uO, OO.indices.length, kO) && this.liveMeshes.add(TO), TO
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4146-L4148` → after: `L4225-L4227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4225-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4225-L4227) · [Before (L4146-L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4146-L4148)

```diff
-         Pw.anchor && (Dw |= Ew.Sb.Anchor, ED[0] = Pw.anchor[0], ED[1] = Pw.anchor[1], ED[2] = Pw.anchor[2]), void 0 !== Pw.visible && (Dw |= Ew.Sb.Visible), Pw.uvOffset && (Dw |= Ew.Sb.UvOffset, ZD[0] = Pw.uvOffset[0], ZD[1] = Pw.uvOffset[1]);
-         const uw = null !== (Uw = Pw.visibility) && void 0 !== Uw ? Uw : 1;
-         void 0 !== Pw.visibility && (Dw |= Ew.Sb.Visibility), Pw.scale && (Dw |= Ew.Sb.Scale, gD[0] = Pw.scale[0], gD[1] = Pw.scale[1], gD[2] = Pw.scale[2]), 0 !== Dw && (0, Ew.ze)(Fw, 0, ww, Dw, Pw.visible ? 1 : 0, ED, ZD, uw, gD)
+         DO.anchor && (SO |= PO.Xb.Anchor, ES[0] = DO.anchor[0], ES[1] = DO.anchor[1], ES[2] = DO.anchor[2]), void 0 !== DO.visible && (SO |= PO.Xb.Visible), DO.uvOffset && (SO |= PO.Xb.UvOffset, PS[0] = DO.uvOffset[0], PS[1] = DO.uvOffset[1]);
+         const HO = null !== (MO = DO.visibility) && void 0 !== MO ? MO : 1;
+         void 0 !== DO.visibility && (SO |= PO.Xb.Visibility), DO.scale && (SO |= PO.Xb.Scale, xS[0] = DO.scale[0], xS[1] = DO.scale[1], xS[2] = DO.scale[2]), 0 !== SO && (0, PO.Ue)(TO, 0, OO, SO, DO.visible ? 1 : 0, ES, PS, HO, xS)
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4152` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4231) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4152)

```diff
-         Pw && !(0, Ew.ve)(Pw, 0, ww) || this.liveMeshes.delete(ww)
+         DO && !(0, PO.Qe)(DO, 0, OO) || this.liveMeshes.delete(OO)
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4207` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4286) · [Before (L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4207)

```diff
-         const Pw = `${ww.colour} ${ww.alpha}`;
+         const DO = `${OO.colour} ${OO.alpha}`;
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4243` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4322) · [Before (L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4243)

```diff
-         const Uw = 4 * Math.max(0, Math.min(Pw, JU.h));
+         const MO = 4 * Math.max(0, Math.min(DO, FM.j));
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4254` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4333) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4254)

```diff
-         for (; Uw < ww.length && (0, Ew.De)(Pw, 0, ww[Uw]);) Uw++;
+         for (; MO < OO.length && (0, PO.$e)(DO, 0, OO[MO]);) MO++;
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4258` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4337) · [Before (L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4258)

```diff
-           (Fw ? (0, Ew.Hf)(Pw, 0, Fw.width, Fw.alpha, 1, Fw.endAtSolidFace ? 1 : 0) : (0, Ew.Hf)(Pw, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (TO ? (0, PO.bg)(DO, 0, TO.width, TO.alpha, 1, TO.endAtSolidFace ? 1 : 0) : (0, PO.bg)(DO, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4261` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4340) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4261)

```diff
-         void 0 !== Dw && (0, Ew.Cf)(Pw, 0, null !== Dw && void 0 !== Dw ? Dw : 0, null === Dw ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== SO && (0, PO.Yf)(DO, 0, null !== SO && void 0 !== SO ? SO : 0, null === SO ? 1 : 0) && (this.pendingFar = void 0);
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4263` → after: `L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4342) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4263)

```diff
-         void 0 !== uw && (0, Ew.ae)(Pw, 0, uw.direction, uw.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Ew.Pf)(Pw, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== HO && (0, PO.ve)(DO, 0, HO.direction, HO.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, PO.eg)(DO, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4268` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4347) · [Before (L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4268)

```diff
-         Uw && Fw !== Ew.Ic && (0, Ew.Sf)(Uw, 0, Fw, Pw)
+         MO && TO !== PO.Tc && (0, PO.lg)(MO, 0, TO, DO)
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4273` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4352) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4273)

```diff
-         Uw && Fw !== Ew.Ic && AD(Uw, Fw, Pw)
+         MO && TO !== PO.Tc && ZS(MO, TO, DO)
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4289` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4368) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4289)

```diff
-         return Pw !== Ew.Ic && 1 === this.api.queries.entityInteractable(Pw)
+         return DO !== PO.Tc && 1 === this.api.queries.entityInteractable(DO)
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4302` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4381) · [Before (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4302)

```diff
-           return null !== ww && void 0 !== ww ? ww : null
+           return null !== OO && void 0 !== OO ? OO : null
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4309` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4388) · [Before (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4309)

```diff
-         return QD[0] = Ew.y.eye(ww, 0, 0), QD[1] = Ew.y.eye(ww, 0, 1), QD[2] = Ew.y.eye(ww, 0, 2), QD
+         return gS[0] = PO.q.eye(OO, 0, 0), gS[1] = PO.q.eye(OO, 0, 1), gS[2] = PO.q.eye(OO, 0, 2), gS
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4312` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4391) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4312)

```diff
-         return Ew.y.cameraFar(this.api.apiView, 0)
+         return PO.q.cameraFar(this.api.apiView, 0)
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4325` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4404) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4325)

```diff
-         this.pendingTurn = Pw && !(0, Ew.ae)(Pw, 0, ww.direction, ww.ms) ? ww : void 0
+         this.pendingTurn = DO && !(0, PO.ve)(DO, 0, OO.direction, OO.ms) ? OO : void 0
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4330` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4409) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4330)

```diff
-         Pw && Uw !== Ew.Ic && (0, Ew.ee)(Pw, 0, Uw)
+         DO && MO !== PO.Tc && (0, PO.ze)(DO, 0, MO)
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4335-L4337` → after: `L4414-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4414-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4414-L4416) · [Before (L4335-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4335-L4337)

```diff
-         return null !== Uw && pD(Uw, 0, oD.b.Chat, (0, aU.c)((0, oD.l)({
-           Uj: ww,
-           Fj: Pw
+         return null !== MO && IS(MO, 0, uS.d.Chat, (0, CM.h)((0, uS.l)({
+           xu: OO,
+           Xu: DO
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4349` → after: `L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4428) · [Before (L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4349)

```diff
-           pw = Dw.Kj(ww, Pw, Uw),
+           uO = SO.dQ(OO, DO, MO),
```
