# Changed — Bundle Modifications Report (Part 014 / 135)

- **Updated at**: `2026-12-30T12:28 JST`
- **Part**: `14 / 135` (**412** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2787 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1104. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14220-L14221` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14220-L14221) · [Before (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14220-L14221)

```diff
-               plays: ih.flatMap((hh => null === hh.plays ? [] : [hh.plays])),
-               sessionMinutes: ih.flatMap((hh => null === hh.avgSessionMs ? [] : [hh.avgSessionMs / 6e4]))
+               plays: IK.flatMap((KK => null === KK.plays ? [] : [KK.plays])),
+               sessionMinutes: IK.flatMap((KK => null === KK.avgSessionMs ? [] : [KK.avgSessionMs / 6e4]))
```

#### 1105. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14223-L14229` → after: `L14223-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14223-L14229) · [Before (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14223-L14229)

```diff
-             flowSteps: wh,
-             progressSteps: lh,
-             problem: Ch,
-             deaths: NW(hh),
-             heatmapEvents: hh.heatmaps.map((hh => ({
-               gameCategory: hh.gameCategoryId,
-               eventTypes: [...new Set(hh.events.map((hh => hh.eventType)))]
+             flowSteps: YK,
+             progressSteps: qK,
+             problem: gK,
+             deaths: Jv(KK),
+             heatmapEvents: KK.heatmaps.map((KK => ({
+               gameCategory: KK.gameCategoryId,
+               eventTypes: [...new Set(KK.events.map((KK => KK.eventType)))]
```

#### 1106. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14231-L14232` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14231-L14232) · [Before (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14231-L14232)

```diff
-             places: Mf(hh),
-             loggedValues: yk(hh)
+             places: kR(KK),
+             loggedValues: EA(KK)
```

#### 1107. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14236-L14239` → after: `L14236-L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14236-L14239) · [Before (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14236-L14239)

```diff
-         function BK(hh) {
-           return [...hh.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((hh => {
-             const bh = dB(hh[1]);
-             return null === bh ? [] : [bh.key]
+         function wP(KK) {
+           return [...KK.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((KK => {
+             const wK = Ji(KK[1]);
+             return null === wK ? [] : [wK.key]
```

#### 1108. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14243-L14245` → after: `L14243-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14243-L14245) · [Before (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14243-L14245)

```diff
-         function xK(hh) {
-           const bh = hh => hh.flatMap((hh => [hh.text, ...bh(hh.children)]));
-           return hh.blocks.flatMap((hh => "paragraph" === hh.kind ? [hh.text] : "list" === hh.kind ? bh(hh.items) : []))
+         function iP(KK) {
+           const wK = KK => KK.flatMap((KK => [KK.text, ...wK(KK.children)]));
+           return KK.blocks.flatMap((KK => "paragraph" === KK.kind ? [KK.text] : "list" === KK.kind ? wK(KK.items) : []))
```

#### 1109. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14248-L14250` → after: `L14248-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14248-L14250) · [Before (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14248-L14250)

```diff
-         function VK(hh, bh) {
-           const Bh = (0, jk.h)(bh.toLowerCase());
-           return (0, ek.i)(hh.toLowerCase(), new RegExp(`${Bh}(?![\\w])`), (0, ek.n)("\\w")).length > 0
+         function pP(KK, wK) {
+           const iK = (0, mA.h)(wK.toLowerCase());
+           return (0, TA.e)(KK.toLowerCase(), new RegExp(`${iK}(?![\\w])`), (0, TA.l)("\\w")).length > 0
```

#### 1110. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14253-L14257` → after: `L14253-L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14253-L14257) · [Before (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14253-L14257)

```diff
-         function kK(hh, bh, Bh) {
-           var xh;
-           const Vh = hh.filter((hh => VK(bh, hh.from) && VK(bh, hh.to))).sort(((hh, bh) => bh.fromPlayers - hh.fromPlayers)),
-             kh = null === Bh || "flowStep" !== Bh.kind && "progressStep" !== Bh.kind ? void 0 : hh.find((hh => hh.from === Bh.from && hh.to === Bh.to));
-           return void 0 === kh || 0 !== Vh.length && !Vh.includes(kh) ? null !== (xh = Vh[0]) && void 0 !== xh ? xh : null : kh
+         function aP(KK, wK, iK) {
+           var pK;
+           const aK = KK.filter((KK => pP(wK, KK.from) && pP(wK, KK.to))).sort(((KK, wK) => wK.fromPlayers - KK.fromPlayers)),
+             AK = null === iK || "flowStep" !== iK.kind && "progressStep" !== iK.kind ? void 0 : KK.find((KK => KK.from === iK.from && KK.to === iK.to));
+           return void 0 === AK || 0 !== aK.length && !aK.includes(AK) ? null !== (pK = aK[0]) && void 0 !== pK ? pK : null : AK
```

#### 1111. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14260-L14261` → after: `L14260-L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14260-L14261) · [Before (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14260-L14261)

```diff
-         function OK(hh) {
-           return hh < 100 ? Math.max(10, 10 * Math.round(hh / 10)) : Number(hh.toPrecision(2))
+         function AP(KK) {
+           return KK < 100 ? Math.max(10, 10 * Math.round(KK / 10)) : Number(KK.toPrecision(2))
```

#### 1112. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14264-L14265` → after: `L14264-L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14264-L14265) · [Before (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14264-L14265)

```diff
-         function vK(hh) {
-           return hh < 1e3 ? Math.round(hh) : Number(hh.toPrecision(2))
+         function XP(KK) {
+           return KK < 1e3 ? Math.round(KK) : Number(KK.toPrecision(2))
```

#### 1113. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14268-L14270` → after: `L14268-L14270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14268-L14270) · [Before (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14268-L14270)

```diff
-         function ZK(hh, bh) {
-           const Bh = Math.max(yX, null === bh ? 0 : (bh - hh) * PX);
-           return Math.min(99, Math.round(hh + Bh))
+         function VP(KK, wK) {
+           const iK = Math.max(Sc, null === wK ? 0 : (wK - KK) * mc);
+           return Math.min(99, Math.round(KK + iK))
```

#### 1114. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14273-L14274` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14273-L14274) · [Before (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14273-L14274)

```diff
-         function RK(hh, bh, Bh) {
-           return hh + Math.max(hh * rX, null === bh ? 0 : (bh - hh) * PX, Bh)
+         function rP(KK, wK, iK) {
+           return KK + Math.max(KK * Tc, null === wK ? 0 : (wK - KK) * mc, iK)
```

#### 1115. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14276` → after: `L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14276) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14276)

```diff
-         const nK = {
+         const QP = {
```

#### 1116. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14287-L14291` → after: `L14287-L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14287-L14291) · [Before (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14287-L14291)

```diff
-           oK = `(\\d{1,2}|${Object.keys(nK).join("|")})`,
-           WK = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${oK}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${oK}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           TK = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${oK}[\\s-]*min(?:ute)?s?\\b|\\b${oK}[\\s-]*minute mark\\b`, "i"),
-           HK = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${oK}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           tK = [2, 5, 10, 20, 30];
+           WP = `(\\d{1,2}|${Object.keys(QP).join("|")})`,
+           UP = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${WP}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           vP = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b|\\b${WP}[\\s-]*minute mark\\b`, "i"),
+           sP = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           jP = [2, 5, 10, 20, 30];
```

#### 1117. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14293-L14295` → after: `L14293-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14293-L14295) · [Before (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14293-L14295)

```diff
-         function fK(hh) {
-           var bh;
-           return null !== (bh = nK[hh.toLowerCase()]) && void 0 !== bh ? bh : Number(hh)
+         function tP(KK) {
+           var wK;
+           return null !== (wK = QP[KK.toLowerCase()]) && void 0 !== wK ? wK : Number(KK)
```

#### 1118. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14298-L14299` → after: `L14298-L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14298-L14299) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14298-L14299)

```diff
-         function XK(hh, bh) {
-           return null === bh || bh * hh < eX ? null : {
+         function RP(KK, wK) {
+           return null === wK || wK * KK < yc ? null : {
```

#### 1119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14301-L14302` → after: `L14301-L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14301-L14302) · [Before (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14301-L14302)

```diff
-             days: hh,
-             count: OK(bh * hh),
+             days: KK,
+             count: AP(wK * KK),
```

#### 1120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14307-L14310` → after: `L14307-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14307-L14310) · [Before (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14307-L14310)

```diff
-         function KK(hh) {
-           if (hh.length < uX) return null;
-           const bh = hh.slice(1).reduce(((bh, Bh, xh) => bh + (Bh - hh[xh]) ** 2), 0) / (2 * (hh.length - 1)),
-             Bh = hh.slice(-AX);
+         function cP(KK) {
+           if (KK.length < nc) return null;
+           const wK = KK.slice(1).reduce(((wK, iK, pK) => wK + (iK - KK[pK]) ** 2), 0) / (2 * (KK.length - 1)),
+             iK = KK.slice(-Ec);
```

#### 1121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14312-L14314` → after: `L14312-L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14312-L14314) · [Before (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14312-L14314)

```diff
-             low: Math.min(...Bh),
-             high: Math.max(...Bh),
-             averageMargin: hK * Math.sqrt(bh / AX)
+             low: Math.min(...iK),
+             high: Math.max(...iK),
+             averageMargin: Bc * Math.sqrt(wK / Ec)
```

#### 1122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14318-L14319` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14318-L14319) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14318-L14319)

```diff
-         function mK(hh, bh) {
-           return null === hh || hh <= 0 || hh * AX < eX ? null : null !== bh ? {
+         function PP(KK, wK) {
+           return null === KK || KK <= 0 || KK * Ec < yc ? null : null !== wK ? {
```

#### 1123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14321)

```diff
-             days: AX,
+             days: Ec,
```

#### 1124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14323-L14324` → after: `L14323-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14323-L14324) · [Before (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14323-L14324)

```diff
-               low: bh.low,
-               high: bh.high
+               low: wK.low,
+               high: wK.high
```

#### 1125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14328` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14328) · [Before (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14328)

```diff
-             days: Math.min(AX, Math.max(UX, Math.ceil(eX / hh))),
+             days: Math.min(Ec, Math.max(Gc, Math.ceil(yc / KK))),
```

#### 1126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14333-L14343` → after: `L14333-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14333-L14343) · [Before (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14333-L14343)

```diff
-         function wK(hh, bh) {
-           var Bh, xh;
-           const Vh = (null !== hh && void 0 !== hh ? hh : "").split("\n").filter((hh => "" !== hh.trim())),
-             kh = 1 === Vh.length ? (0, CR.j)(Vh[0]) : null;
-           if (null === kh || null === bh) return null;
-           let Oh = kh.path,
-             vh = null !== (Bh = bh.get(Oh)) && void 0 !== Bh ? Bh : null;
-           if (null === vh && !Oh.includes(".")) {
-             const hh = [...bh].filter((hh => {
-               let [bh] = hh;
-               return bh.endsWith(`.${kh.path}`)
+         function uP(KK, wK) {
+           var iK, pK;
+           const aK = (null !== KK && void 0 !== KK ? KK : "").split("\n").filter((KK => "" !== KK.trim())),
+             AK = 1 === aK.length ? (0, HQ.i)(aK[0]) : null;
+           if (null === AK || null === wK) return null;
+           let XK = AK.path,
+             VK = null !== (iK = wK.get(XK)) && void 0 !== iK ? iK : null;
+           if (null === VK && !XK.includes(".")) {
+             const KK = [...wK].filter((KK => {
+               let [wK] = KK;
+               return wK.endsWith(`.${AK.path}`)
```

#### 1127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14345` → after: `L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14345) · [Before (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14345)

```diff
-             Oh = 1 === hh.length ? hh[0][0] : Oh, vh = 1 === hh.length ? hh[0][1] : null
+             XK = 1 === KK.length ? KK[0][0] : XK, VK = 1 === KK.length ? KK[0][1] : null
```

#### 1128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14347-L14350` → after: `L14347-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14347-L14350) · [Before (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14347-L14350)

```diff
-           const Zh = null === vh ? null : null === (xh = (0, CR.j)(vh)) || void 0 === xh ? void 0 : xh.value,
-             Rh = hh => hh.replace(/\s+/g, "");
-           if (null === vh || void 0 === Zh || null === Zh || Rh(Zh) === Rh(kh.value)) return null;
-           const nh = Oh.lastIndexOf(".");
+           const rK = null === VK ? null : null === (pK = (0, HQ.i)(VK)) || void 0 === pK ? void 0 : pK.value,
+             QK = KK => KK.replace(/\s+/g, "");
+           if (null === VK || void 0 === rK || null === rK || QK(rK) === QK(AK.value)) return null;
+           const WK = XK.lastIndexOf(".");
```

#### 1129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14352-L14353` → after: `L14352-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14352-L14353) · [Before (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14352-L14353)

```diff
-             line: vh,
-             inside: -1 === nh ? null : Oh.slice(0, nh)
+             line: VK,
+             inside: -1 === WK ? null : XK.slice(0, WK)
```

#### 1130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14357-L14362` → after: `L14357-L14362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14357-L14362) · [Before (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14357-L14362)

```diff
-         function lK(hh) {
-           var bh, Bh;
-           const xh = null === hh ? null : null !== (bh = null !== (Bh = (0, ek.i)(hh, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, ek.n)("\\w.,"))[0]) && void 0 !== Bh ? Bh : (0, ek.i)(hh, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === xh ? null : {
-             now: Number(xh[1].replace(/,/g, "")),
-             target: Number(xh[2].replace(/,/g, ""))
+         function YP(KK) {
+           var wK, iK;
+           const pK = null === KK ? null : null !== (wK = null !== (iK = (0, TA.e)(KK, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, TA.l)("\\w.,"))[0]) && void 0 !== iK ? iK : (0, TA.e)(KK, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === pK ? null : {
+             now: Number(pK[1].replace(/,/g, "")),
+             target: Number(pK[2].replace(/,/g, ""))
```

#### 1131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14366-L14367` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14366-L14367) · [Before (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14366-L14367)

```diff
-         function CK(hh) {
-           return "playersStillPlaying" === hh ? "sessionDropoff" : hh
+         function qP(KK) {
+           return "playersStillPlaying" === KK ? "sessionDropoff" : KK
```

#### 1132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14370-L14372` → after: `L14370-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14370-L14372) · [Before (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14370-L14372)

```diff
-         function iK(hh, bh, Bh, xh) {
-           let Vh = null;
-           if (null !== bh) Vh = CK(bh.statKey) === CK(Bh) ? lK(bh.change) : null;
+         function gP(KK, wK, iK, pK) {
+           let aK = null;
+           if (null !== wK) aK = qP(wK.statKey) === qP(iK) ? YP(wK.change) : null;
```

#### 1133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14374-L14394` → after: `L14374-L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14374-L14394) · [Before (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14374-L14394)

```diff
-             var kh;
-             const bh = xK(hh).find((hh => /\b(check|target|aim)\b/i.test(hh) && null !== lK(hh)));
-             Vh = null !== (kh = lK(hh.target)) && void 0 !== kh ? kh : lK(null !== bh && void 0 !== bh ? bh : null)
-           }
-           return null === Vh || ! function(hh, bh) {
-             return Math.abs(hh - bh) <= (bh >= 10 ? Math.max(.5, .01 * bh) : .05) + 1e-9
-           }(Vh.now, xh) || Vh.target <= xh ? null : Vh.target
-         }
- 
-         function YK(hh, bh, Bh, xh) {
-           var Vh, kh, Oh;
-           const vh = function(hh, bh) {
-             const Bh = null === hh.target ? void 0 : BK(hh.target)[0];
-             if (void 0 !== Bh) return Bh;
-             if (null !== bh) return bh.statKey;
-             const xh = xK(hh).find((hh => /\b(check|target|aim)\b/i.test(hh) && BK(hh).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var AK;
+             const wK = iP(KK).find((KK => /\b(check|target|aim)\b/i.test(KK) && null !== YP(KK)));
+             aK = null !== (AK = YP(KK.target)) && void 0 !== AK ? AK : YP(null !== wK && void 0 !== wK ? wK : null)
+           }
+           return null === aK || ! function(KK, wK) {
+             return Math.abs(KK - wK) <= (wK >= 10 ? Math.max(.5, .01 * wK) : .05) + 1e-9
+           }(aK.now, pK) || aK.target <= pK ? null : aK.target
+         }
+ 
+         function IP(KK, wK, iK, pK) {
+           var aK, AK, XK;
+           const VK = function(KK, wK) {
+             const iK = null === KK.target ? void 0 : wP(KK.target)[0];
+             if (void 0 !== iK) return iK;
+             if (null !== wK) return wK.statKey;
+             const pK = iP(KK).find((KK => /\b(check|target|aim)\b/i.test(KK) && wP(KK).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14397-L14416` → after: `L14397-L14416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14397-L14416) · [Before (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14397-L14416)

```diff
-                 var Vh, kh, Oh;
-                 const hh = xh.sessions;
-                 if (null === hh) return null;
-                 const Bh = function(hh) {
-                     var bh;
-                     if (null === hh) return null;
-                     if (/\bfirst minute\b/i.test(hh)) return 1;
-                     const Bh = hh.replace(/\[\[[^\]]*\]\]/g, ""),
-                       xh = null !== (bh = (0, ek.i)(Bh, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, ek.n)("\\w."))[0]) && void 0 !== bh ? bh : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Bh);
-                     return null === xh ? null : Number(xh[1])
-                   }(bh.target),
-                   vh = null === Bh ? function(hh, bh) {
-                     var Bh;
-                     if (null === hh) return null;
-                     const xh = hh => hh >= 1 && void 0 !== bh[hh],
-                       Vh = HK.exec(hh);
- ... (4 more removed lines; see GitHub link above)
+                 var aK, AK, XK;
+                 const KK = pK.sessions;
+                 if (null === KK) return null;
+                 const iK = function(KK) {
+                     var wK;
+                     if (null === KK) return null;
+                     if (/\bfirst minute\b/i.test(KK)) return 1;
+                     const iK = KK.replace(/\[\[[^\]]*\]\]/g, ""),
+                       pK = null !== (wK = (0, TA.e)(iK, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, TA.l)("\\w."))[0]) && void 0 !== wK ? wK : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(iK);
+                     return null === pK ? null : Number(pK[1])
+                   }(wK.target),
+                   VK = null === iK ? function(KK, wK) {
+                     var iK;
+                     if (null === KK) return null;
+                     const pK = KK => KK >= 1 && void 0 !== wK[KK],
+                       aK = sP.exec(KK);
+ ... (4 more added lines; see GitHub link above)
```

#### 1135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14420-L14427` → after: `L14420-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14420-L14427) · [Before (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14420-L14427)

```diff
-                     for (const vh of WK) {
-                       const bh = vh.exec(hh);
-                       if (null !== bh) {
-                         const hh = fK(bh[1]),
-                           Bh = tK.find((bh => bh > hh && xh(bh)));
-                         return void 0 === Bh ? null : {
-                           minutes: Bh,
-                           after: hh
+                     for (const VK of UP) {
+                       const wK = VK.exec(KK);
+                       if (null !== wK) {
+                         const KK = tP(wK[1]),
+                           iK = jP.find((wK => wK > KK && pK(wK)));
+                         return void 0 === iK ? null : {
+                           minutes: iK,
+                           after: KK
```

#### 1136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14431-L14434` → after: `L14431-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14431-L14434) · [Before (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14431-L14434)

```diff
-                     const kh = TK.exec(hh),
-                       Oh = null === kh ? null : fK(null !== (Bh = kh[1]) && void 0 !== Bh ? Bh : kh[2]);
-                     return null !== Oh && xh(Oh) ? {
-                       minutes: Oh,
+                     const AK = vP.exec(KK),
+                       XK = null === AK ? null : tP(null !== (iK = AK[1]) && void 0 !== iK ? iK : AK[2]);
+                     return null !== XK && pK(XK) ? {
+                       minutes: XK,
```

#### 1137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14437-L14442` → after: `L14437-L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14437-L14442) · [Before (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14437-L14442)

```diff
-                   }(bh.title, hh.percents) : null,
-                   Zh = null !== (Vh = null !== Bh && void 0 !== Bh ? Bh : null === vh || void 0 === vh ? void 0 : vh.minutes) && void 0 !== Vh ? Vh : "dropoff" === (null === (kh = xh.problem) || void 0 === kh ? void 0 : kh.kind) ? xh.problem.minute : kb.h,
-                   Rh = hh.percents[Zh],
-                   nh = XK(hh.days, xh.dailyPlays);
-                 return void 0 === Rh || Zh < 1 || null === nh ? null : {
-                   measure: null === vh || null === vh.after ? {
+                   }(wK.title, KK.percents) : null,
+                   rK = null !== (aK = null !== iK && void 0 !== iK ? iK : null === VK || void 0 === VK ? void 0 : VK.minutes) && void 0 !== aK ? aK : "dropoff" === (null === (AK = pK.problem) || void 0 === AK ? void 0 : AK.kind) ? pK.problem.minute : Aw.n,
+                   QK = KK.percents[rK],
+                   WK = RP(KK.days, pK.dailyPlays);
+                 return void 0 === QK || rK < 1 || null === WK ? null : {
+                   measure: null === VK || null === VK.after ? {
```

#### 1138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14444` → after: `L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14444) · [Before (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14444)

```diff
-                     minutes: Zh
+                     minutes: rK
```

#### 1139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14447-L14448` → after: `L14447-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14447-L14448) · [Before (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14447-L14448)

```diff
-                     minutes: Zh,
-                     after: vh.after
+                     minutes: rK,
+                     after: VK.after
```

#### 1140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14450-L14452` → after: `L14450-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14450-L14452) · [Before (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14450-L14452)

```diff
-                   now: Math.round(Rh),
-                   helped: ZK(Rh, null !== (Oh = hh.typicalPercents[Zh]) && void 0 !== Oh ? Oh : null),
-                   wait: nh
+                   now: Math.round(QK),
+                   helped: VP(QK, null !== (XK = KK.typicalPercents[rK]) && void 0 !== XK ? XK : null),
+                   wait: WK
```

#### 1141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14456-L14461` → after: `L14456-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14456-L14461) · [Before (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14456-L14461)

```diff
-                 const hh = kK(xh.flowSteps, Bh, xh.problem);
-                 if (null === hh || hh.fromPlayers < GX) return null;
-                 const bh = function(hh, bh, Bh) {
-                     const xh = Math.max(bh.fromPlayers, ...hh.filter((hh => hh.group === bh.group)).map((hh => hh.fromPlayers)));
-                     return null === Bh || Bh <= 0 || xh <= Bh ? {
-                       players: bh.fromPlayers,
+                 const KK = aP(pK.flowSteps, iK, pK.problem);
+                 if (null === KK || KK.fromPlayers < zc) return null;
+                 const wK = function(KK, wK, iK) {
+                     const pK = Math.max(wK.fromPlayers, ...KK.filter((KK => KK.group === wK.group)).map((KK => KK.fromPlayers)));
+                     return null === iK || iK <= 0 || pK <= iK ? {
+                       players: wK.fromPlayers,
```

#### 1142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14464` → after: `L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14464) · [Before (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14464)

```diff
-                       players: bh.fromPlayers * Bh / xh,
+                       players: wK.fromPlayers * iK / pK,
```

#### 1143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14467-L14469` → after: `L14467-L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14467-L14469) · [Before (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14467-L14469)

```diff
-                   }(xh.flowSteps, hh, xh.weeklyPlayers),
-                   Vh = bh.isScaled && bh.players < 100 ? Math.round(bh.players) : OK(bh.players),
-                   kh = {
+                   }(pK.flowSteps, KK, pK.weeklyPlayers),
+                   aK = wK.isScaled && wK.players < 100 ? Math.round(wK.players) : AP(wK.players),
+                   AK = {
```

#### 1144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14471-L14472` → after: `L14471-L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14471-L14472) · [Before (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14471-L14472)

```diff
-                     days: MX,
-                     count: Vh,
+                     days: kc,
+                     count: aK,
```

#### 1145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14478-L14480` → after: `L14478-L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14478-L14480) · [Before (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14478-L14480)

```diff
-                     from: hh.from,
-                     to: hh.to,
-                     isOrLater: hh.isOrLater
+                     from: KK.from,
+                     to: KK.to,
+                     isOrLater: KK.isOrLater
```

#### 1146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14482-L14484` → after: `L14482-L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14482-L14484) · [Before (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14482-L14484)

```diff
-                   now: Math.round(hh.share),
-                   helped: ZK(hh.share, LK(xh.flowSteps, hh)),
-                   wait: kh
+                   now: Math.round(KK.share),
+                   helped: VP(KK.share, HP(pK.flowSteps, KK)),
+                   wait: AK
```

#### 1147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14488-L14492` → after: `L14488-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14488-L14492) · [Before (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14488-L14492)

```diff
-                 const hh = kK(xh.progressSteps, Bh, xh.problem);
-                 if (null === hh || hh.fromPlayers < GX) return null;
-                 const bh = ZK(hh.share, LK(xh.progressSteps, hh)),
-                   Vh = null !== xh.weeklyPlayers ? 2 * xh.weeklyPlayers / MX : null === xh.dailyPlays ? 1 / 0 : 2 * xh.dailyPlays,
-                   kh = OK(Math.max(eX, Math.min(.1 * hh.fromPlayers, Vh)));
+                 const KK = aP(pK.progressSteps, iK, pK.problem);
+                 if (null === KK || KK.fromPlayers < zc) return null;
+                 const wK = VP(KK.share, HP(pK.progressSteps, KK)),
+                   aK = null !== pK.weeklyPlayers ? 2 * pK.weeklyPlayers / kc : null === pK.dailyPlays ? 1 / 0 : 2 * pK.dailyPlays,
+                   AK = AP(Math.max(yc, Math.min(.1 * KK.fromPlayers, aK)));
```

#### 1148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14496-L14499` → after: `L14496-L14499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14496-L14499) · [Before (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14496-L14499)

```diff
-                     from: hh.from,
-                     to: hh.to,
-                     fromPlayers: hh.fromPlayers,
-                     toPlayers: hh.toPlayers
+                     from: KK.from,
+                     to: KK.to,
+                     fromPlayers: KK.fromPlayers,
+                     toPlayers: KK.toPlayers
```

#### 1149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14501-L14503` → after: `L14501-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14501-L14503) · [Before (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14501-L14503)

```diff
-                   selection: hh.selection,
-                   now: Math.round(hh.share),
-                   helped: bh,
+                   selection: KK.selection,
+                   now: Math.round(KK.share),
+                   helped: wK,
```

#### 1150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14506-L14510` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14506-L14510) · [Before (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14506-L14510)

```diff
-                     at: hh.from,
-                     players: hh.fromPlayers + kh,
-                     more: kh,
-                     helpedAt: hh.to,
-                     helpedPlayers: QK(hh.toPlayers, bh, kh)
+                     at: KK.from,
+                     players: KK.fromPlayers + AK,
+                     more: AK,
+                     helpedAt: KK.to,
+                     helpedPlayers: LP(KK.toPlayers, wK, AK)
```

#### 1151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14515-L14520` → after: `L14515-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14515-L14520) · [Before (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14515-L14520)

```diff
-                 var vh;
-                 const hh = xh.playsPerDay,
-                   bh = KK(xh.dailySeries.plays),
-                   Bh = mK(xh.dailyPlays, bh);
-                 if (null === hh || null === Bh) return null;
-                 const Vh = Math.max(RK(hh.now, hh.typical, 1), hh.now + (null !== (vh = null === bh || void 0 === bh ? void 0 : bh.averageMargin) && void 0 !== vh ? vh : 0));
+                 var VK;
+                 const KK = pK.playsPerDay,
+                   wK = cP(pK.dailySeries.plays),
+                   iK = PP(pK.dailyPlays, wK);
+                 if (null === KK || null === iK) return null;
+                 const aK = Math.max(rP(KK.now, KK.typical, 1), KK.now + (null !== (VK = null === wK || void 0 === wK ? void 0 : wK.averageMargin) && void 0 !== VK ? VK : 0));
```

#### 1152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14525-L14528` → after: `L14525-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14525-L14528) · [Before (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14525-L14528)

```diff
-                   now: Math.round(hh.now),
-                   helped: Vh < 1e3 ? Math.round(Vh) : Number(Vh.toPrecision(3)),
-                   wait: "days" === Bh.kind && null !== Bh.swing ? {
-                     ...Bh,
+                   now: Math.round(KK.now),
+                   helped: aK < 1e3 ? Math.round(aK) : Number(aK.toPrecision(3)),
+                   wait: "days" === iK.kind && null !== iK.swing ? {
+                     ...iK,
```

#### 1153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14530-L14531` → after: `L14530-L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14530-L14531) · [Before (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14530-L14531)

```diff
-                       low: vK(Bh.swing.low),
-                       high: vK(Bh.swing.high)
+                       low: XP(iK.swing.low),
+                       high: XP(iK.swing.high)
```

#### 1154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14533` → after: `L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14533) · [Before (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14533)

```diff
-                   } : Bh
+                   } : iK
```

#### 1155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14537-L14542` → after: `L14537-L14542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14537-L14542) · [Before (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14537-L14542)

```diff
-                 var Zh;
-                 const hh = xh.averageSessionMinutes,
-                   bh = KK(xh.dailySeries.sessionMinutes),
-                   Bh = mK(xh.dailyPlays, bh);
-                 if (null === hh || null === Bh) return null;
-                 const Vh = hh => Math.round(10 * hh) / 10;
+                 var rK;
+                 const KK = pK.averageSessionMinutes,
+                   wK = cP(pK.dailySeries.sessionMinutes),
+                   iK = PP(pK.dailyPlays, wK);
+                 if (null === KK || null === iK) return null;
+                 const aK = KK => Math.round(10 * KK) / 10;
```

#### 1156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14547-L14550` → after: `L14547-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14547-L14550) · [Before (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14547-L14550)

```diff
-                   now: Vh(hh.now),
-                   helped: Vh(Math.max(RK(hh.now, hh.typical, .1), hh.now + (null !== (Zh = null === bh || void 0 === bh ? void 0 : bh.averageMargin) && void 0 !== Zh ? Zh : 0))),
-                   wait: "days" === Bh.kind && null !== Bh.swing ? {
-                     ...Bh,
+                   now: aK(KK.now),
+                   helped: aK(Math.max(rP(KK.now, KK.typical, .1), KK.now + (null !== (rK = null === wK || void 0 === wK ? void 0 : wK.averageMargin) && void 0 !== rK ? rK : 0))),
+                   wait: "days" === iK.kind && null !== iK.swing ? {
+                     ...iK,
```

#### 1157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14552-L14553` → after: `L14552-L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14552-L14553) · [Before (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14552-L14553)

```diff
-                       low: Vh(Bh.swing.low),
-                       high: Vh(Bh.swing.high)
+                       low: aK(iK.swing.low),
+                       high: aK(iK.swing.high)
```

#### 1158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14555` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14555) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14555)

```diff
-                   } : Bh
+                   } : iK
```

#### 1159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14559-L14562` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14559-L14562) · [Before (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14559-L14562)

```diff
-                 const hh = xh.sessionsPerPlayer,
-                   bh = null === hh ? null : XK(hh.days, xh.dailyPlays);
-                 if (null === hh || null === bh) return null;
-                 const Bh = hh => Math.round(100 * hh) / 100;
+                 const KK = pK.sessionsPerPlayer,
+                   wK = null === KK ? null : RP(KK.days, pK.dailyPlays);
+                 if (null === KK || null === wK) return null;
+                 const iK = KK => Math.round(100 * KK) / 100;
```

#### 1160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14566` → after: `L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14566) · [Before (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14566)

```diff
-                     days: hh.days
+                     days: KK.days
```

#### 1161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14568-L14570` → after: `L14568-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14568-L14570) · [Before (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14568-L14570)

```diff
-                   now: Bh(hh.now),
-                   helped: Bh(hh.now + Math.max(.05, null === hh.typical ? 0 : (hh.typical - hh.now) * PX)),
-                   wait: bh
+                   now: iK(KK.now),
+                   helped: iK(KK.now + Math.max(.05, null === KK.typical ? 0 : (KK.typical - KK.now) * mc)),
+                   wait: wK
```

#### 1162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14576-L14580` → after: `L14576-L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14576-L14580) · [Before (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14576-L14580)

```diff
-           }(vh, hh, [null !== (Vh = hh.title) && void 0 !== Vh ? Vh : "", ...xK(hh), null !== (kh = hh.target) && void 0 !== kh ? kh : ""].join("\n"), bh);
-           if (null === Zh) return null;
-           const Rh = iK(hh, Bh, vh, Zh.now);
-           let nh = null === Rh ? Zh.helped : Math.min(Zh.helped, Rh);
-           if (null !== Rh && Rh - nh < (nh - Zh.now) / 2 && (nh = Rh), nh <= Zh.now) return null;
+           }(VK, KK, [null !== (aK = KK.title) && void 0 !== aK ? aK : "", ...iP(KK), null !== (AK = KK.target) && void 0 !== AK ? AK : ""].join("\n"), wK);
+           if (null === rK) return null;
+           const QK = gP(KK, iK, VK, rK.now);
+           let WK = null === QK ? rK.helped : Math.min(rK.helped, QK);
+           if (null !== QK && QK - WK < (WK - rK.now) / 2 && (WK = QK), WK <= rK.now) return null;
```

#### 1163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14582-L14586` → after: `L14582-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14582-L14586) · [Before (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14582-L14586)

```diff
-             measure: oh
-           } = Zh, Wh = "players" === Zh.wait.kind && "progressStep" === oh.kind ? {
-             ...Zh.wait,
-             helpedPlayers: QK(oh.toPlayers, nh, Zh.wait.more)
-           } : Zh.wait;
+             measure: UK
+           } = rK, vK = "players" === rK.wait.kind && "progressStep" === UK.kind ? {
+             ...rK.wait,
+             helpedPlayers: LP(UK.toPlayers, WK, rK.wait.more)
+           } : rK.wait;
```

#### 1164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14588-L14594` → after: `L14588-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14588-L14594) · [Before (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14588-L14594)

```diff
-             statKey: vh,
-             ...Zh,
-             selection: null !== (Oh = Zh.selection) && void 0 !== Oh ? Oh : null,
-             helped: nh,
-             goal: Rh,
-             wait: Wh,
-             undo: wK(hh.code, xh)
+             statKey: VK,
+             ...rK,
+             selection: null !== (XK = rK.selection) && void 0 !== XK ? XK : null,
+             helped: WK,
+             goal: QK,
+             wait: vK,
+             undo: uP(KK.code, pK)
```

#### 1165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14598-L14599` → after: `L14598-L14599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14598-L14599) · [Before (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14598-L14599)

```diff
-         function QK(hh, bh, Bh) {
-           return Math.round(hh + bh / 100 * Bh)
+         function LP(KK, wK, iK) {
+           return Math.round(KK + wK / 100 * iK)
```

#### 1166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14602-L14608` → after: `L14602-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14602-L14608) · [Before (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14602-L14608)

```diff
-         function LK(hh, bh) {
-           return function(hh) {
-             if (0 === hh.length) return null;
-             const bh = [...hh].sort(((hh, bh) => hh - bh)),
-               Bh = Math.floor(bh.length / 2);
-             return bh.length % 2 === 1 ? bh[Bh] : (bh[Bh - 1] + bh[Bh]) / 2
-           }(hh.filter((hh => hh !== bh && hh.group === bh.group && !hh.isBranch && hh.fromPlayers >= GX)).map((hh => hh.share)))
+         function HP(KK, wK) {
+           return function(KK) {
+             if (0 === KK.length) return null;
+             const wK = [...KK].sort(((KK, wK) => KK - wK)),
+               iK = Math.floor(wK.length / 2);
+             return wK.length % 2 === 1 ? wK[iK] : (wK[iK - 1] + wK[iK]) / 2
+           }(KK.filter((KK => KK !== wK && KK.group === wK.group && !KK.isBranch && KK.fromPlayers >= zc)).map((KK => KK.share)))
```

#### 1167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14611-L14612` → after: `L14611-L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14611-L14612) · [Before (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14611-L14612)

```diff
-         function pK(hh) {
-           return hh.toLocaleString("en-US", {
+         function hP(KK) {
+           return KK.toLocaleString("en-US", {
```

#### 1168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14617-L14618` → after: `L14617-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14617-L14618) · [Before (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14617-L14618)

```diff
-         function dK(hh, bh) {
-           return 1 === hh ? bh("last 1 minute or more") : `${bh("last")} ${hh} ${bh("minutes or more")}`
+         function NP(KK, wK) {
+           return 1 === KK ? wK("last 1 minute or more") : `${wK("last")} ${KK} ${wK("minutes or more")}`
```

#### 1169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14621) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14621)

```diff
-         function IK(hh) {
+         function bP(KK) {
```

#### 1170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14623-L14624` → after: `L14623-L14624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14623-L14624) · [Before (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14623-L14624)

```diff
-             stat: hh.statKey,
-             selection: hh.selection
+             stat: KK.statKey,
+             selection: KK.selection
```

#### 1171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14628)

```diff
-         function JK(hh, bh) {
+         function CP(KK, wK) {
```

#### 1172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14630-L14635` → after: `L14630-L14635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14630-L14635) · [Before (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14630-L14635)

```diff
-             measure: Bh,
-             now: xh,
-             wait: Vh
-           } = hh, kh = "players" === Vh.kind || 7 === Vh.days ? bh("in a week") : `${bh("in")} ${Vh.days} ${bh("days")}`;
-           let Oh;
-           switch (Bh.kind) {
+             measure: iK,
+             now: pK,
+             wait: aK
+           } = KK, AK = "players" === aK.kind || 7 === aK.days ? wK("in a week") : `${wK("in")} ${aK.days} ${wK("days")}`;
+           let XK;
+           switch (iK.kind) {
```

#### 1173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14637` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14637) · [Before (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14637)

```diff
-               Oh = [`${bh("if more than")} ${xh} ${bh("in 100")} ${bh("sessions")} ${dK(Bh.minutes,bh)}`];
+               XK = [`${wK("if more than")} ${pK} ${wK("in 100")} ${wK("sessions")} ${NP(iK.minutes,wK)}`];
```

#### 1174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14640-L14644` → after: `L14640-L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14640-L14644) · [Before (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14640-L14644)

```diff
-               Oh = [`${bh("if more players at")} `, {
-                 code: Bh.from
-               }, ` ${bh("reach")} `, {
-                 code: Bh.to
-               }, Bh.isOrLater ? ` ${bh("or a later one")}` : "", ` ${bh("than now")} (${xh} ${bh("in 100")})`];
+               XK = [`${wK("if more players at")} `, {
+                 code: iK.from
+               }, ` ${wK("reach")} `, {
+                 code: iK.to
+               }, iK.isOrLater ? ` ${wK("or a later one")}` : "", ` ${wK("than now")} (${pK} ${wK("in 100")})`];
```

#### 1175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14647` → after: `L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14647) · [Before (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14647)

```diff
-               Oh = [`${bh("if more players at")} ${Bh.from} ${bh("reach")} ${Bh.to} ${bh("than now")} (${xh} ${bh("in 100")})`];
+               XK = [`${wK("if more players at")} ${iK.from} ${wK("reach")} ${iK.to} ${wK("than now")} (${pK} ${wK("in 100")})`];
```

#### 1176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14650` → after: `L14650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14650) · [Before (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14650)

```diff
-               Oh = [bh("if most days have more plays than now")];
+               XK = [wK("if most days have more plays than now")];
```

#### 1177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14653` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14653) · [Before (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14653)

```diff
-               Oh = [`${bh("if sessions last longer than now")} (${pK(xh)} ${bh("minutes")})`];
+               XK = [`${wK("if sessions last longer than now")} (${hP(pK)} ${wK("minutes")})`];
```

#### 1178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14656-L14679` → after: `L14656-L14679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14656-L14679) · [Before (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14656-L14679)

```diff
-               Oh = [bh("if players come back more often than now")]
-           }
-           return [`${bh("Check")} `, IK(hh), ` ${kh}: `, ...Oh, `, ${bh("it helped")}.`]
-         }
-         const SK = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           aK = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           NK = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function gK(hh) {
-           return SK.test(hh) || aK.test(hh) && !NK.test(hh)
-         }
- 
-         function FK(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Bh = hh.steps.filter((hh => gK(hh.text))),
-             xh = new Set(bh ? Bh.slice(1) : Bh);
- ... (8 more removed lines; see GitHub link above)
+               XK = [wK("if players come back more often than now")]
+           }
+           return [`${wK("Check")} `, bP(KK), ` ${AK}: `, ...XK, `, ${wK("it helped")}.`]
+         }
+         const DP = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           JP = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           MP = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function OP(KK) {
+           return DP.test(KK) || JP.test(KK) && !MP.test(KK)
+         }
+ 
+         function dP(KK) {
+           let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const iK = KK.steps.filter((KK => OP(KK.text))),
+             pK = new Set(wK ? iK.slice(1) : iK);
+ ... (8 more added lines; see GitHub link above)
```

#### 1179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14683-L14723` → after: `L14683-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14683-L14723) · [Before (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14683-L14723)

```diff
-             ...hh,
-             blocks: kh,
-             steps: hh.steps.filter(Vh)
-           }
-         }
-         const sK = AZ,
-           qK = 10,
-           zK = 3,
-           cK = 8,
-           DK = /tutorial|onboarding/i,
-           jK = /event|flow|heatmap|order players/i,
-           eK = .15,
-           GK = .1,
-           yK = 3,
-           PK = .25,
-           rK = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...KK,
+             blocks: AK,
+             steps: KK.steps.filter(aK)
+           }
+         }
+         const fP = Br,
+           eP = 10,
+           oP = 3,
+           FP = 8,
+           ZP = /tutorial|onboarding/i,
+           xP = /event|flow|heatmap|order players/i,
+           yP = .15,
+           zP = .1,
+           SP = 3,
+           mP = .25,
+           TP = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14725` → after: `L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14725) · [Before (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14725)

```diff
-               Vh = (hh, bh) => {
+               aK = (KK, wK) => {
```

#### 1181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14727-L14731` → after: `L14727-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14727-L14731) · [Before (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14727-L14731)

```diff
-                   from: hm(hh.from),
-                   to: hm(hh.to),
-                   isOrLater: hh.isOrLater,
-                   fromPlayers: hh.fromPlayers,
-                   lost: hh.lost,
+                   from: BP(KK.from),
+                   to: BP(KK.to),
+                   isOrLater: KK.isOrLater,
+                   fromPlayers: KK.fromPlayers,
+                   lost: KK.lost,
```

#### 1182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14735-L14737` → after: `L14735-L14737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14735-L14737) · [Before (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14735-L14737)

```diff
-                   share: hh.share,
-                   players: (Bh = hh.fromPlayers, Oh > 0 ? Math.min(Bh, Oh) : Bh),
-                   later: bh
+                   share: KK.share,
+                   players: (iK = KK.fromPlayers, XK > 0 ? Math.min(iK, XK) : iK),
+                   later: wK
```

#### 1183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14739` → after: `L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14739) · [Before (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14739)

```diff
-                 var Bh
+                 var iK
```

#### 1184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14741-L14748` → after: `L14741-L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14741-L14748) · [Before (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14741-L14748)

```diff
-               vh = [kh.step, kh.mostLost, hh.lowestShare].filter((hh => null !== hh && xh.includes(hh)));
-             return [...new Set(vh)].map((bh => {
-               const Bh = function(hh, bh) {
-                   const Bh = new Set([bh]),
-                     xh = [bh];
-                   for (; xh.length > 0;) {
-                     const bh = xh.shift();
-                     for (const Vh of hh) Vh.from !== bh || Bh.has(Vh.to) || (Bh.add(Vh.to), xh.push(Vh.to))
+               VK = [AK.step, AK.mostLost, KK.lowestShare].filter((KK => null !== KK && pK.includes(KK)));
+             return [...new Set(VK)].map((wK => {
+               const iK = function(KK, wK) {
+                   const iK = new Set([wK]),
+                     pK = [wK];
+                   for (; pK.length > 0;) {
+                     const wK = pK.shift();
+                     for (const aK of KK) aK.from !== wK || iK.has(aK.to) || (iK.add(aK.to), pK.push(aK.to))
```

#### 1185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14750-L14753` → after: `L14750-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14750-L14753) · [Before (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14750-L14753)

```diff
-                   return Bh
-                 }(hh.steps, bh.to),
-                 kh = xh.filter((hh => hh !== bh && Bh.has(hh.from)));
-               return Vh(bh, kh.map((hh => Vh(hh, []))))
+                   return iK
+                 }(KK.steps, wK.to),
+                 AK = pK.filter((KK => KK !== wK && iK.has(KK.from)));
+               return aK(wK, AK.map((KK => aK(KK, []))))
```

#### 1186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14756` → after: `L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14756) · [Before (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14756)

```diff
-           if ("progressStep" === (null === kh || void 0 === kh ? void 0 : kh.kind)) {
+           if ("progressStep" === (null === AK || void 0 === AK ? void 0 : AK.kind)) {
```

#### 1187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14758-L14764` → after: `L14758-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14758-L14764) · [Before (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14758-L14764)

```diff
-               progression: hh
-             } = kh, bh = hh.values[0].players, Bh = hh.steps.filter((hh => hh.from.players >= bh * GK)), xh = (Bh, xh) => ({
-               from: uK(hh.eventType, Bh.from.value),
-               to: uK(hh.eventType, Bh.to.value),
-               isOrLater: Bh.reached > Bh.to.players,
-               fromPlayers: Bh.from.players,
-               lost: Bh.lost,
+               progression: KK
+             } = AK, wK = KK.values[0].players, iK = KK.steps.filter((KK => KK.from.players >= wK * zP)), pK = (iK, pK) => ({
+               from: nP(KK.eventType, iK.from.value),
+               to: nP(KK.eventType, iK.to.value),
+               isOrLater: iK.reached > iK.to.players,
+               fromPlayers: iK.from.players,
+               lost: iK.lost,
```

#### 1188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14768-L14769` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14768-L14769) · [Before (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14768-L14769)

```diff
-                 gameCategory: hh.gameCategory,
-                 eventType: hh.eventType,
+                 gameCategory: KK.gameCategory,
+                 eventType: KK.eventType,
```

#### 1189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14772-L14776)

```diff
-               share: Bh.share,
-               players: Bh.from.players * Math.min(1, bh > 0 && Oh > 0 ? Oh / bh : 1),
-               later: xh
-             }), Vh = [kh.step, kh.mostLost, hh.lowestShare].filter((hh => null !== hh && Bh.includes(hh)));
-             return [...new Set(Vh)].map((hh => xh(hh, Bh.slice(Bh.indexOf(hh) + 1).map((hh => xh(hh, []))))))
+               share: iK.share,
+               players: iK.from.players * Math.min(1, wK > 0 && XK > 0 ? XK / wK : 1),
+               later: pK
+             }), aK = [AK.step, AK.mostLost, KK.lowestShare].filter((KK => null !== KK && iK.includes(KK)));
+             return [...new Set(aK)].map((KK => pK(KK, iK.slice(iK.indexOf(KK) + 1).map((KK => pK(KK, []))))))
```

#### 1190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14781-L14798` → after: `L14781-L14798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14781-L14798) · [Before (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14781-L14798)

```diff
-         function Bm(hh, bh) {
-           const Bh = (0, mZ.o)(hh);
-           return Bh.startsWith(`${bh}: `) ? Bh.slice(bh.length + 2) : null
-         }
- 
-         function xm(hh, bh) {
-           var Bh, xh;
-           const Vh = function(hh) {
-             var bh, Bh, xh, Vh;
-             const kh = null !== (bh = null === (Bh = hh.playerTotals) || void 0 === Bh ? void 0 : Bh.playerTotals) && void 0 !== bh ? bh : {},
-               Oh = null !== (xh = null === (Vh = hh.flow) || void 0 === Vh ? void 0 : Vh.edges) && void 0 !== xh ? xh : [];
-             let vh = null;
-             return (0, mZ.e)(kh, ((bh, Bh, xh) => {
-               var Vh;
-               const kh = null === (Vh = hh.worldCode) || void 0 === Vh ? void 0 : Vh.events.find((hh => hh.isLiteralType && hh.eventType === Bh));
-               if (!DK.test(Bh) || void 0 === kh || null !== kh.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function wu(KK, wK) {
+           const iK = (0, gr.l)(KK);
+           return iK.startsWith(`${wK}: `) ? iK.slice(wK.length + 2) : null
+         }
+ 
+         function iu(KK, wK) {
+           var iK, pK;
+           const aK = function(KK) {
+             var wK, iK, pK, aK;
+             const AK = null !== (wK = null === (iK = KK.playerTotals) || void 0 === iK ? void 0 : iK.playerTotals) && void 0 !== wK ? wK : {},
+               XK = null !== (pK = null === (aK = KK.flow) || void 0 === aK ? void 0 : aK.edges) && void 0 !== pK ? pK : [];
+             let VK = null;
+             return (0, gr.c)(AK, ((wK, iK, pK) => {
+               var aK;
+               const AK = null === (aK = KK.worldCode) || void 0 === aK ? void 0 : aK.events.find((KK => KK.isLiteralType && KK.eventType === iK));
+               if (!ZP.test(iK) || void 0 === AK || null !== AK.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14800-L14801` → after: `L14800-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14800-L14801) · [Before (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14800-L14801)

```diff
-                     value: bh,
-                     players: Bh
+                     value: wK,
+                     players: iK
```

#### 1192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14803-L14804` → after: `L14803-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14803-L14804) · [Before (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14803-L14804)

```diff
-                 })).sort(((hh, bh) => bh.players - hh.players)),
-                 Rh = new Map(Zh.map(((hh, bh) => {
+                 })).sort(((KK, wK) => wK.players - KK.players)),
+                 QK = new Map(rK.map(((KK, wK) => {
```

#### 1193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14806-L14808` → after: `L14806-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14806-L14808) · [Before (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14806-L14808)

```diff
-                     value: Bh
-                   } = hh;
-                   return [Bh, bh]
+                     value: iK
+                   } = KK;
+                   return [iK, wK]
```

#### 1194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14810` → after: `L14810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14810) · [Before (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14810)

```diff
-                 nh = Zh.every((hh => {
+                 WK = rK.every((KK => {
```

#### 1195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14812-L14814` → after: `L14812-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14812-L14814) · [Before (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14812-L14814)

```diff
-                     value: bh
-                   } = hh;
-                   return kh.values.includes(bh)
+                     value: wK
+                   } = KK;
+                   return AK.values.includes(wK)
```

#### 1196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14816)

```diff
-                 oh = Zh.slice(1).every(((hh, bh) => {
+                 UK = rK.slice(1).every(((KK, wK) => {
```

#### 1197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14818-L14820` → after: `L14818-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14818-L14820) · [Before (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14818-L14820)

```diff
-                     players: Bh
-                   } = hh;
-                   return Bh < Zh[bh].players
+                     players: iK
+                   } = KK;
+                   return iK < rK[wK].players
```

#### 1198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14822-L14826` → after: `L14822-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14822-L14826) · [Before (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14822-L14826)

```diff
-                 Wh = Oh.some((hh => {
-                   var bh, xh;
-                   const Vh = Rh.get(null !== (bh = Bm(hh.from, Bh)) && void 0 !== bh ? bh : ""),
-                     kh = Rh.get(null !== (xh = Bm(hh.to, Bh)) && void 0 !== xh ? xh : "");
-                   return void 0 !== Vh && void 0 !== kh && Vh > kh
+                 vK = XK.some((KK => {
+                   var wK, pK;
+                   const aK = QK.get(null !== (wK = wu(KK.from, iK)) && void 0 !== wK ? wK : ""),
+                     AK = QK.get(null !== (pK = wu(KK.to, iK)) && void 0 !== pK ? pK : "");
+                   return void 0 !== aK && void 0 !== AK && aK > AK
```

#### 1199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14828-L14832` → after: `L14828-L14832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14828-L14832) · [Before (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14828-L14832)

```diff
-                 Th = null === vh || Zh[0].players > vh.values[0].players;
-               Zh.length >= zK && nh && oh && !Wh && Th && (vh = {
-                 gameCategory: bh,
-                 eventType: Bh,
-                 values: Zh
+                 sK = null === VK || rK[0].players > VK.values[0].players;
+               rK.length >= oP && WK && UK && !vK && sK && (VK = {
+                 gameCategory: wK,
+                 eventType: iK,
+                 values: rK
```

#### 1200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14834-L14837` → after: `L14834-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14834-L14837) · [Before (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14834-L14837)

```diff
-             })), vh
-           }(hh);
-           if (null === Vh) return [];
-           const kh = null !== (Bh = null === (xh = hh.stats) || void 0 === xh ? void 0 : xh.rankingWindow.uniquePlayers) && void 0 !== Bh ? Bh : 0,
+             })), VK
+           }(KK);
+           if (null === aK) return [];
+           const AK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0,
```

#### 1201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14839-L14845` → after: `L14839-L14845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14839-L14845) · [Before (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14839-L14845)

```diff
-               values: Oh,
-               eventType: vh
-             } = Vh,
-             Zh = Oh[0].players,
-             Rh = {
-               gameCategory: Vh.gameCategory,
-               eventType: vh,
+               values: XK,
+               eventType: VK
+             } = aK,
+             rK = XK[0].players,
+             QK = {
+               gameCategory: aK.gameCategory,
+               eventType: VK,
```

#### 1202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14848-L14853` → after: `L14848-L14853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14848-L14853) · [Before (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14848-L14853)

```diff
-             nh = Oh.slice(1).flatMap(((hh, Bh) => {
-               const xh = Oh[Bh];
-               return xh.players >= bh && xh.players >= Zh * GK ? [{
-                 from: xh,
-                 to: hh,
-                 lost: xh.players - hh.players
+             WK = XK.slice(1).flatMap(((KK, iK) => {
+               const pK = XK[iK];
+               return pK.players >= wK && pK.players >= rK * zP ? [{
+                 from: pK,
+                 to: KK,
+                 lost: pK.players - KK.players
```

#### 1203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14856-L14858` → after: `L14856-L14858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14856-L14858) · [Before (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14856-L14858)

```diff
-             oh = (hh, bh) => ({
-               from: hh.from.value,
-               to: hh.to.value,
+             UK = (KK, wK) => ({
+               from: KK.from.value,
+               to: KK.to.value,
```

#### 1204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14860-L14861` → after: `L14860-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14860-L14861) · [Before (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14860-L14861)

```diff
-               fromPlayers: hh.from.players,
-               lost: hh.lost,
+               fromPlayers: KK.from.players,
+               lost: KK.lost,
```

#### 1205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14864-L14868` → after: `L14864-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14864-L14868) · [Before (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14864-L14868)

```diff
-               selection: Rh,
-               group: vh,
-               share: hh.to.players / hh.from.players,
-               players: hh.from.players * Math.min(1, Zh > 0 && kh > 0 ? kh / Zh : 1),
-               later: bh
+               selection: QK,
+               group: VK,
+               share: KK.to.players / KK.from.players,
+               players: KK.from.players * Math.min(1, rK > 0 && AK > 0 ? AK / rK : 1),
+               later: wK
```

#### 1206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14870-L14875` → after: `L14870-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14870-L14875) · [Before (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14870-L14875)

```diff
-             Wh = [...nh].sort(((hh, bh) => bh.lost - hh.lost))[0],
-             Th = [...nh].sort(((hh, bh) => hh.to.players / hh.from.players - bh.to.players / bh.from.players))[0];
-           return [...new Set([Wh, Th])].flatMap((hh => {
-             if (void 0 === hh) return [];
-             const bh = nh.slice(nh.indexOf(hh) + 1).map((hh => oh(hh, [])));
-             return [oh(hh, bh)]
+             vK = [...WK].sort(((KK, wK) => wK.lost - KK.lost))[0],
+             sK = [...WK].sort(((KK, wK) => KK.to.players / KK.from.players - wK.to.players / wK.from.players))[0];
+           return [...new Set([vK, sK])].flatMap((KK => {
+             if (void 0 === KK) return [];
+             const wK = WK.slice(WK.indexOf(KK) + 1).map((KK => UK(KK, [])));
+             return [UK(KK, wK)]
```

#### 1207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14879` → after: `L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14879) · [Before (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14879)

```diff
-         function Vm(hh, bh) {
+         function pu(KK, wK) {
```

#### 1208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14881-L14887` → after: `L14881-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14881-L14887) · [Before (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14881-L14887)

```diff
-             share: Bh,
-             players: xh,
-             later: Vh,
-             ...kh
-           } = hh, Oh = 1 - Bh - eK;
-           return Oh > 0 && xh >= bh && kh.fromPlayers >= bh ? {
-             ...kh,
+             share: iK,
+             players: pK,
+             later: aK,
+             ...AK
+           } = KK, XK = 1 - iK - yP;
+           return XK > 0 && pK >= wK && AK.fromPlayers >= wK ? {
+             ...AK,
```

#### 1209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14889) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14889)

```diff
-             score: Oh * xh
+             score: XK * pK
```

#### 1210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14893-L14898` → after: `L14893-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14893-L14898) · [Before (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14893-L14898)

```diff
-         function km(hh, bh, Bh, xh, Vh, kh) {
-           if (Bh.length < zK || Bh[0].players < xh) return null;
-           const Oh = Bh.slice(1).flatMap(((hh, bh) => {
-             const kh = Bh[bh],
-               Oh = Vh > 0 ? Math.min(kh.players, Vh) : kh.players;
-             return kh.players >= xh ? [(1 - Math.min(1, hh.players / kh.players) - eK) * Oh] : []
+         function au(KK, wK, iK, pK, aK, AK) {
+           if (iK.length < oP || iK[0].players < pK) return null;
+           const XK = iK.slice(1).flatMap(((KK, wK) => {
+             const AK = iK[wK],
+               XK = aK > 0 ? Math.min(AK.players, aK) : AK.players;
+             return AK.players >= pK ? [(1 - Math.min(1, KK.players / AK.players) - yP) * XK] : []
```

#### 1211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14902-L14919` → after: `L14902-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14902-L14919) · [Before (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14902-L14919)

```diff
-             eventType: hh,
-             order: bh,
-             values: Bh.slice(0, cK),
-             hasMore: Bh.length > cK,
-             selection: kh,
-             score: (0, Rh.H)(Oh, 0)
-           }
-         }
- 
-         function Om(hh, bh, Bh) {
-           var xh, Vh, kh, Oh;
-           const vh = null !== (xh = null === (Vh = hh.stats) || void 0 === Vh ? void 0 : Vh.rankingWindow.uniquePlayers) && void 0 !== xh ? xh : 0,
-             Zh = null !== (kh = null === (Oh = bh.dropoff) || void 0 === Oh ? void 0 : Oh.mostAboveMedian) && void 0 !== kh ? kh : null;
-           if (null === Zh || vh < Bh) return null;
-           const Rh = XW(Zh);
-           if (null === Rh.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: KK,
+             order: wK,
+             values: iK.slice(0, FP),
+             hasMore: iK.length > FP,
+             selection: AK,
+             score: (0, QK.K)(XK, 0)
+           }
+         }
+ 
+         function Au(KK, wK, iK) {
+           var pK, aK, AK, XK;
+           const VK = null !== (pK = null === (aK = KK.stats) || void 0 === aK ? void 0 : aK.rankingWindow.uniquePlayers) && void 0 !== pK ? pK : 0,
+             rK = null !== (AK = null === (XK = wK.dropoff) || void 0 === XK ? void 0 : XK.mostAboveMedian) && void 0 !== AK ? AK : null;
+           if (null === rK || VK < iK) return null;
+           const QK = tv(rK);
+           if (null === QK.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14921-L14924` → after: `L14921-L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14921-L14924) · [Before (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14921-L14924)

```diff
-             minute: Rh.minute,
-             ended: Rh.endedPercent,
-             typicalEnded: Rh.medianEndedPercent,
-             score: nh / 100 * vh
+             minute: QK.minute,
+             ended: QK.endedPercent,
+             typicalEnded: QK.medianEndedPercent,
+             score: WK / 100 * VK
```

#### 1213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14928-L14929` → after: `L14928-L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14928-L14929) · [Before (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14928-L14929)

```diff
-         function Zm(hh, bh) {
-           const Bh = 1 === hh.events.filter((hh => hh.eventType === bh.eventType)).length;
+         function Xu(KK, wK) {
+           const iK = 1 === KK.events.filter((KK => KK.eventType === wK.eventType)).length;
```

#### 1214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14931-L14933` → after: `L14931-L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14931-L14933) · [Before (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14931-L14933)

```diff
-             gameCategory: hh.gameCategoryId,
-             eventType: bh.eventType,
-             eventValue: Bh ? null : bh.eventValue
+             gameCategory: KK.gameCategoryId,
+             eventType: wK.eventType,
+             eventValue: iK ? null : wK.eventValue
```

#### 1215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14937-L14941` → after: `L14937-L14941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14937-L14941) · [Before (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14937-L14941)

```diff
-         function Rm(hh, bh) {
-           var Bh, xh;
-           const Vh = null !== (Bh = null === (xh = hh.stats) || void 0 === xh ? void 0 : xh.rankingWindow.uniquePlayers) && void 0 !== Bh ? Bh : 0,
-             kh = [...hh.heatmaps].sort(((hh, bh) => bh.players.totalCount - hh.players.totalCount))[0];
-           if (void 0 === kh || Vh < bh) return null;
+         function Vu(KK, wK) {
+           var iK, pK;
+           const aK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0,
+             AK = [...KK.heatmaps].sort(((KK, wK) => wK.players.totalCount - KK.players.totalCount))[0];
+           if (void 0 === AK || aK < wK) return null;
```

#### 1216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14943-L14950` → after: `L14943-L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14943-L14950) · [Before (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14943-L14950)

```diff
-             areas: Oh,
-             total: vh
-           } = sT(kh.players), Zh = Oh[0];
-           if (void 0 === Zh || vh <= 0 || Zh.count / vh < PK) return null;
-           const Rh = hh => ({
-               x: hh.x,
-               z: hh.z,
-               y: hh.busiestY
+             areas: XK,
+             total: VK
+           } = os(AK.players), rK = XK[0];
+           if (void 0 === rK || VK <= 0 || rK.count / VK < mP) return null;
+           const QK = KK => ({
+               x: KK.x,
+               z: KK.z,
+               y: KK.busiestY
```

#### 1217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14952` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14952) · [Before (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14952)

```diff
-             nh = Zh.count / vh;
+             WK = rK.count / VK;
```

#### 1218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14955-L14960` → after: `L14955-L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14955-L14960) · [Before (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14955-L14960)

```diff
-             category: kh.gameCategoryId,
-             square: Rh(Zh),
-             share: nh,
-             next: Oh.slice(1, 1 + UK).filter((hh => hh.count / vh >= rK)).map((hh => ({
-               square: Rh(hh),
-               share: hh.count / vh
+             category: AK.gameCategoryId,
+             square: QK(rK),
+             share: WK,
+             next: XK.slice(1, 1 + GP).filter((KK => KK.count / VK >= TP)).map((KK => ({
+               square: QK(KK),
+               share: KK.count / VK
```

#### 1219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14963` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14963) · [Before (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14963)

```diff
-               gameCategory: kh.gameCategoryId,
+               gameCategory: AK.gameCategoryId,
```

#### 1220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14967-L14983` → after: `L14967-L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14967-L14983) · [Before (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14967-L14983)

```diff
-             score: (nh - PK) * Vh
-           }
-         }
-         const nm = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           om = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Wm(hh, bh) {
-           var Bh, xh, Vh, kh;
-           if (! function(hh) {
-               var bh, Bh, xh, Vh;
-               const kh = hh.worldCode;
-               return [...(null !== (bh = null === kh || void 0 === kh ? void 0 : kh.functions) && void 0 !== bh ? bh : []).map((hh => hh.name)), ...(null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.constants) && void 0 !== Bh ? Bh : []).map((hh => hh.name)), ...(null !== … [truncated]
-             }(hh)) return null;
-           const Oh = hh.heatmaps.some((hh => hh.players.totalCount > 0 || hh.events.some((hh => hh.heatmap.totalCount > 0)))),
-             vh = hh.missing.some((hh => jK.test(hh)));
-           if ((null !== (Bh = null === (xh = hh.flow) || void 0 === xh ? void 0 : xh.edges.length) && void 0 !== Bh ? Bh : 0) > 0 || bh.progressions.length > 0 || Oh || vh) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (WK - mP) * aK
+           }
+         }
+         const ru = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           Qu = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Wu(KK, wK) {
+           var iK, pK, aK, AK;
+           if (! function(KK) {
+               var wK, iK, pK, aK;
+               const AK = KK.worldCode;
+               return [...(null !== (wK = null === AK || void 0 === AK ? void 0 : AK.functions) && void 0 !== wK ? wK : []).map((KK => KK.name)), ...(null !== (iK = null === AK || void 0 === AK ? void 0 : AK.constants) && void 0 !== iK ? iK : []).map((KK => KK.name)), ...(null !== … [truncated]
+             }(KK)) return null;
+           const XK = KK.heatmaps.some((KK => KK.players.totalCount > 0 || KK.events.some((KK => KK.heatmap.totalCount > 0)))),
+             VK = KK.missing.some((KK => xP.test(KK)));
+           if ((null !== (iK = null === (pK = KK.flow) || void 0 === pK ? void 0 : pK.edges.length) && void 0 !== iK ? iK : 0) > 0 || wK.progressions.length > 0 || XK || VK) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14986` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14986) · [Before (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14986)

```diff
-             line: Eo(hh.worldCode, Zh),
+             line: kU(KK.worldCode, rK),
```

#### 1222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14991-L15004` → after: `L14991-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L14991-L15004) · [Before (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L14991-L15004)

```diff
-         function Tm(hh) {
-           var bh, Bh, xh, Vh;
-           const kh = QT(hh),
-             Oh = null !== (bh = null === (Bh = hh.stats) || void 0 === Bh ? void 0 : Bh.rankingWindow.uniquePlayers) && void 0 !== bh ? bh : 0,
-             vh = Oh >= qK && Oh < sK,
-             Zh = vh ? qK : sK,
-             Rh = function(hh, bh) {
-               return hh.flatMap((hh => {
-                 const Bh = Vm(hh, bh);
-                 if (null === Bh) return [];
-                 const xh = hh.later.map((hh => Vm(hh, bh))).filter((hh => null !== hh && hh.lost >= Bh.lost * MK)).sort(((hh, bh) => bh.lost - hh.lost))[0];
-                 return [void 0 === xh ? Bh : {
-                   ...Bh,
-                   next: xh
+         function Uu(KK) {
+           var wK, iK, pK, aK;
+           const AK = Hs(KK),
+             XK = null !== (wK = null === (iK = KK.stats) || void 0 === iK ? void 0 : iK.rankingWindow.uniquePlayers) && void 0 !== wK ? wK : 0,
+             VK = XK >= eP && XK < fP,
+             rK = VK ? eP : fP,
+             QK = function(KK, wK) {
+               return KK.flatMap((KK => {
+                 const iK = pu(KK, wK);
+                 if (null === iK) return [];
+                 const pK = KK.later.map((KK => pu(KK, wK))).filter((KK => null !== KK && KK.lost >= iK.lost * kP)).sort(((KK, wK) => wK.lost - KK.lost))[0];
+                 return [void 0 === pK ? iK : {
+                   ...iK,
+                   next: pK
```

#### 1223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15006-L15011` → after: `L15006-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15006-L15011) · [Before (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15006-L15011)

```diff
-               })).sort(((hh, bh) => bh.score - hh.score)).slice(0, AK)
-             }([...bm(hh, kh, Zh), ...xm(hh, Zh)], Zh),
-             nh = null !== (xh = vh ? function(hh, bh, Bh) {
-               var xh, Vh;
-               const kh = fW(null !== (xh = null === (Vh = hh.playerTotals) || void 0 === Vh ? void 0 : Vh.playerTotals) && void 0 !== xh ? xh : {}, bh)[0];
-               if (void 0 === kh) return null;
+               })).sort(((KK, wK) => wK.score - KK.score)).slice(0, EP)
+             }([...Ku(KK, AK, rK), ...iu(KK, rK)], rK),
+             WK = null !== (pK = VK ? function(KK, wK, iK) {
+               var pK, aK;
+               const AK = jv(null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {}, wK)[0];
+               if (void 0 === AK) return null;
```

#### 1224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15013-L15014)

```diff
-                 eventType: Oh
-               } = kh, vh = kh.values.map((hh => {
+                 eventType: XK
+               } = AK, VK = AK.values.map((KK => {
```

#### 1225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15016-L15018)

```diff
-                   value: bh,
-                   players: Bh
-                 } = hh;
+                   value: wK,
+                   players: iK
+                 } = KK;
```

#### 1226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15020-L15021)

```diff
-                   name: uK(Oh, bh),
-                   players: Bh
+                   name: nP(XK, wK),
+                   players: iK
```

#### 1227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15023-L15025` → after: `L15023-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15023-L15025) · [Before (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15023-L15025)

```diff
-               })), Zh = {
-                 gameCategory: kh.gameCategory,
-                 eventType: Oh,
+               })), rK = {
+                 gameCategory: AK.gameCategory,
+                 eventType: XK,
```

#### 1228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15027-L15029` → after: `L15027-L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15027-L15029) · [Before (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15027-L15029)

```diff
-               }, Rh = km(Oh, "number", vh, bh, Bh, Zh), nh = kh.steps.filter((hh => hh.from.players >= EK && 1 - hh.share > eK)).sort(((hh, bh) => hh.share - bh.share || bh.lost - hh.lost))[0];
-               return "ladder" !== (null === Rh || void 0 === Rh ? void 0 : Rh.kind) || void 0 === nh ? Rh : {
-                 ...Rh,
+               }, QK = au(XK, "number", VK, wK, iK, rK), WK = AK.steps.filter((KK => KK.from.players >= lP && 1 - KK.share > yP)).sort(((KK, wK) => KK.share - wK.share || wK.lost - KK.lost))[0];
+               return "ladder" !== (null === QK || void 0 === QK ? void 0 : QK.kind) || void 0 === WK ? QK : {
+                 ...QK,
```

#### 1229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15031-L15035` → after: `L15031-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15031-L15035) · [Before (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15031-L15035)

```diff
-                   from: uK(Oh, nh.from.value),
-                   to: uK(Oh, nh.to.value),
-                   fromPlayers: nh.from.players,
-                   reached: nh.reached,
-                   isOrLater: nh.reached > nh.to.players
+                   from: nP(XK, WK.from.value),
+                   to: nP(XK, WK.to.value),
+                   fromPlayers: WK.from.players,
+                   reached: WK.reached,
+                   isOrLater: WK.reached > WK.to.players
```

#### 1230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15038-L15045` → after: `L15038-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15038-L15045) · [Before (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15038-L15045)

```diff
-             }(hh, Zh, Oh) : null) && void 0 !== xh ? xh : 0 === Rh.length ? function(hh, bh, Bh) {
-               var xh, Vh;
-               let kh = null;
-               const Oh = null !== (xh = null === (Vh = hh.playerTotals) || void 0 === Vh ? void 0 : Vh.playerTotals) && void 0 !== xh ? xh : {};
-               return (0, mZ.e)(Oh, ((hh, xh, Vh) => {
-                 if (!DK.test(xh)) return;
-                 const Oh = km(xh, "players", Object.entries(Vh).map((hh => {
-                   let [bh, Bh] = hh;
+             }(KK, rK, XK) : null) && void 0 !== pK ? pK : 0 === QK.length ? function(KK, wK, iK) {
+               var pK, aK;
+               let AK = null;
+               const XK = null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {};
+               return (0, gr.c)(XK, ((KK, pK, aK) => {
+                 if (!ZP.test(pK)) return;
+                 const XK = au(pK, "players", Object.entries(aK).map((KK => {
+                   let [wK, iK] = KK;
```

#### 1231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15047-L15048` → after: `L15047-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15047-L15048) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15047-L15048)

```diff
-                     name: bh,
-                     players: Bh
+                     name: wK,
+                     players: iK
```

#### 1232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15050-L15052` → after: `L15050-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15050-L15052) · [Before (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15050-L15052)

```diff
-                 })).sort(((hh, bh) => bh.players - hh.players)), bh, Bh, {
-                   gameCategory: hh,
-                   eventType: xh,
+                 })).sort(((KK, wK) => wK.players - KK.players)), wK, iK, {
+                   gameCategory: KK,
+                   eventType: pK,
```

#### 1233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15055-L15067` → after: `L15055-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15055-L15067) · [Before (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15055-L15067)

```diff
-                 "ladder" === (null === Oh || void 0 === Oh ? void 0 : Oh.kind) && (null === kh || Oh.values[0].players > kh.values[0].players) && (kh = Oh)
-               })), kh
-             }(hh, Zh, Oh) : null,
-             oh = null === nh ? Rh : [nh],
-             Wh = Om(hh, kh, Zh),
-             Th = null !== (Vh = function(hh, bh) {
-               var Bh, xh;
-               const Vh = null !== (Bh = null === (xh = hh.stats) || void 0 === xh ? void 0 : xh.rankingWindow.uniquePlayers) && void 0 !== Bh ? Bh : 0;
-               if (Vh < bh) return null;
-               let kh = null;
-               for (const Oh of hh.heatmaps)
-                 for (const Bh of Oh.events) {
-                   if (!(0, gn.f)(Bh.eventType) || null !== (0, KZ.k)(Bh.eventType, Bh.eventValue, hh.worldCode)) continue;
+                 "ladder" === (null === XK || void 0 === XK ? void 0 : XK.kind) && (null === AK || XK.values[0].players > AK.values[0].players) && (AK = XK)
+               })), AK
+             }(KK, rK, XK) : null,
+             UK = null === WK ? QK : [WK],
+             vK = Au(KK, AK, rK),
+             sK = null !== (aK = function(KK, wK) {
+               var iK, pK;
+               const aK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0;
+               if (aK < wK) return null;
+               let AK = null;
+               for (const XK of KK.heatmaps)
+                 for (const iK of XK.events) {
+                   if (!(0, dW.n)(iK.eventType) || null !== (0, qr.i)(iK.eventType, iK.eventValue, KK.worldCode)) continue;
```

#### 1234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15069-L15072` → after: `L15069-L15072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15069-L15072) · [Before (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15069-L15072)

```diff
-                     areas: xh,
-                     total: Vh
-                   } = sT(Bh.heatmap), vh = xh[0];
-                   void 0 === vh || Vh < bh || vh.count / Vh < PK || null !== kh && vh.count <= kh.count || (kh = {
+                     areas: pK,
+                     total: aK
+                   } = os(iK.heatmap), VK = pK[0];
+                   void 0 === VK || aK < wK || VK.count / aK < mP || null !== AK && VK.count <= AK.count || (AK = {
```

#### 1235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15074) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15074)

```diff
-                     category: Oh.gameCategoryId,
+                     category: XK.gameCategoryId,
```

#### 1236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15076-L15078` → after: `L15076-L15078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15076-L15078) · [Before (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15076-L15078)

```diff
-                       x: vh.x,
-                       z: vh.z,
-                       y: vh.busiestY
+                       x: VK.x,
+                       z: VK.z,
+                       y: VK.busiestY
```

#### 1237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15080-L15083` → after: `L15080-L15083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15080-L15083) · [Before (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15080-L15083)

```diff
-                     count: vh.count,
-                     total: Vh,
-                     death: "" === Bh.eventValue ? null : `${Bh.eventType}: ${Bh.eventValue}`,
-                     selection: Zm(Oh, Bh)
+                     count: VK.count,
+                     total: aK,
+                     death: "" === iK.eventValue ? null : `${iK.eventType}: ${iK.eventValue}`,
+                     selection: Xu(XK, iK)
```

#### 1238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15086-L15088)

```diff
-               return null === kh ? null : {
-                 ...kh,
-                 score: (kh.count / kh.total - PK) * Vh
+               return null === AK ? null : {
+                 ...AK,
+                 score: (AK.count / AK.total - mP) * aK
```

#### 1239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15090-L15101` → after: `L15090-L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15090-L15101) · [Before (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15090-L15101)

```diff
-             }(hh, Zh)) && void 0 !== Vh ? Vh : Rm(hh, Zh),
-             Hh = null !== Wh && (0 === oh.length || Wh.score > oh[0].score) ? [Wh, ...oh] : oh,
-             th = (null === Th ? Hh : [...Hh, Th]).map((hh => vh ? {
-               ...hh,
-               fewPlayers: Oh
-             } : hh)),
-             fh = Wm(hh, kh);
-           return null === fh ? th : [...th, fh]
-         }
- 
-         function Hm(hh) {
-           return ` ${hh.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const tm=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function fm(hh,bh){const Bh=Hm(bh);switch(hh.kind){case"step":{const bh=function(hh){var bh,Bh;return null!==(bh … [truncated]
+             }(KK, rK)) && void 0 !== aK ? aK : Vu(KK, rK),
+             jK = null !== vK && (0 === UK.length || vK.score > UK[0].score) ? [vK, ...UK] : UK,
+             tK = (null === sK ? jK : [...jK, sK]).map((KK => VK ? {
+               ...KK,
+               fewPlayers: XK
+             } : KK)),
+             RK = Wu(KK, AK);
+           return null === RK ? tK : [...tK, RK]
+         }
+ 
+         function vu(KK) {
+           return ` ${KK.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const su=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function ju(KK,wK){const iK=vu(wK);switch(KK.kind){case"step":{const wK=function(KK){var wK,iK;return null!==(wK … [truncated]
```

#### 1240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15103) · [Before (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15103)

```diff
-             bh[1]
+             wK[1]
```

#### 1241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15106) · [Before (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15106)

```diff
-             bh[2]
+             wK[2]
```

#### 1242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15108` → after: `L15108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15108) · [Before (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15108)

```diff
-           `]}(hh).some((hh=>function(hh,bh){const Bh=Hm(bh).trim();return""!==Bh&&hh.includes(`
+           `]}(KK).some((KK=>function(KK,wK){const iK=vu(wK).trim();return""!==iK&&KK.includes(`
```

#### 1243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15110) · [Before (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15110)

```diff
-             Bh
+             iK
```

#### 1244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15112)

```diff
-           `)}(Bh,hh)));return xh(hh.to)||xh(hh.from)&&null!==bh&&Bh.includes(`
+           `)}(iK,KK)));return pK(KK.to)||pK(KK.from)&&null!==wK&&iK.includes(`
```

#### 1245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15114` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15114) · [Before (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15114)

```diff
-             bh
+             wK
```

#### 1246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15116) · [Before (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15116)

```diff
-           `)}case"deaths":case"place":{const{square:Bh}=hh;return function(hh){return[...hh.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((hh=>({x:Number(hh[1]),z:Number(hh[2])})))}(bh).some((hh=>function(hh,bh){return hh.x>=bh.x&&hh.x<bh.x+aT&&hh.z>=b … [truncated]
+           `)}case"deaths":case"place":{const{square:iK}=KK;return function(KK){return[...KK.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((KK=>({x:Number(KK[1]),z:Number(KK[2])})))}(wK).some((KK=>function(KK,wK){return KK.x>=wK.x&&KK.x<wK.x+Os&&KK.z>=w … [truncated]
```

#### 1247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15118) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15118)

```diff
-             xh
+             pK
```

#### 1248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15122) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15122)

```diff
-             xh
+             pK
```

#### 1249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15126) · [Before (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15126)

```diff
-             xh
+             pK
```

#### 1250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15130) · [Before (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15130)

```diff
-             xh
+             pK
```

#### 1251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15134)

```diff
-             hh
+             KK
```

#### 1252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15136)

```diff
-           `)))}}}function Xm(hh,bh,Bh){if("young"===Bh){var xh;const Bh=[hh.reduce(((hh,bh)=>"unseen"!==bh.kind&&(null===hh||bh.score>hh.score)?bh:hh),null),null!==(xh=hh.find((hh=>"unseen"===hh.kind)))&&void 0!==xh?xh:null].find((hh=>null!==hh&&!fm(hh,bh)));return void 0===Bh||n … [truncated]
+           `)))}}}function tu(KK,wK,iK){if("young"===iK){var pK;const iK=[KK.reduce(((KK,wK)=>"unseen"!==wK.kind&&(null===KK||wK.score>KK.score)?wK:KK),null),null!==(pK=KK.find((KK=>"unseen"===KK.kind)))&&void 0!==pK?pK:null].find((KK=>null!==KK&&!ju(KK,wK)));return void 0===iK||n … [truncated]
```

#### 1253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15138) · [Before (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15138)

```diff
-             hh
+             KK
```

#### 1254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15141) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15141)

```diff
-             xh[2]
+             pK[2]
```

#### 1255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15145)

```diff
-             hh
+             KK
```

#### 1256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15148)

```diff
-             bh
+             wK
```

#### 1257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15152` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15152) · [Before (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15152)

```diff
-             hh.x
+             KK.x
```

#### 1258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15155) · [Before (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15155)

```diff
-             hh.x + Bh
+             KK.x + iK
```

#### 1259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15157) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15157)

```diff
-             hh.z
+             KK.z
```

#### 1260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15160) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15160)

```diff
-             hh.z + Bh
+             KK.z + iK
```

#### 1261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15163)

```diff
-             bh ? ` (height y ${hh.y})` : ""
+             wK ? ` (height y ${KK.y})` : ""
```

#### 1262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15167) · [Before (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15167)

```diff
-             hh.x + bh
+             KK.x + wK
```

#### 1263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15169) · [Before (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15169)

```diff
-             hh.z + bh
+             KK.z + wK
```

#### 1264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15173)

```diff
-             bh("deaths")
+             wK("deaths")
```

#### 1265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15175) · [Before (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15175)

```diff
-           `];const Bh=hh.indexOf(": "),xh=-1===Bh?null:function(hh){const bh=hh.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((hh=>""!==hh));return bh.length>0&&bh.length<=3&&bh.every((hh=>/^[A-Za-z]+$/.test(hh)&&!/^[a-z]{3,}ed$/i.test(hh)&&!Cm.test(hh.toLowerCase()) … [truncated]
+           `];const iK=KK.indexOf(": "),pK=-1===iK?null:function(KK){const wK=KK.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((KK=>""!==KK));return wK.length>0&&wK.length<=3&&wK.every((KK=>/^[A-Za-z]+$/.test(KK)&&!/^[a-z]{3,}ed$/i.test(KK)&&!Yu.test(KK.toLowerCase()) … [truncated]
```

#### 1266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15177)

```diff
-             bh("deaths logged as")
+             wK("deaths logged as")
```

#### 1267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15181) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15181)

```diff
-             xh
+             pK
```

#### 1268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15184) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15184)

```diff
-             bh("deaths")
+             wK("deaths")
```

#### 1269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15188)

```diff
-             hh.to
+             KK.to
```

#### 1270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15191) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15191)

```diff
-             Bh("or later")
+             iK("or later")
```

#### 1271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15195) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15195)

```diff
-             (0, jk.d)(hh.group)
+             (0, mA.d)(KK.group)
```

#### 1272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15197) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15197)

```diff
-             hh.from
+             KK.from
```

#### 1273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15200)

```diff
-             hh.to
+             KK.to
```

#### 1274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15204) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15204)

```diff
-             (0, jk.i)(hh.lost)
+             (0, mA.i)(KK.lost)
```

#### 1275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15207) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15207)

```diff
-             Bh("of the")
+             iK("of the")
```

#### 1276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15210) · [Before (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15210)

```diff
-             (0, jk.i)(hh.fromPlayers)
+             (0, mA.i)(KK.fromPlayers)
```

#### 1277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15213` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15213) · [Before (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15213)

```diff
-             Bh("players who reached")
+             iK("players who reached")
```

#### 1278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15216) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15216)

```diff
-             hh.from
+             KK.from
```

#### 1279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15219` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15219) · [Before (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15219)

```diff
-             Bh("didn't reach")
+             iK("didn't reach")
```

#### 1280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15222) · [Before (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15222)

```diff
-             Vh
+             aK
```

#### 1281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15224) · [Before (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15224)

```diff
-             Zh
+             rK
```

#### 1282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15227) · [Before (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15227)

```diff
-             kh
+             AK
```

#### 1283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15230) · [Before (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15230)

```diff
-             Bh("in 100 players who get to")
+             iK("in 100 players who get to")
```

#### 1284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15233) · [Before (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15233)

```diff
-             hh.from
+             KK.from
```

#### 1285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15236)

```diff
-             Bh("don't get to")
+             iK("don't get to")
```

#### 1286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15239) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15239)

```diff
-             Vh
+             aK
```

#### 1287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15243) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15243)

```diff
-             kh
+             AK
```

#### 1288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15246)

```diff
-             Bh("of every 100 players who reach")
+             iK("of every 100 players who reach")
```

#### 1289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15249)

```diff
-             hh.from
+             KK.from
```

#### 1290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15251)

```diff
-             (0, jk.i)(hh.fromPlayers)
+             (0, mA.i)(KK.fromPlayers)
```

#### 1291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15253)

```diff
-             Bh("don't reach")
+             iK("don't reach")
```

#### 1292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15256) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15256)

```diff
-             Vh
+             aK
```

#### 1293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15258` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15258) · [Before (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15258)

```diff
-             (0, jk.i)(hh.fromPlayers - hh.lost)
+             (0, mA.i)(KK.fromPlayers - KK.lost)
```

#### 1294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15260) · [Before (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15260)

```diff
-             Zh
+             rK
```

#### 1295. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15264) · [Before (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15264)

```diff
-             kh
+             AK
```

#### 1296. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15267` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15267) · [Before (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15267)

```diff
-             Bh("of every 100 players who reach")
+             iK("of every 100 players who reach")
```

#### 1297. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15270)

```diff
-             hh.from
+             KK.from
```

#### 1298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15273` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15273) · [Before (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15273)

```diff
-             Bh("don't reach")
+             iK("don't reach")
```

#### 1299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15276` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15276) · [Before (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15276)

```diff
-             Vh
+             aK
```

#### 1300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15278) · [Before (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15278)

```diff
-               (0, jk.i)(hh.lost)
+               (0, mA.i)(KK.lost)
```

#### 1301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15281` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15281) · [Before (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15281)

```diff
-               Bh("of")
+               iK("of")
```

#### 1302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15284` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15284) · [Before (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15284)

```diff
-               (0, jk.i)(hh.fromPlayers)
+               (0, mA.i)(KK.fromPlayers)
```

#### 1303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15286) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15286)

```diff
-               Zh
+               rK
```

#### 1304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15289) · [Before (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15289)

```diff
-             Bh("in")
+             iK("in")
```

#### 1305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15292)

```diff
-             hh.category
+             KK.category
```

#### 1306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15296) · [Before (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15296)

```diff
-             (0, jk.i)(hh.count)
+             (0, mA.i)(KK.count)
```

#### 1307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15299)

```diff
-             Bh("of")
+             iK("of")
```

#### 1308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15302)

```diff
-             (0, jk.i)(hh.total)
+             (0, mA.i)(KK.total)
```

#### 1309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15304) · [Before (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15304)

```diff
-           `:null,Oh=Km(hh.count,hh.total),vh=im(hh.death,Bh);return bh?{label:2*hh.count>hh.total?Bh("Most deaths"):Bh("Many deaths"),parts:[null!==kh&&void 0!==kh?kh:`
+           `:null,XK=Ru(KK.count,KK.total),VK=qu(KK.death,iK);return wK?{label:2*KK.count>KK.total?iK("Most deaths"):iK("Many deaths"),parts:[null!==AK&&void 0!==AK?AK:`
```

#### 1310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15306)

```diff
-             Oh
+             XK
```

#### 1311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15309)

```diff
-             Bh("in 100")
+             iK("in 100")
```

#### 1312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15313) · [Before (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15313)

```diff
-             Bh("happen near")
+             iK("happen near")
```

#### 1313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15316)

```diff
-             lm(hh.square)
+             uu(KK.square)
```

#### 1314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15319)

```diff
-             Vh
+             aK
```

#### 1315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15323)

```diff
-             Bh("Death hotspot")
+             iK("Death hotspot")
```

#### 1316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15326)

```diff
-             Vh
+             aK
```

#### 1317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15328` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15328) · [Before (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15328)

```diff
-           `,parts:[null!==kh&&void 0!==kh?kh:`
+           `,parts:[null!==AK&&void 0!==AK?AK:`
```

#### 1318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15330)

```diff
-             Oh
+             XK
```

#### 1319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15333)

```diff
-             Bh("of every 100")
+             iK("of every 100")
```

#### 1320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15337` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15337) · [Before (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15337)

```diff
-             Vh
+             aK
```

#### 1321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15340)

```diff
-             Bh("in the past week happened at")
+             iK("in the past week happened at")
```

#### 1322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15343)

```diff
-             wm(hh.square)
+             Pu(KK.square)
```

#### 1323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15347)

```diff
-             Bh("in")
+             iK("in")
```

#### 1324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15350)

```diff
-             hh.category
+             KK.category
```

#### 1325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15354` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15354) · [Before (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15354)

```diff
-             Bh("near")
+             iK("near")
```

#### 1326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15357)

```diff
-             lm(hh.square)
+             uu(KK.square)
```

#### 1327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15360) · [Before (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15360)

```diff
-             xh
+             pK
```

#### 1328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15362) · [Before (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15362)

```diff
-             Vh
+             aK
```

#### 1329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15365` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15365) · [Before (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15365)

```diff
-             Bh("in 100 minutes of play")
+             iK("in 100 minutes of play")
```

#### 1330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15369) · [Before (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15369)

```diff
-             wm(bh, !1)
+             Pu(wK, !1)
```

#### 1331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15371) · [Before (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15371)

```diff
-               Km(xh, 1)
+               Ru(pK, 1)
```

#### 1332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15374` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15374) · [Before (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15374)

```diff
-               Bh("of 100")
+               iK("of 100")
```

#### 1333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15377) · [Before (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15377)

```diff
-             Bh("Busiest place")
+             iK("Busiest place")
```

#### 1334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15380` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15380) · [Before (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15380)

```diff
-             xh
+             pK
```

#### 1335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15384) · [Before (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15384)

```diff
-             wm(hh.square)
+             Pu(KK.square)
```

#### 1336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15386)

```diff
-             Bh("with")
+             iK("with")
```

#### 1337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15389)

```diff
-             Vh
+             aK
```

#### 1338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15392)

```diff
-             Bh("of every 100 minutes played")
+             iK("of every 100 minutes played")
```

#### 1339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15395)

```diff
-             0 === kh.length ? "" : `; ${Bh("next busiest")}: ${kh.join(", ")}`
+             0 === AK.length ? "" : `; ${iK("next busiest")}: ${AK.join(", ")}`
```

#### 1340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15399)

```diff
-             xh
+             pK
```

#### 1341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15401)

```diff
-             (0, jk.i)(Vh)
+             (0, mA.i)(aK)
```

#### 1342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15404) · [Before (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15404)

```diff
-             0 === bh ? ` ${Bh("players")}` : ""
+             0 === wK ? ` ${iK("players")}` : ""
```

#### 1343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15408` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15408) · [Before (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15408)

```diff
-             Bh("Players per")
+             iK("Players per")
```

#### 1344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15411)

```diff
-             hh.eventType
+             KK.eventType
```

#### 1345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15414)

```diff
-             Bh("event")
+             iK("event")
```

#### 1346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15418) · [Before (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15418)

```diff
-             Bh("Players at each")
+             iK("Players at each")
```

#### 1347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15421)

```diff
-             hh.eventType
+             KK.eventType
```

#### 1348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15424)

```diff
-             mm(kh.from, kh.to)
+             cu(AK.from, AK.to)
```

#### 1349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15427` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15427) · [Before (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15427)

```diff
-             kh.isOrLater ? ` ${Bh("or later")}` : ""
+             AK.isOrLater ? ` ${iK("or later")}` : ""
```

#### 1350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15430) · [Before (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15430)

```diff
-             Bh("loses the most")
+             iK("loses the most")
```

#### 1351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15432` → after: `L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15432) · [Before (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15432)

```diff
-             (0, jk.i)(kh.fromPlayers)
+             (0, mA.i)(AK.fromPlayers)
```

#### 1352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15435)

```diff
-             (0, jk.i)(kh.reached)
+             (0, mA.i)(AK.reached)
```

#### 1353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15438)

```diff
-             Bh("players")
+             iK("players")
```

#### 1354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15442) · [Before (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15442)

```diff
-             Vh
+             aK
```

#### 1355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15444) · [Before (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15444)

```diff
-             bh.join(", ")
+             wK.join(", ")
```

#### 1356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15447) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15447)

```diff
-             hh.hasMore ? ", \u2026" : ""
+             KK.hasMore ? ", \u2026" : ""
```

#### 1357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15450)

```diff
-             Oh
+             XK
```

#### 1358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15454) · [Before (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15454)

```diff
-             Vh
+             aK
```

#### 1359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15457)

```diff
-             Bh("This line, first inside")
+             iK("This line, first inside")
```

#### 1360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15460)

```diff
-             Bh("would log it")
+             iK("would log it")
```

#### 1361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15463` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15463) · [Before (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15463)

```diff
-             Bh("between minute")
+             iK("between minute")
```

#### 1362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15466)

```diff
-             hh.minute - 1
+             KK.minute - 1
```

#### 1363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15469) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15469)

```diff
-             Bh("and")
+             iK("and")
```

#### 1364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15472)

```diff
-             hh.minute
+             KK.minute
```

#### 1365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15476)

```diff
-             Bh("Minute")
+             iK("Minute")
```

#### 1366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15479)

```diff
-             hh.minute
+             KK.minute
```

#### 1367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15483)

```diff
-             hh.ended
+             KK.ended
```

#### 1368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15486)

```diff
-             Bh("in 100 plays end")
+             iK("in 100 plays end")
```

#### 1369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15489)

```diff
-             xh
+             pK
```

#### 1370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15491) · [Before (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15491)

```diff
-             Bh("most games")
+             iK("most games")
```

#### 1371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15493)

```diff
-             hh.typicalEnded
+             KK.typicalEnded
```

#### 1372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15496)

```diff
-             hh.ended
+             KK.ended
```

#### 1373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15499)

```diff
-             Bh("of every 100 sessions end")
+             iK("of every 100 sessions end")
```

#### 1374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15502)

```diff
-             xh
+             pK
```

#### 1375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15505)

```diff
-             Bh("in a typical Bloxd game")
+             iK("in a typical Bloxd game")
```

#### 1376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15507)

```diff
-             hh.typicalEnded
+             KK.typicalEnded
```

#### 1377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15510)

```diff
-             Bh("do")
+             iK("do")
```

#### 1378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15514)

```diff
-             Bh("Only")
+             iK("Only")
```

#### 1379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15517)

```diff
-             (0, jk.i)(hh.fewPlayers)
+             (0, mA.i)(KK.fewPlayers)
```

#### 1380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15520)

```diff
-             Bh("players this week, so this is a hint.")
+             iK("players this week, so this is a hint.")
```

#### 1381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15524) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15524)

```diff
-             Bh("Only")
+             iK("Only")
```

#### 1382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15527)

```diff
-             (0, jk.i)(hh.fewPlayers)
+             (0, mA.i)(KK.fewPlayers)
```

#### 1383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15530)

```diff
-             Bh("players this week, so this is a hint:")
+             iK("players this week, so this is a hint:")
```

#### 1384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15534)

```diff
-             Oh
+             XK
```

#### 1385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15537) · [Before (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15537)

```diff
-             Vh
+             aK
```

#### 1386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15539)

```diff
-           `,...kh]:[Oh,...xh.parts]}}function Lm(hh,bh){var Bh,xh;const Vh=null!==(Bh=null===(xh=hh.stats)||void 0===xh?void 0:xh.rankingWindow.uniquePlayers)&&void 0!==Bh?Bh:0;return hh.heatmaps.flatMap((Bh=>Bh.events.flatMap((xh=>{if(!(0,gn.f)(xh.eventType)||null!==(0,KZ.k)(xh. … [truncated]
+           `,...AK]:[XK,...pK.parts]}}function Lu(KK,wK){var iK,pK;const aK=null!==(iK=null===(pK=KK.stats)||void 0===pK?void 0:pK.rankingWindow.uniquePlayers)&&void 0!==iK?iK:0;return KK.heatmaps.flatMap((iK=>iK.events.flatMap((pK=>{if(!(0,dW.n)(pK.eventType)||null!==(0,qr.i)(pK. … [truncated]
```

#### 1387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15541)

```diff
-             xh.eventType
+             pK.eventType
```

#### 1388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15543)

```diff
-             xh.eventValue
+             pK.eventValue
```

#### 1389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15545)

```diff
-           `,selection:Zm(Bh,xh),score:(vh.count/Oh-PK)*Vh}]}))))}function pm(hh){var bh,Bh;if((null!==(bh=null===(Bh=hh.stats)||void 0===Bh?void 0:Bh.rankingWindow.uniquePlayers)&&void 0!==bh?bh:0)<sK)return[];const xh=Om(hh,QT(hh),sK),Vh=Rm(hh,sK);return[...null===xh?[]:[xh],... … [truncated]
+           `,selection:Xu(iK,pK),score:(VK.count/XK-mP)*aK}]}))))}function Hu(KK){var wK,iK;if((null!==(wK=null===(iK=KK.stats)||void 0===iK?void 0:iK.rankingWindow.uniquePlayers)&&void 0!==wK?wK:0)<fP)return[];const pK=Au(KK,Hs(KK),fP),aK=Vu(KK,fP);return[...null===pK?[]:[pK],... … [truncated]
```

#### 1390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15547)

```diff
-             bh[Bh - 1]
+             wK[iK - 1]
```

#### 1391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15550)

```diff
-             hh
+             KK
```

#### 1392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15552)

```diff
-           `])).some((hh=>Jm.test(hh)))&&!bh.some((hh=>Sm.test(hh)))}((0,mZ.o)(hh.to))&&hh.players>=Im&&hh.players>=hh.fromPlayers*dm));if(1!==Vh.length)return null;const[kh]=Vh;return{step:bh.from,fromPlayers:kh.fromPlayers,event:(0,mZ.o)(kh.to),players:kh.players}}function gm(hh … [truncated]
+           `])).some((KK=>bu.test(KK)))&&!wK.some((KK=>Cu.test(KK)))}((0,gr.l)(KK.to))&&KK.players>=Nu&&KK.players>=KK.fromPlayers*hu));if(1!==aK.length)return null;const[AK]=aK;return{step:wK.from,fromPlayers:AK.fromPlayers,event:(0,gr.l)(AK.to),players:AK.players}}function Mu(KK … [truncated]
```

#### 1393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15554-L15555` → after: `L15554-L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15554-L15555) · [Before (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15554-L15555)

```diff
-             Oh.params[Vh]
-           })`;return ro(kh,Oh.callback,Oh.params[bh],Bh,vh,xh)}}function Um(hh){return bh=>{const Bh=Eo(bh,[]);return null!==Bh&&hh.test(Bh.code)?Bh:null}}const Am=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Mm=new Set(["e … [truncated]
+             XK.params[aK]
+           })`;return mU(AK,XK.callback,XK.params[wK],iK,VK,pK)}}function Tu(KK){return wK=>{const iK=kU(wK,[]);return null!==iK&&KK.test(iK.code)?iK:null}}const Gu=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Eu=new Set(["e … [truncated]
```

#### 1394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15557)

```diff
-             bh("and")
+             wK("and")
```

#### 1395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15559)

```diff
-           `:", "],{code:Bh}]))}const vw=3;const Zw=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Rw=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,nw=3,ow=.15,Ww=5,Tw=.1,Hw=3,tw=3,fw=2;function Xw( … [truncated]
+           `:", "],{code:iK}]))}const AY=3;const XY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,VY=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,rY=3,QY=.15,WY=5,UY=.1,vY=3,sY=3,jY=2;function tY( … [truncated]
```

#### 1396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15561)

```diff
-             hh
+             KK
```

#### 1397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15564)

```diff
-             bh
+             wK
```

#### 1398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15566` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15566) · [Before (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15566)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ww(hh,bh){return hh.filter((hh=>hh.fromPlayers>=Math.max(Ww,bh*Tw)&&1-hh.reached/hh.fromPlayers>ow)).sort(((hh,bh)=>hh.reached/hh.fromPlayers-bh.reached/bh.fromPlayers||bh.fromPlayers-bh.reached-(hh.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function PY(KK,wK){return KK.filter((KK=>KK.fromPlayers>=Math.max(WY,wK*UY)&&1-KK.reached/KK.fromPlayers>QY)).sort(((KK,wK)=>KK.reached/KK.fromPlayers-wK.reached/wK.fromPlayers||wK.fromPlayers-wK.reached-(KK.fro … [truncated]
```

#### 1399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15568` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15568) · [Before (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15568)

```diff
-             Zh.from.split(" / ").slice(0, -1).join(" / ")
+             rK.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15570)

```diff
-             hh.type
+             KK.type
```

#### 1401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15572)

```diff
-           `,xh=null!==(Oh=kh.get(Bh))&&void 0!==Oh?Oh:{steps:[],firstPlayers:0,lastFrom:Zh.from,lastNumber:-1/0};xh.steps.push({from:Kw(Zh.from),to:Kw(Zh.to),fromPlayers:Zh.fromPlayers,reached:Zh.players,isEnd:!1}),xh.firstPlayers=Math.max(xh.firstPlayers,Zh.fromPlayers),bh.to>xh … [truncated]
+           `,pK=null!==(XK=AK.get(iK))&&void 0!==XK?XK:{steps:[],firstPlayers:0,lastFrom:rK.from,lastNumber:-1/0};pK.steps.push({from:RY(rK.from),to:RY(rK.to),fromPlayers:rK.fromPlayers,reached:rK.players,isEnd:!1}),pK.firstPlayers=Math.max(pK.firstPlayers,rK.fromPlayers),wK.to>pK … [truncated]
```

#### 1402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15574) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15574)

```diff
-             bh.type
+             wK.type
```

#### 1403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15577` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15577) · [Before (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15577)

```diff
-             bh.value
+             wK.value
```

#### 1404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15579-L15580` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15579-L15580) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15579-L15580)

```diff
-           `)})),Bh=void 0===hh?Zh.steps:[...Zh.steps,{from:Kw(hh.from),to:Kw(hh.to),fromPlayers:hh.fromPlayers,reached:hh.players,isEnd:!0}];Bh.length>=nw&&Zh.firstPlayers>=bh&&(null===vh||Zh.firstPlayers>vh.firstPlayers)&&(vh={steps:Bh,firstPlayers:Zh.firstPlayers})}return vh}(h … [truncated]
-             bh.toLocaleString("en-US")
+           `)})),iK=void 0===KK?rK.steps:[...rK.steps,{from:RY(KK.from),to:RY(KK.to),fromPlayers:KK.fromPlayers,reached:KK.players,isEnd:!0}];iK.length>=rY&&rK.firstPlayers>=wK&&(null===VK||rK.firstPlayers>VK.firstPlayers)&&(VK={steps:iK,firstPlayers:rK.firstPlayers})}return VK}(K … [truncated]
+             wK.toLocaleString("en-US")
```

#### 1405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15582)

```diff
-             bh
+             wK
```

#### 1406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15585)

```diff
-             Bh(hh.fromPlayers)
+             iK(KK.fromPlayers)
```

#### 1407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15588-L15589` → after: `L15588-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15588-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15588-L15589) · [Before (L15588-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15588-L15589)

```diff
-             Bh(hh.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,ek.i)(bh,xh,(0,ek.n)("\\d,.")).length>0}(hh,Bh))).slice(0,"young"===xh?0:xH(xh)?fw:tw)}function dw(hh,bh,Bh,xh){const Vh=xH(Bh),kh=bh[0]===hh.steps[0],Oh=xh(kh?"Hardest steps":"Next hardest steps"),vh="week"===hh.since?xh("past week") … [truncated]
+             iK(KK.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,TA.e)(wK,pK,(0,TA.l)("\\d,.")).length>0}(KK,iK))).slice(0,"young"===pK?0:aj(pK)?jY:sY)}function hY(KK,wK,iK,pK){const aK=aj(iK),AK=wK[0]===KK.steps[0],XK=pK(AK?"Hardest steps":"Next hardest steps"),VK="week"===KK.since?pK("past week") … [truncated]
```

#### 1408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15591` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15591) · [Before (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15591)

```diff
-             Oh
+             XK
```

#### 1409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15593) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15593)

```diff
-             vh
+             VK
```

#### 1410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15596)

```diff
-             xh("get to")
+             pK("get to")
```

#### 1411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15599)

```diff
-             bh.to
+             wK.to
```

#### 1412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15603) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15603)

```diff
-             hh.isFew ? `${(0,jk.i)(kh)} ${xh("of the")} ${(0,jk.i)(bh.fromPlayers)}` : `${Oh=kh,vh=bh.fromPlayers,String(Oh>0?Math.max(1,Math.round(Oh/vh*100)):0)} ${xh("in 100")}`
+             KK.isFew ? `${(0,mA.i)(AK)} ${pK("of the")} ${(0,mA.i)(wK.fromPlayers)}` : `${XK=AK,VK=wK.fromPlayers,String(XK>0?Math.max(1,Math.round(XK/VK*100)):0)} ${pK("in 100")}`
```

#### 1413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15606)

```diff
-             xh("players who get to")
+             pK("players who get to")
```

#### 1414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15609)

```diff
-             bh.from
+             wK.from
```

#### 1415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15612)

```diff
-             xh("don't")
+             pK("don't")
```

#### 1416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15615) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15615)

```diff
-             Vh
+             aK
```

#### 1417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15619` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15619) · [Before (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15619)

```diff
-             Math.round(kh / bh.fromPlayers * 100)
+             Math.round(AK / wK.fromPlayers * 100)
```

#### 1418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15622) · [Before (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15622)

```diff
-             (0, jk.i)(bh.fromPlayers)
+             (0, mA.i)(wK.fromPlayers)
```

#### 1419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15625` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15625) · [Before (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15625)

```diff
-             (0, jk.i)(bh.reached)
+             (0, mA.i)(wK.reached)
```

#### 1420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15628` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15628) · [Before (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15628)

```diff
-             xh("players")
+             pK("players")
```

#### 1421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15630)

```diff
-               Rh
+               QK
```

#### 1422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15633-L15634` → after: `L15633-L15634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15633-L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15633-L15634) · [Before (L15633-L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15633-L15634)

```diff
-               xh("get no further")
-             }) `,Zh]}}))}}const Iw=10,Jw=.25,Sw=.9,aw=20,Nw=.15,gw=5,Fw=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,sw=3,qw=3,zw=2,Dw=5,jw=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               pK("get no further")
+             }) `,rK]}}))}}const NY=10,bY=.25,CY=.9,DY=20,JY=.15,MY=5,OY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,dY=3,fY=3,eY=2,oY=5,FY=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15636)

```diff
-             hh.eventType
+             KK.eventType
```

#### 1424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15639) · [Before (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15639)

```diff
-             Bh
+             iK
```

#### 1425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15641) · [Before (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15641)

```diff
-           `))})))return null;const bh=Object.fromEntries(hh.values.map((hh=>{let{value:bh,players:Bh}=hh;return[bh,Bh]}))),Bh=fW({[hh.gameCategory]:{[hh.eventType]:bh}},gw)[0];if(void 0===Bh)return null;const xh=Bh.steps.filter((hh=>hh.from.players>=gw&&1-hh.share>Nw)).sort(((hh, … [truncated]
+           `))})))return null;const wK=Object.fromEntries(KK.values.map((KK=>{let{value:wK,players:iK}=KK;return[wK,iK]}))),iK=jv({[KK.gameCategory]:{[KK.eventType]:wK}},MY)[0];if(void 0===iK)return null;const pK=iK.steps.filter((KK=>KK.from.players>=MY&&1-KK.share>JY)).sort(((KK, … [truncated]
```

#### 1426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15643)

```diff
-             th
+             tK
```

#### 1427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15645)

```diff
-             fh
+             RK
```

#### 1428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15647` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15647) · [Before (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15647)

```diff
-           `);var th,fh;const Xh="numbers"===nh.kind?"eventValues":"spot"===nh.kind?"heatmap":"playersPerEvent";return[{name:Hh,eventType:bh.eventType,players:vh,names:yw(bh.eventType,bh.values.map((hh=>{let{value:bh}=hh;return bh}))),valueKeys:bh.values.flatMap((hh=>{let{value:bh … [truncated]
+           `);var tK,RK;const cK="numbers"===WK.kind?"eventValues":"spot"===WK.kind?"heatmap":"playersPerEvent";return[{name:jK,eventType:wK.eventType,players:VK,names:yY(wK.eventType,wK.values.map((KK=>{let{value:wK}=KK;return wK}))),valueKeys:wK.values.flatMap((KK=>{let{value:wK … [truncated]
```

#### 1429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15649` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15649) · [Before (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15649)

```diff
-             (0, jk.D)(bh)
+             (0, mA.C)(wK)
```

#### 1430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15651` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15651) · [Before (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15651)

```diff
-           `;return hh.names.some((hh=>{const bh=(0,jk.D)(hh);return""!==bh&&(Bh.includes(`
+           `;return KK.names.some((KK=>{const wK=(0,mA.C)(KK);return""!==wK&&(iK.includes(`
```

#### 1431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15653) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15653)

```diff
-             bh
+             wK
```

#### 1432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15657) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15657)

```diff
-             bh
+             wK
```

#### 1433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15661` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15661) · [Before (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15661)

```diff
-             bh
+             wK
```

#### 1434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15663)

```diff
-           es `))}))}function Aw(hh,bh){const Bh=hh.valueKeys.length<=bh.valueKeys.length?hh:bh,xh=new Set(Bh===hh?bh.valueKeys:hh.valueKeys),Vh=Bh.valueKeys.filter((hh=>xh.has(hh))).length;return Vh>0&&2*Vh>=Bh.valueKeys.length}function Mw(hh,bh,Bh){const xh="young"===bh,Vh={stat … [truncated]
+           es `))}))}function TY(KK,wK){const iK=KK.valueKeys.length<=wK.valueKeys.length?KK:wK,pK=new Set(iK===KK?wK.valueKeys:KK.valueKeys),aK=iK.valueKeys.filter((KK=>pK.has(KK))).length;return aK>0&&2*aK>=iK.valueKeys.length}function GY(KK,wK,iK){const pK="young"===wK,aK={stat … [truncated]
```

#### 1435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15665) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15665)

```diff
-             Ew(hh, xh, kh, Bh)
+             EY(KK, pK, AK, iK)
```

#### 1436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15669)

```diff
-             (0, jk.i)(Vh.players)
+             (0, mA.i)(aK.players)
```

#### 1437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15672)

```diff
-             xh("players so far")
+             pK("players so far")
```

#### 1438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15676` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15676) · [Before (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15676)

```diff
-             (0, jk.i)(Vh.players)
+             (0, mA.i)(aK.players)
```

#### 1439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15679) · [Before (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15679)

```diff
-             xh("players sent it")
+             pK("players sent it")
```

#### 1440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15682)

```diff
-             Bh
+             iK
```

#### 1441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15686) · [Before (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15686)

```diff
-             Vh
+             aK
```

#### 1442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15688) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15688)

```diff
-             (0, jk.i)(kh)
+             (0, mA.i)(AK)
```

#### 1443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15691)

```diff
-             0 === Bh || bh ? ` ${xh("players")}` : ""
+             0 === iK || wK ? ` ${pK("players")}` : ""
```

#### 1444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15695` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15695) · [Before (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15695)

```diff
-             hh.join(", ")
+             KK.join(", ")
```

#### 1445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15698` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15698) · [Before (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15698)

```diff
-             Vh.hasMore ? ", \u2026" : ""
+             aK.hasMore ? ", \u2026" : ""
```

#### 1446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15702` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15702) · [Before (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15702)

```diff
-             kh
+             AK
```

#### 1447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15704)

```diff
-             Bh
+             iK
```

#### 1448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15707) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15707)

```diff
-             kh
+             AK
```

#### 1449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15709` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15709) · [Before (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15709)

```diff
-               Bh
+               iK
```

#### 1450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15712` → after: `L15712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15712) · [Before (L15712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15712)

```diff
-               Vh.isFirstAndLast ? "" : `, ${xh("most first")}`
+               aK.isFirstAndLast ? "" : `, ${pK("most first")}`
```

#### 1451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15715)

```diff
-             Vh.to
+             aK.to
```

#### 1452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15718)

```diff
-             xh("or later")
+             pK("or later")
```

#### 1453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15722` → after: `L15722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15722) · [Before (L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15722)

```diff
-             (0, jk.i)(Vh.fromPlayers)
+             (0, mA.i)(aK.fromPlayers)
```

#### 1454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15725)

```diff
-             xh("players got to")
+             pK("players got to")
```

#### 1455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15728)

```diff
-             Vh.from
+             aK.from
```

#### 1456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15730)

```diff
-             xh("only")
+             pK("only")
```

#### 1457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15733) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15733)

```diff
-             (0, jk.i)(Vh.reached)
+             (0, mA.i)(aK.reached)
```

#### 1458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15736` → after: `L15736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15736) · [Before (L15736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15736)

```diff
-             xh("got to")
+             pK("got to")
```

#### 1459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15739` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15739) · [Before (L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15739)

```diff
-             hh
+             KK
```

#### 1460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15741` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15741) · [Before (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15741)

```diff
-             Bh
+             iK
```

#### 1461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15744` → after: `L15744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15744) · [Before (L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15744)

```diff
-             Vh.from
+             aK.from
```

#### 1462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15747` → after: `L15747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15747) · [Before (L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15747)

```diff
-             hh
+             KK
```

#### 1463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15750` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15750) · [Before (L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15750)

```diff
-             xh("loses the most")
+             pK("loses the most")
```

#### 1464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15752) · [Before (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15752)

```diff
-             (0, jk.i)(Vh.fromPlayers)
+             (0, mA.i)(aK.fromPlayers)
```

#### 1465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15755)

```diff
-             (0, jk.i)(Vh.reached)
+             (0, mA.i)(aK.reached)
```

#### 1466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15758) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15758)

```diff
-             xh("players")
+             pK("players")
```

#### 1467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15760` → after: `L15760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15760) · [Before (L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15760)

```diff
-             Bh
+             iK
```

#### 1468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15762)

```diff
-             xh("few players")
+             pK("few players")
```

#### 1469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15766) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15766)

```diff
-             xh("the usual number is about")
+             pK("the usual number is about")
```

#### 1470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15769) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15769)

```diff
-             hk(Vh.median)
+             aA(aK.median)
```

#### 1471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15771` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15771) · [Before (L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15771)

```diff
-             xh("this week")
+             pK("this week")
```

#### 1472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15774) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15774)

```diff
-             xh("the middle number this week is")
+             pK("the middle number this week is")
```

#### 1473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15777` → after: `L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15777) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15777)

```diff
-             hk(Vh.median)
+             aA(aK.median)
```

#### 1474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15779) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15779)

```diff
-             xh("and half are between")
+             pK("and half are between")
```

#### 1475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15782) · [Before (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15782)

```diff
-             hk(Vh.p25)
+             aA(aK.p25)
```

#### 1476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15785) · [Before (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15785)

```diff
-             xh("and")
+             pK("and")
```

#### 1477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15788) · [Before (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15788)

```diff
-             hk(Vh.p75)
+             aA(aK.p75)
```

#### 1478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15790) · [Before (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15790)

```diff
-               (0, jk.i)(Vh.players)
+               (0, mA.i)(aK.players)
```

#### 1479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15793) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15793)

```diff
-               xh("players")
+               pK("players")
```

#### 1480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15796) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15796)

```diff
-               hh
+               KK
```

#### 1481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15799) · [Before (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15799)

```diff
-             2 * Vh.count > Vh.total ? xh("most happen near") : xh("lots happen near")
+             2 * aK.count > aK.total ? pK("most happen near") : pK("lots happen near")
```

#### 1482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15802` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15802) · [Before (L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15802)

```diff
-             Vh.x + hh
+             aK.x + KK
```

#### 1483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15804) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15804)

```diff
-             Vh.z + hh
+             aK.z + KK
```

#### 1484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15806` → after: `L15806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15806) · [Before (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15806)

```diff
-             xh("this week")
+             pK("this week")
```

#### 1485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15809-L15812` → after: `L15809-L15812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15809-L15812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15809-L15812) · [Before (L15809-L15812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15809-L15812)

```diff
-             function(hh, bh) {
-               const Bh = bh > 0 ? Math.round(hh / bh * 100) : 0;
-               return String(hh > 0 ? Math.max(1, Bh) : 0)
-             }(Vh.count, Vh.total)
+             function(KK, wK) {
+               const iK = wK > 0 ? Math.round(KK / wK * 100) : 0;
+               return String(KK > 0 ? Math.max(1, iK) : 0)
+             }(aK.count, aK.total)
```

#### 1486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15815` → after: `L15815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15815) · [Before (L15815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15815)

```diff
-             xh("of every 100 in the past week happened at")
+             pK("of every 100 in the past week happened at")
```

#### 1487. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15818` → after: `L15818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15818) · [Before (L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15818)

```diff
-             Vh.x
+             aK.x
```

#### 1488. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15821` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15821) · [Before (L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15821)

```diff
-             xh("to")
+             pK("to")
```

#### 1489. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15824) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15824)

```diff
-             Vh.x + hh
+             aK.x + KK
```

#### 1490. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15826)

```diff
-             Vh.z
+             aK.z
```

#### 1491. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15829` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15829) · [Before (L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15829)

```diff
-             xh("to")
+             pK("to")
```

#### 1492. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15832` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15832) · [Before (L15832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15832)

```diff
-             Vh.z + hh
+             aK.z + KK
```

#### 1493. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15834-L15836` → after: `L15834-L15836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15834-L15836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15834-L15836) · [Before (L15834-L15836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15834-L15836)

```diff
-           `}}}Bh(10132);const uw=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,hl=/(\d+(?:\.\d+)?)\s?%/g,bl=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
-             ",Tl=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Wl}`,"
-             g "),Hl=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}iK(10394);const kY=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,lY=/(\d+(?:\.\d+)?)\s?%/g,nY=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
+             ",Wq=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Qq}`,"
+             g "),Uq=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1494. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15852` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15852) · [Before (L15852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15852)

```diff
-             `]$/g,"")})),...(null!==(bh=hh.calls)&&void 0!==bh?bh:[]).flatMap((hh=>{let{strings:bh}=hh;return bh})),...(null!==(Bh=hh.messages)&&void 0!==Bh?Bh:[]).map((hh=>{let{text:bh}=hh;return bh})),...hh.playerText,...hh.events.flatMap((hh=>{let{eventType:bh,values:Bh}=hh;re … [truncated]
+             `]$/g,"")})),...(null!==(wK=KK.calls)&&void 0!==wK?wK:[]).flatMap((KK=>{let{strings:wK}=KK;return wK})),...(null!==(iK=KK.messages)&&void 0!==iK?iK:[]).map((KK=>{let{text:wK}=KK;return wK})),...KK.playerText,...KK.events.flatMap((KK=>{let{eventType:wK,values:iK}=KK;re … [truncated]
```

#### 1495. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15857) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15857)

```diff
-             }( ? ![\\w$])`).test(hh)||(0,ek.i)(hh,new RegExp(`
+             }( ? ![\\w$])`).test(KK)||(0,TA.e)(KK,new RegExp(`
```

#### 1496. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15861) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15861)

```diff
-             s *= ( ? ![ => ])`),ek.o).length>0||Yo(hh,bh)||new RegExp(`( ? : ^ | [{
+             s *= ( ? ![ => ])`),TA.m).length>0||IU(KK,wK)||new RegExp(`( ? : ^ | [{
```

#### 1497. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15867` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15867) · [Before (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15867)

```diff
-                 `,"m").test(hh)}const Ll=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,pl=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                 `,"m").test(KK)}const Iq=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Lq=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1498. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15874)

```diff
-                       if (null === hh || null === bh || void 0 === bh || hh.length > jk.r || !hh.includes("/") || ! function(hh) {
+                       if (null === KK || null === wK || void 0 === wK || KK.length > mA.t || !KK.includes("/") || ! function(KK) {
```

#### 1499. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15882) · [Before (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15882)

```diff
-                           return !bh && !Bh && !(0, KZ.l)(hh)
+                           return !wK && !iK && !(0, qr.j)(KK)
```

#### 1500. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15884) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15884)

```diff
-                       const xh = [...bh.playerText, ...(null !== (Bh = bh.messages) && void 0 !== Bh ? Bh : []).map((hh => {
+                       const pK = [...wK.playerText, ...(null !== (iK = wK.messages) && void 0 !== iK ? iK : []).map((KK => {
```

#### 1501. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15893-L15894` → after: `L15893-L15894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15893-L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15893-L15894) · [Before (L15893-L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15893-L15894)

```diff
-                         const hh = null !== (kh = null !== (Oh = null !== (vh = Zh[1]) && void 0 !== vh ? vh : Zh[2]) && void 0 !== Oh ? Oh : Zh[3]) && void 0 !== kh ? kh : Zh[4];
-                         for (const [bh] of(0, ek.i)(hh, Ll, (0, ek.n)("\\w/:."))) {
+                         const KK = null !== (AK = null !== (XK = null !== (VK = rK[1]) && void 0 !== VK ? VK : rK[2]) && void 0 !== XK ? XK : rK[3]) && void 0 !== AK ? AK : rK[4];
+                         for (const [wK] of(0, TA.e)(KK, Iq, (0, TA.l)("\\w/:."))) {
```

#### 1502. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15903` → after: `L15903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15903) · [Before (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15903)

```diff
-                       return `(?:${hh.split("|").map((hh=>`[${hh[0].toUpperCase()}${hh[0]}]${hh.slice(1)}`)).join("|")})`
+                       return `(?:${KK.split("|").map((KK=>`[${KK[0].toUpperCase()}${KK[0]}]${KK.slice(1)}`)).join("|")})`
```

#### 1503. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15908)

```diff
-                       gl = `${Nl}(?:\\s+(?:${Nl}|\\d{1,3}))*`,
+                       Jq = `${Dq}(?:\\s+(?:${Dq}|\\d{1,3}))*`,
```

#### 1504. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15913-L15915` → after: `L15913-L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15913-L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15913-L15915) · [Before (L15913-L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15913-L15915)

```diff
-                       cl = new RegExp(`\\b${Sl}\\s+${al}the\\s+((?:(?:${zl})\\s+){1,3}(?:[a-z]+\\s+)?(?:${Fl}))\\b`, "gi"),
-                       Dl = new RegExp(`\\b${Sl}\\s+${al}(?:(the|a|an)\\s+)?(${gl}(?:\\s+(?:${Fl}))?)(?![\\w'\u2019-])`, "g"),
-                       jl = new RegExp(`\\b${Jl("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${gl}(?:\\s+(?:${Fl}))?|(?:(?:${zl}) … [truncated]
+                       eq = new RegExp(`\\b${bq}\\s+${Cq}the\\s+((?:(?:${fq})\\s+){1,3}(?:[a-z]+\\s+)?(?:${Mq}))\\b`, "gi"),
+                       oq = new RegExp(`\\b${bq}\\s+${Cq}(?:(the|a|an)\\s+)?(${Jq}(?:\\s+(?:${Mq}))?)(?![\\w'\u2019-])`, "g"),
+                       Fq = new RegExp(`\\b${Nq("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${Jq}(?:\\s+(?:${Mq}))?|(?:(?:${fq}) … [truncated]
```

#### 1505. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15927` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15927) · [Before (L15927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15927)

```diff
-                       return (null !== (bh = null === (Bh = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : "").trim()
+                       return (null !== (wK = null === (iK = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : "").trim()
```

#### 1506. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15931) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15931)

```diff
-                       return hh.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((hh => "" !== hh)).map((hh => hh.length > 4 && hh.endsWith("ies") ? `${hh.slice(0,-3)}y` : hh.length > 3 && /[^s]s$/.test(hh) ? hh.slice(0, -1) : hh))
+                       return KK.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((KK => "" !== KK)).map((KK => KK.length > 4 && KK.endsWith("ies") ? `${KK.slice(0,-3)}y` : KK.length > 3 && /[^s]s$/.test(KK) ? KK.slice(0, -1) : KK))
```

#### 1507. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15935-L15936` → after: `L15935-L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15935-L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15935-L15936) · [Before (L15935-L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15935-L15936)

```diff
-                       const Bh = bh.map((hh => hh.length > 2 && /[^aeiou]y$/.test(hh) ? `${(0,jk.h)(hh.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(hh) ? `${(0,jk.h)(hh.slice(0,-1))}(?:e?s|e)?` : `${(0,jk.h)(hh)}(?:e?s)?`)).join("[\\s_-]*");
-                       return (0, ek.i)(hh, new RegExp(`${Bh}(?![a-z\\d])`), (0, ek.n)("a-z\\d")).length > 0
+                       const iK = wK.map((KK => KK.length > 2 && /[^aeiou]y$/.test(KK) ? `${(0,mA.h)(KK.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(KK) ? `${(0,mA.h)(KK.slice(0,-1))}(?:e?s|e)?` : `${(0,mA.h)(KK)}(?:e?s)?`)).join("[\\s_-]*");
+                       return (0, TA.e)(KK, new RegExp(`${iK}(?![a-z\\d])`), (0, TA.l)("a-z\\d")).length > 0
```

#### 1508. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15945) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15945)

```diff
-                         kh = new RegExp(`^(?:${Fl})$`).test(Vh) && Bh.length > 1 ? Bh.slice(0, -1) : Bh,
+                         AK = new RegExp(`^(?:${Mq})$`).test(aK) && iK.length > 1 ? iK.slice(0, -1) : iK,
```

#### 1509. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15969)

```diff
-                       if ((null !== (Bh = hh.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Bh ? Bh : []).length >= 3 && ! function(hh) {
+                       if ((null !== (iK = KK.match(/[A-Za-z][\w'-]*/g)) && void 0 !== iK ? iK : []).length >= 3 && ! function(KK) {
```

#### 1510. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15971)

```diff
-                           const Bh = null !== (bh = hh.replace(rl, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== bh ? bh : [],
+                           const iK = null !== (wK = KK.replace(Sq, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== wK ? wK : [],
```

#### 1511. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15978) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15978)

```diff
-                           if ((!/^[A-Z]/.test(Oh[0]) || Ul.test(hh.slice(0, Oh.index))) && BC(bh)) Vh(bh, Oh.index + Oh[0].length - bh.length, null !== (kh = Oh[1]) && void 0 !== kh ? kh : null)
+                           if ((!/^[A-Z]/.test(XK[0]) || mq.test(KK.slice(0, XK.index))) && Bq(wK)) aK(wK, XK.index + XK[0].length - wK.length, null !== (AK = XK[1]) && void 0 !== AK ? AK : null)
```

#### 1512. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15985) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15985)

```diff
-                       const Bh = null !== (bh = ul(hh).pop()) && void 0 !== bh ? bh : "";
+                       const iK = null !== (wK = kq(KK).pop()) && void 0 !== wK ? wK : "";
```

#### 1513. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15994` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L15994) · [Before (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L15994)

```diff
-                           Bh.push(null !== (xh = null !== (Vh = bh[1]) && void 0 !== Vh ? Vh : bh[2]) && void 0 !== xh ? xh : bh[3])
+                           iK.push(null !== (pK = null !== (aK = wK[1]) && void 0 !== aK ? aK : wK[2]) && void 0 !== pK ? pK : wK[3])
```

#### 1514. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16000` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L16000) · [Before (L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L16000)

```diff
-                         Bh.push(null !== (kh = Oh[1]) && void 0 !== kh ? kh : Oh[2])
+                         iK.push(null !== (AK = XK[1]) && void 0 !== AK ? AK : XK[2])
```

#### 1515. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L16032` → after: `L16032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R16032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L16032) · [Before (L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L16032)

```diff
-                       const Bh = null !== (bh = ul(hh).pop()) && void 0 !== bh ? bh : "";
+                       const iK = null !== (wK = kq(KK).pop()) && void 0 !== wK ? wK : "";
```
