# Changed — Bundle Modifications Report (Part 016 / 135)

- **Updated at**: `2026-12-30T12:28 JST`
- **Part**: `16 / 135` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (vzkonn.8dead62b → 49qi7v.a32b8f7a · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2787 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1897. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20807-L20811` → after: `L20807-L20811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20807-L20811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20807-L20811) · [Before (L20807-L20811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20807-L20811)

```diff
-                       ya = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-                       Pa = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-                       ra = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
-                     const Ua = [function(hh, bh) {
-                       return ol(hh, bh.goodStages).flatMap((Bh => {
+                       eM = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+                       oM = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+                       FM = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+                     const ZM = [function(KK, wK) {
+                       return rq(KK, wK.goodStages).flatMap((iK => {
```

#### 1898. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20813-L20821` → after: `L20813-L20821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20813-L20821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20813-L20821) · [Before (L20813-L20821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20813-L20821)

```diff
-                           start: xh,
-                           end: Vh
-                         } = Bh;
-                         const kh = hh.slice(xh, Vh),
-                           Oh = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(kh);
-                         if (null !== Oh) return [{
-                           start: xh,
-                           end: xh + Oh[0].length,
-                           text: Ia("some", kh),
+                           start: pK,
+                           end: aK
+                         } = iK;
+                         const AK = KK.slice(pK, aK),
+                           XK = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(AK);
+                         if (null !== XK) return [{
+                           start: pK,
+                           end: pK + XK[0].length,
+                           text: qM("some", AK),
```

#### 1899. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20824-L20832` → after: `L20824-L20832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20824-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20824-L20832) · [Before (L20824-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20824-L20832)

```diff
-                         const vh = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(kh);
-                         if (null === vh) return [];
-                         const Zh = vh[2],
-                           Rh = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(hh.slice(Vh));
-                         if (null !== Rh && "sessions" === ia(Ca(bh.facts, Rh[1])) && function(hh, bh, Bh, xh, Vh) {
-                             const kh = hh.slice(Bh),
-                               Oh = oa.find((hh => {
-                                 let [bh] = hh;
-                                 return bh.test(kh)
+                         const VK = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(AK);
+                         if (null === VK) return [];
+                         const rK = VK[2],
+                           QK = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(KK.slice(aK));
+                         if (null !== QK && "sessions" === tM(jM(wK.facts, QK[1])) && function(KK, wK, iK, pK, aK) {
+                             const AK = KK.slice(iK),
+                               XK = pM.find((KK => {
+                                 let [wK] = KK;
+                                 return wK.test(AK)
```

#### 1900. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20834-L20845` → after: `L20834-L20845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20834-L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20834-L20845) · [Before (L20834-L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20834-L20845)

```diff
-                               vh = /[,;:](?=\s)|[.!?](?!\d)/.exec(kh),
-                               Zh = kh.slice(0, null === vh ? kh.length : vh.index),
-                               Rh = Xa.test(Zh) || Vh.facts.stepNames.some((hh => wa(Zh, hh))),
-                               nh = Ca(Vh.facts, xh).map((hh => "sessions" === hh.noun ? hh.side : null));
-                             if (void 0 === Oh || Rh || !nh.every((hh => null === hh || hh === Oh[2]))) return !1;
-                             const oh = `${hh.slice(0,bh)}${xh}% of players${hh.slice(Bh)}`,
-                               Wh = Ja(oh, Vh).find((hh => hh.start === bh));
-                             return void 0 !== Wh && Sa(oh, Wh, Vh, !1).length > 0
-                           }(hh, xh, Vh + Rh[0].length, Rh[1], bh)) return [{
-                           start: xh,
-                           end: Vh + Rh[0].length,
-                           text: `${Rh[1]}% of players`,
+                               VK = /[,;:](?=\s)|[.!?](?!\d)/.exec(AK),
+                               rK = AK.slice(0, null === VK ? AK.length : VK.index),
+                               QK = QM.test(rK) || aK.facts.stepNames.some((KK => vM(rK, KK))),
+                               WK = jM(aK.facts, pK).map((KK => "sessions" === KK.noun ? KK.side : null));
+                             if (void 0 === XK || QK || !WK.every((KK => null === KK || KK === XK[2]))) return !1;
+                             const UK = `${KK.slice(0,wK)}${pK}% of players${KK.slice(iK)}`,
+                               vK = gM(UK, aK).find((KK => KK.start === wK));
+                             return void 0 !== vK && IM(UK, vK, aK, !1).length > 0
+                           }(KK, pK, aK + QK[0].length, QK[1], wK)) return [{
+                           start: pK,
+                           end: aK + QK[0].length,
+                           text: `${QK[1]}% of players`,
```

#### 1901. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20848-L20852` → after: `L20848-L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20848-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20848-L20852) · [Before (L20848-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20848-L20852)

```diff
-                         const nh = (0, ek.i)(function(hh, bh) {
-                             return hh.slice(...(0, jk.L)(hh, bh))
-                           }(hh, xh), Va, ek.q).map((hh => Number(hh[1]))),
-                           oh = null === Rh ? Math.max(...nh) : Number(Rh[1]),
-                           Wh = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Zh);
+                         const WK = (0, TA.e)(function(KK, wK) {
+                             return KK.slice(...(0, mA.H)(KK, wK))
+                           }(KK, pK), kJ, TA.o).map((KK => Number(KK[1]))),
+                           UK = null === QK ? Math.max(...WK) : Number(QK[1]),
+                           vK = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(rK);
```

#### 1902. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20854-L20856` → after: `L20854-L20856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20854-L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20854-L20856) · [Before (L20854-L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20854-L20856)

```diff
-                           start: xh,
-                           end: Vh,
-                           text: Ia((oh >= 45 ? "nearly half of" : oh >= 30 ? Wh ? "many of" : "many" : Wh ? "some of" : "some") + Zh, kh),
+                           start: pK,
+                           end: aK,
+                           text: qM((UK >= 45 ? "nearly half of" : UK >= 30 ? vK ? "many of" : "many" : vK ? "some of" : "some") + rK, AK),
```

#### 1903. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20860-L20867` → after: `L20860-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20860-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20860-L20867) · [Before (L20860-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20860-L20867)

```diff
-                     }, function(hh, bh) {
-                       const Bh = [...bh.facts.shares].flatMap((hh => {
-                         let [bh, Bh] = hh;
-                         return Bh.flatMap((hh => {
-                           if ("players" !== hh.noun || null === hh.step) return [];
-                           const Bh = [hh.step.from, hh.step.to].flatMap((hh => {
-                             const bh = null === hh || void 0 === hh ? void 0 : hh.split(": ")[1];
-                             return null === hh ? [] : void 0 !== bh && /^[a-z_]{4,}$/i.test(bh) ? [hh, bh] : [hh]
+                     }, function(KK, wK) {
+                       const iK = [...wK.facts.shares].flatMap((KK => {
+                         let [wK, iK] = KK;
+                         return iK.flatMap((KK => {
+                           if ("players" !== KK.noun || null === KK.step) return [];
+                           const iK = [KK.step.from, KK.step.to].flatMap((KK => {
+                             const wK = null === KK || void 0 === KK ? void 0 : KK.split(": ")[1];
+                             return null === KK ? [] : void 0 !== wK && /^[a-z_]{4,}$/i.test(wK) ? [KK, wK] : [KK]
```

#### 1904. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20870-L20871` → after: `L20870-L20871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20870-L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20870-L20871) · [Before (L20870-L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20870-L20871)

```diff
-                             value: bh,
-                             names: Bh
+                             value: wK,
+                             names: iK
```

#### 1905. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20873-L20874` → after: `L20873-L20874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20873-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20873-L20874) · [Before (L20873-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20873-L20874)

```diff
-                             value: 100 - bh,
-                             names: Bh
+                             value: 100 - wK,
+                             names: iK
```

#### 1906. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20878-L20879` → after: `L20878-L20879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20878-L20879) · [Before (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20878-L20879)

```diff
-                       return lJ(hh, bh.facts.timeMarks, Bh, wa).map((hh => ({
-                         ...hh,
+                       return sD(KK, wK.facts.timeMarks, iK, vM).map((KK => ({
+                         ...KK,
```

#### 1907. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20882-L20886` → after: `L20882-L20886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20882-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20882-L20886) · [Before (L20882-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20882-L20886)

```diff
-                     }, function(hh, bh) {
-                       return [...Ja(hh, bh).flatMap((Bh => Sa(hh, Bh, bh, !1))), ...Ja(hh, bh, !0).flatMap((Bh => Sa(hh, Bh, bh, !0)))]
-                     }, function(hh, bh) {
-                       return Ja(hh, bh).flatMap((Bh => {
-                         var xh;
+                     }, function(KK, wK) {
+                       return [...gM(KK, wK).flatMap((iK => IM(KK, iK, wK, !1))), ...gM(KK, wK, !0).flatMap((iK => IM(KK, iK, wK, !0)))]
+                     }, function(KK, wK) {
+                       return gM(KK, wK).flatMap((iK => {
+                         var pK;
```

#### 1908. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20888-L20901` → after: `L20888-L20901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20888-L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20888-L20901) · [Before (L20888-L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20888-L20901)

```diff
-                           start: Vh,
-                           end: kh,
-                           facts: Oh
-                         } = Bh;
-                         const vh = Qa(Oh);
-                         if (null === vh || !vh.isLost || null === vh.to) return [];
-                         const Zh = `\`?(?:${[vh.from,vh.to].flatMap((hh=>null===hh?[]:[Ka(hh)])).join("|")})\`?`,
-                           Rh = null === (xh = /(\d+)$/.exec(vh.to)) || void 0 === xh ? void 0 : xh[1],
-                           nh = new RegExp(`^((?:\\s+of\\s+${Oa}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Zh})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
-                         if (null === nh || !ta.test(hh.slice(kh + nh[0].length))) return [];
-                         return "" === nh[1] && /^\s+(?:drop|drops)\b/i.test(nh[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(hh.slice(0, Vh)) ? [] : [{
-                           start: kh,
-                           end: kh + nh[0].length,
-                           text: `${nh[1]} didn't reach ${la(vh.to,bh.markdown)}`,
+                           start: aK,
+                           end: AK,
+                           facts: XK
+                         } = iK;
+                         const VK = cM(XK);
+                         if (null === VK || !VK.isLost || null === VK.to) return [];
+                         const rK = `\`?(?:${[VK.from,VK.to].flatMap((KK=>null===KK?[]:[WM(KK)])).join("|")})\`?`,
+                           QK = null === (pK = /(\d+)$/.exec(VK.to)) || void 0 === pK ? void 0 : pK[1],
+                           WK = new RegExp(`^((?:\\s+of\\s+${nJ}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${rK})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
+                         if (null === WK || !VM.test(KK.slice(AK + WK[0].length))) return [];
+                         return "" === WK[1] && /^\s+(?:drop|drops)\b/i.test(WK[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(KK.slice(0, aK)) ? [] : [{
+                           start: AK,
+                           end: AK + WK[0].length,
+                           text: `${WK[1]} didn't reach ${sM(VK.to,wK.markdown)}`,
```

#### 1909. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20905-L20907` → after: `L20905-L20907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20905-L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20905-L20907) · [Before (L20905-L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20905-L20907)

```diff
-                     }, function(hh, bh) {
-                       return Ja(hh, bh).flatMap((Bh => {
-                         var xh, Vh;
+                     }, function(KK, wK) {
+                       return gM(KK, wK).flatMap((iK => {
+                         var pK, aK;
```

#### 1910. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20909-L20923` → after: `L20909-L20923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20909-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20909-L20923) · [Before (L20909-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20909-L20923)

```diff
-                           end: kh,
-                           facts: Oh,
-                           sentence: vh
-                         } = Bh;
-                         const Zh = Qa(Oh),
-                           Rh = new RegExp(`^(\\s+of\\s+)${Oa}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(hh.slice(kh));
-                         if (null === Zh || null === Zh.from || null === Zh.to || null === Rh) return [];
-                         const nh = Ya(Zh.to),
-                           oh = bh.facts.stepNames.some((hh => Ya(hh) !== nh && wa(vh, hh))),
-                           Wh = null === (xh = /(\d+)$/.exec(Zh.from)) || void 0 === xh ? void 0 : xh[1],
-                           Th = void 0 !== Wh && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${Wh}(?![\\d%])`, "i").test(vh);
-                         if (!wa(vh, Zh.to) || oh || Th || fa.test(vh)) return [];
-                         const Hh = ma(vh, Zh.to, "i")[0][0],
-                           th = /^[^:`]*$/.test(Zh.from) ? Zh.from : null === (Vh = /^(.+?):\s*(\d+)$/.exec(Zh.from)) || void 0 === Vh ? void 0 : Vh.slice(1).join(" "),
-                           fh = void 0 === th || /[:`]/.test(Hh) ? la(Zh.from, bh.markdown) : th;
+                           end: AK,
+                           facts: XK,
+                           sentence: VK
+                         } = iK;
+                         const rK = cM(XK),
+                           QK = new RegExp(`^(\\s+of\\s+)${nJ}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(KK.slice(AK));
+                         if (null === rK || null === rK.from || null === rK.to || null === QK) return [];
+                         const WK = RM(rK.to),
+                           UK = wK.facts.stepNames.some((KK => RM(KK) !== WK && vM(VK, KK))),
+                           vK = null === (pK = /(\d+)$/.exec(rK.from)) || void 0 === pK ? void 0 : pK[1],
+                           sK = void 0 !== vK && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${vK}(?![\\d%])`, "i").test(VK);
+                         if (!vM(VK, rK.to) || UK || sK || rM.test(VK)) return [];
+                         const jK = UM(VK, rK.to, "i")[0][0],
+                           tK = /^[^:`]*$/.test(rK.from) ? rK.from : null === (aK = /^(.+?):\s*(\d+)$/.exec(rK.from)) || void 0 === aK ? void 0 : aK.slice(1).join(" "),
+                           RK = void 0 === tK || /[:`]/.test(jK) ? sM(rK.from, wK.markdown) : tK;
```

#### 1911. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20925-L20927` → after: `L20925-L20927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20925-L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20925-L20927) · [Before (L20925-L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20925-L20927)

```diff
-                           start: kh,
-                           end: kh + Rh[0].length,
-                           text: `${Rh[1]}players who reached ${fh}`,
+                           start: AK,
+                           end: AK + QK[0].length,
+                           text: `${QK[1]}players who reached ${RK}`,
```

#### 1912. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20931` → after: `L20931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20931) · [Before (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20931)

```diff
-                     }, function(hh, bh) {
+                     }, function(KK, wK) {
```

#### 1913. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20933-L20937` → after: `L20933-L20937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20933-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20933-L20937) · [Before (L20933-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20933-L20937)

```diff
-                         periods: Bh,
-                         wholeCounts: xh
-                       } = bh.facts, Vh = pa(hh);
-                       return [...zX(hh, Bh.allTimeCounts, xh, Vh).map((hh => ({
-                         ...hh,
+                         periods: iK,
+                         wholeCounts: pK
+                       } = wK.facts, aK = uM(KK);
+                       return [...oc(KK, iK.allTimeCounts, pK, aK).map((KK => ({
+                         ...KK,
```

#### 1914. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20939-L20940` → after: `L20939-L20940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20939-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20939-L20940) · [Before (L20939-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20939-L20940)

```diff
-                       }))), ...jX(hh, xh, Vh).map((hh => ({
-                         ...hh,
+                       }))), ...xc(KK, pK, aK).map((KK => ({
+                         ...KK,
```

#### 1915. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20943-L20945` → after: `L20943-L20945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20943-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20943-L20945) · [Before (L20943-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20943-L20945)

```diff
-                     }, function(hh, bh) {
-                       return XS(hh, bh.facts.eventTimes, pa(hh)).map((hh => ({
-                         ...hh,
+                     }, function(KK, wK) {
+                       return QJ(KK, wK.facts.eventTimes, uM(KK)).map((KK => ({
+                         ...KK,
```

#### 1916. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20948` → after: `L20948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20948) · [Before (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20948)

```diff
-                     }, function(hh, bh) {
+                     }, function(KK, wK) {
```

#### 1917. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20950-L20971` → after: `L20950-L20971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20950-L20971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20950-L20971) · [Before (L20950-L20971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20950-L20971)

```diff
-                         checked: Bh,
-                         facts: xh
-                       } = bh;
-                       if (null === Bh) return [];
-                       const Vh = pa(hh);
-                       return dt(hh, Bh).flatMap((bh => {
-                         var Bh;
-                         const kh = bh.index + bh.raw.length;
-                         if (bh.isChecked || !da(bh.index, kh, Vh)) return [];
-                         if (Da.test(hh.slice(Math.max(0, bh.index - 20), bh.index)) || ja.test(hh.slice(kh)) || WJ(hh, bh.index, kh)) return [];
-                         const Oh = bh.raw.endsWith("%"),
-                           vh = Oh ? Number(bh.raw.slice(0, -1)) : aa(bh.raw);
-                         if (null === vh || !Oh && (vh < 1e3 || /k$/i.test(bh.raw))) return [];
-                         const Zh = (Oh ? [...xh.shares.keys()] : [...xh.periods.counts]).filter((hh => Oh ? Math.abs(hh - vh) <= 2 : Math.abs(hh - vh) <= .03 * hh)),
-                           Rh = Oh && [...xh.shares.keys()].some((hh => Math.abs(100 - hh - vh) < .5));
-                         if (1 !== Zh.length || Rh) return [];
- ... (6 more removed lines; see GitHub link above)
+                         checked: iK,
+                         facts: pK
+                       } = wK;
+                       if (null === iK) return [];
+                       const aK = uM(KK);
+                       return Dt(KK, iK).flatMap((wK => {
+                         var iK;
+                         const AK = wK.index + wK.raw.length;
+                         if (wK.isChecked || !YM(wK.index, AK, aK)) return [];
+                         if (MM.test(KK.slice(Math.max(0, wK.index - 20), wK.index)) || OM.test(KK.slice(AK)) || aD(KK, wK.index, AK)) return [];
+                         const XK = wK.raw.endsWith("%"),
+                           VK = XK ? Number(wK.raw.slice(0, -1)) : LM(wK.raw);
+                         if (null === VK || !XK && (VK < 1e3 || /k$/i.test(wK.raw))) return [];
+                         const rK = (XK ? [...pK.shares.keys()] : [...pK.periods.counts]).filter((KK => XK ? Math.abs(KK - VK) <= 2 : Math.abs(KK - VK) <= .03 * KK)),
+                           QK = XK && [...pK.shares.keys()].some((KK => Math.abs(100 - KK - VK) < .5));
+                         if (1 !== rK.length || QK) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1918. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20975` → after: `L20975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20975) · [Before (L20975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20975)

```diff
-                     }, function(hh, bh) {
+                     }, function(KK, wK) {
```

#### 1919. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20977-L20988` → after: `L20977-L20988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20977-L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20977-L20988) · [Before (L20977-L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20977-L20988)

```diff
-                         allTimeCounts: Bh,
-                         weeklyCounts: xh
-                       } = bh.facts.periods;
-                       if (0 === Bh.size) return [];
-                       const Vh = pa(hh),
-                         kh = dt(hh, new Set).flatMap((hh => {
-                           const bh = aa(hh.raw),
-                             Bh = hh.index + hh.raw.length;
-                           return null !== bh && da(hh.index, Bh, Vh) ? [{
-                             ...hh,
-                             value: bh,
-                             end: Bh
+                         allTimeCounts: iK,
+                         weeklyCounts: pK
+                       } = wK.facts.periods;
+                       if (0 === iK.size) return [];
+                       const aK = uM(KK),
+                         AK = Dt(KK, new Set).flatMap((KK => {
+                           const wK = LM(KK.raw),
+                             iK = KK.index + KK.raw.length;
+                           return null !== wK && YM(KK.index, iK, aK) ? [{
+                             ...KK,
+                             value: wK,
+                             end: iK
```

#### 1920. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20991-L20999` → after: `L20991-L20999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20991-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L20991-L20999) · [Before (L20991-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L20991-L20999)

```diff
-                         Oh = [],
-                         vh = new Set;
-                       for (const Zh of kh) {
-                         const [bh, Vh] = (0, jk.L)(hh, Zh.index), Rh = hh.slice(bh, Vh), nh = bh + Math.max(0, ...[...hh.slice(bh, Zh.index).matchAll(/[,;:]\s/g)].map((hh => hh.index + 2))), oh = /[,;:]\s/.exec(hh.slice(Zh.end, Vh)), Wh = hh.slice(nh, null === oh ? Vh : Zh.end +  … [truncated]
-                         if (Bh.has(Zh.value) && !Th && !Hh && !/^\s*\(?\s*all[- ]time/i.test(hh.slice(Zh.end)) && (Oh.push(ca(hh, Zh.end, "all time")), !vh.has(bh) && !ga.test(Rh))) {
-                           vh.add(bh);
-                           for (const Bh of kh) {
-                             const kh = Bh.value >= 100 && !sa.test(hh.slice(Bh.end));
-                             Bh.index >= bh && Bh.end <= Vh && xh.has(Bh.value) && kh && Oh.push(ca(hh, Bh.end, "this week"))
+                         XK = [],
+                         VK = new Set;
+                       for (const rK of AK) {
+                         const [wK, aK] = (0, mA.H)(KK, rK.index), QK = KK.slice(wK, aK), WK = wK + Math.max(0, ...[...KK.slice(wK, rK.index).matchAll(/[,;:]\s/g)].map((KK => KK.index + 2))), UK = /[,;:]\s/.exec(KK.slice(rK.end, aK)), vK = KK.slice(WK, null === UK ? aK : rK.end +  … [truncated]
+                         if (iK.has(rK.value) && !sK && !jK && !/^\s*\(?\s*all[- ]time/i.test(KK.slice(rK.end)) && (XK.push(JM(KK, rK.end, "all time")), !VK.has(wK) && !hM.test(QK))) {
+                           VK.add(wK);
+                           for (const iK of AK) {
+                             const AK = iK.value >= 100 && !bM.test(KK.slice(iK.end));
+                             iK.index >= wK && iK.end <= aK && pK.has(iK.value) && AK && XK.push(JM(KK, iK.end, "this week"))
```

#### 1921. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21003-L21004` → after: `L21003-L21004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21003-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21003-L21004) · [Before (L21003-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21003-L21004)

```diff
-                       return Oh
-                     }, function(hh, bh) {
+                       return XK
+                     }, function(KK, wK) {
```

#### 1922. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21006-L21022` → after: `L21006-L21022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21006-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21006-L21022) · [Before (L21006-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21006-L21022)

```diff
-                         playsPerPlayer: Bh,
-                         playsPerPlayerShares: xh
-                       } = bh.facts.periods;
-                       if (0 === Bh.size) return [];
-                       const Vh = pa(hh);
-                       return (0, ek.i)(hh, /(\d+(?:\.\d+)?)(%?)/g, ek.q).flatMap((bh => {
-                         var kh, Oh, vh;
-                         const Zh = Number(bh[1]),
-                           Rh = bh.index + bh[0].length;
-                         if (!da(bh.index, Rh, Vh)) return [];
-                         const nh = hh.slice(Rh);
-                         if ("%" === bh[2]) {
-                           const hh = xh.has(Zh) ? ra.exec(nh) : null;
-                           return null === hh ? [] : [{
-                             start: Rh,
-                             end: Rh + hh[0].length,
- ... (1 more removed lines; see GitHub link above)
+                         playsPerPlayer: iK,
+                         playsPerPlayerShares: pK
+                       } = wK.facts.periods;
+                       if (0 === iK.size) return [];
+                       const aK = uM(KK);
+                       return (0, TA.e)(KK, /(\d+(?:\.\d+)?)(%?)/g, TA.o).flatMap((wK => {
+                         var AK, XK, VK;
+                         const rK = Number(wK[1]),
+                           QK = wK.index + wK[0].length;
+                         if (!YM(wK.index, QK, aK)) return [];
+                         const WK = KK.slice(QK);
+                         if ("%" === wK[2]) {
+                           const KK = pK.has(rK) ? FM.exec(WK) : null;
+                           return null === KK ? [] : [{
+                             start: QK,
+                             end: QK + KK[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1923. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21026-L21032` → after: `L21026-L21032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21026-L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21026-L21032) · [Before (L21026-L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21026-L21032)

```diff
-                         const oh = 10 ** (null !== (kh = null === (Oh = bh[1].split(".")[1]) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0);
-                         if (![...Bh].some((hh => Math.round(hh * oh) === Math.round(Zh * oh)))) return [];
-                         const Wh = Pa.exec(nh);
-                         if (null !== Wh) return [{
-                           start: Rh,
-                           end: Rh + Wh[0].length,
-                           text: `${Wh[1]}plays`,
+                         const UK = 10 ** (null !== (AK = null === (XK = wK[1].split(".")[1]) || void 0 === XK ? void 0 : XK.length) && void 0 !== AK ? AK : 0);
+                         if (![...iK].some((KK => Math.round(KK * UK) === Math.round(rK * UK)))) return [];
+                         const vK = oM.exec(WK);
+                         if (null !== vK) return [{
+                           start: QK,
+                           end: QK + vK[0].length,
+                           text: `${vK[1]}plays`,
```

#### 1924. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21035-L21037` → after: `L21035-L21037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21035-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21035-L21037) · [Before (L21035-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21035-L21037)

```diff
-                         const Th = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(nh) ? ya.exec(hh.slice(0, bh.index)) : null;
-                         if (null === Th) return [];
-                         const Hh = Ga[Th[1].toLowerCase().replace(/\s+/g, " ")];
+                         const sK = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(WK) ? eM.exec(KK.slice(0, wK.index)) : null;
+                         if (null === sK) return [];
+                         const jK = fM[sK[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1925. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21039-L21041` → after: `L21039-L21041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21039-L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21039-L21041) · [Before (L21039-L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21039-L21041)

```diff
-                           start: bh.index - Th[0].length,
-                           end: bh.index,
-                           text: `${Ia(Hh,Th[1])} ${null!==(vh=Th[2])&&void 0!==vh?vh:""}`,
+                           start: wK.index - sK[0].length,
+                           end: wK.index,
+                           text: `${qM(jK,sK[1])} ${null!==(VK=sK[2])&&void 0!==VK?VK:""}`,
```

#### 1926. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21047-L21050` → after: `L21047-L21050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21047-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21047-L21050) · [Before (L21047-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21047-L21050)

```diff
-                     function Aa(hh, bh) {
-                       const Bh = hh.split("\n");
-                       let xh = !1;
-                       return Bh.map(((hh, Vh) => nZ.test(hh) ? (xh = !xh && oZ(Bh, Vh, Bh.length), hh) : xh ? hh : bh(hh))).join("\n")
+                     function xM(KK, wK) {
+                       const iK = KK.split("\n");
+                       let pK = !1;
+                       return iK.map(((KK, aK) => sr.test(KK) ? (pK = !pK && jr(iK, aK, iK.length), KK) : pK ? KK : wK(KK))).join("\n")
```

#### 1927. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21053-L21058` → after: `L21053-L21058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21053-L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21053-L21058) · [Before (L21053-L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21053-L21058)

```diff
-                     function Ma(hh, bh, Bh) {
-                       const xh = [],
-                         Vh = {
-                           facts: bh,
-                           goodStages: Bh,
-                           markdown: hh,
+                     function yM(KK, wK, iK) {
+                       const pK = [],
+                         aK = {
+                           facts: wK,
+                           goodStages: iK,
+                           markdown: KK,
```

#### 1928. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21062-L21073` → after: `L21062-L21073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21062-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21062-L21073) · [Before (L21062-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21062-L21073)

```diff
-                         kh = Aa(hh, (hh => Ua.reduce(((hh, bh) => function(hh, bh, Bh) {
-                           const xh = pa(hh);
-                           let Vh = "",
-                             kh = 0;
-                           for (const Oh of [...bh].sort(((hh, bh) => hh.start - bh.start))) {
-                             if (Oh.start < kh || !da(Oh.start, Oh.end, xh)) continue;
-                             const bh = hh.slice(Oh.start, Oh.end);
-                             bh !== Oh.text && (Bh.push({
-                               kind: Oh.kind,
-                               from: bh.trim(),
-                               to: Oh.text.trim()
-                             }), Vh += hh.slice(kh, Oh.start) + Oh.text, kh = Oh.end)
+                         AK = xM(KK, (KK => ZM.reduce(((KK, wK) => function(KK, wK, iK) {
+                           const pK = uM(KK);
+                           let aK = "",
+                             AK = 0;
+                           for (const XK of [...wK].sort(((KK, wK) => KK.start - wK.start))) {
+                             if (XK.start < AK || !YM(XK.start, XK.end, pK)) continue;
+                             const wK = KK.slice(XK.start, XK.end);
+                             wK !== XK.text && (iK.push({
+                               kind: XK.kind,
+                               from: wK.trim(),
+                               to: XK.text.trim()
+                             }), aK += KK.slice(AK, XK.start) + XK.text, AK = XK.end)
```

#### 1929. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21075-L21076` → after: `L21075-L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21075-L21076) · [Before (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21075-L21076)

```diff
-                           return Vh + hh.slice(kh)
-                         }(hh, bh(hh, Vh), xh)), hh)));
+                           return aK + KK.slice(AK)
+                         }(KK, wK(KK, aK), pK)), KK)));
```

#### 1930. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21078-L21094` → after: `L21078-L21094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21078-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21078-L21094) · [Before (L21078-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21078-L21094)

```diff
-                         markdown: kh,
-                         repairs: xh
-                       }
-                     }
-                     const Ea = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       ua = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function hN(hh, bh) {
-                       const Bh = [];
-                       return Aa(hh, (hh => {
-                         const xh = hh.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const Vh of dt(xh, bh)) {
-                           const hh = xh.slice(Vh.index + Vh.raw.length, Vh.index + Vh.raw.length + 40),
-                             bh = Vh.raw.endsWith("%") && !ua.test(hh);
-                           Bh.push({
-                             isChecked: Vh.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                         markdown: AK,
+                         repairs: pK
+                       }
+                     }
+                     const zM = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                       SM = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                     function mM(KK, wK) {
+                       const iK = [];
+                       return xM(KK, (KK => {
+                         const pK = KK.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                         for (const aK of Dt(pK, wK)) {
+                           const KK = pK.slice(aK.index + aK.raw.length, aK.index + aK.raw.length + 40),
+                             wK = aK.raw.endsWith("%") && !SM.test(KK);
+                           iK.push({
+                             isChecked: aK.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1931. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21097-L21123` → after: `L21097-L21123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21097-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21097-L21123) · [Before (L21097-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21097-L21123)

```diff
-                         return hh
-                       })), Bh
-                     }
-                     const bN = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       BN = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function xN(hh) {
-                       const bh = bN.exec(hh);
-                       if (null === bh) return null;
-                       const Bh = hh.slice(bh[0].length);
-                       return `${bh[1]}${Bh.charAt(0).toUpperCase()}${Bh.slice(1)}`
-                     }
- 
-                     function VN(hh) {
-                       let bh = 0;
-                       const Bh = [],
- ... (11 more removed lines; see GitHub link above)
+                         return KK
+                       })), iK
+                     }
+                     const TM = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                       GM = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                     function EM(KK) {
+                       const wK = TM.exec(KK);
+                       if (null === wK) return null;
+                       const iK = KK.slice(wK[0].length);
+                       return `${wK[1]}${iK.charAt(0).toUpperCase()}${iK.slice(1)}`
+                     }
+ 
+                     function kM(KK) {
+                       let wK = 0;
+                       const iK = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1932. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21126-L21132` → after: `L21126-L21132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21126-L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21126-L21132) · [Before (L21126-L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21126-L21132)

```diff
-                             }(hh.markdown),
-                             Vh = [];
-                           for (let kh = 0; kh < xh.length; kh++) {
-                             const Oh = xh[kh],
-                               vh = Oh.isCode ? null : xN(Oh.text);
-                             if (null === vh) Vh.push(Oh.text);
-                             else if ("tryNext" === hh.key) Vh.push(vh), bh++;
+                             }(KK.markdown),
+                             aK = [];
+                           for (let AK = 0; AK < pK.length; AK++) {
+                             const XK = pK[AK],
+                               VK = XK.isCode ? null : EM(XK.text);
+                             if (null === VK) aK.push(XK.text);
+                             else if ("tryNext" === KK.key) aK.push(VK), wK++;
```

#### 1933. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21134-L21136` → after: `L21134-L21136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21134-L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21134-L21136) · [Before (L21134-L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21134-L21136)

```diff
-                               const hh = [vh.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                               for (; kh + 1 < xh.length && "" !== xh[kh + 1].text.trim() && !BN.test(xh[kh + 1].text);) kh++, hh.push(xh[kh].text.trim());
-                               Bh.push(`- ${hh.join(" ")}`), bh++
+                               const KK = [VK.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                               for (; AK + 1 < pK.length && "" !== pK[AK + 1].text.trim() && !GM.test(pK[AK + 1].text);) AK++, KK.push(pK[AK].text.trim());
+                               iK.push(`- ${KK.join(" ")}`), wK++
```

#### 1934. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21140-L21141` → after: `L21140-L21141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21140-L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21140-L21141) · [Before (L21140-L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21140-L21141)

```diff
-                             ...hh,
-                             markdown: Vh.join("\n").trim()
+                             ...KK,
+                             markdown: aK.join("\n").trim()
```

#### 1935. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21144-L21147` → after: `L21144-L21147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21144-L21147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21144-L21147) · [Before (L21144-L21147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21144-L21147)

```diff
-                       if (0 === Bh.length) return {
-                         layout: 0 === bh ? hh : {
-                           ...hh,
-                           sections: xh
+                       if (0 === iK.length) return {
+                         layout: 0 === wK ? KK : {
+                           ...KK,
+                           sections: pK
```

#### 1936. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21150` → after: `L21150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21150) · [Before (L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21150)

```diff
-                         unlabelled: bh
+                         unlabelled: wK
```

#### 1937. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21152-L21158` → after: `L21152-L21158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21152-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21152-L21158) · [Before (L21152-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21152-L21158)

```diff
-                       const Vh = xh.findIndex((hh => "tryNext" === hh.key));
-                       if (-1 !== Vh) {
-                         const hh = xh[Vh],
-                           bh = /^\s*[-*+]\s/.test(hh.markdown) || "" === hh.markdown ? "\n" : "\n\n";
-                         xh[Vh] = {
-                           ...hh,
-                           markdown: `${Bh.join("\n")}${bh}${hh.markdown}`.trim()
+                       const aK = pK.findIndex((KK => "tryNext" === KK.key));
+                       if (-1 !== aK) {
+                         const KK = pK[aK],
+                           wK = /^\s*[-*+]\s/.test(KK.markdown) || "" === KK.markdown ? "\n" : "\n\n";
+                         pK[aK] = {
+                           ...KK,
+                           markdown: `${iK.join("\n")}${wK}${KK.markdown}`.trim()
```

#### 1938. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21161-L21162` → after: `L21161-L21162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21161-L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21161-L21162) · [Before (L21161-L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21161-L21162)

```diff
-                         const hh = xh.findIndex((hh => "fixFirst" === hh.key));
-                         xh.splice(hh + 1, 0, {
+                         const KK = pK.findIndex((KK => "fixFirst" === KK.key));
+                         pK.splice(KK + 1, 0, {
```

#### 1939. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21164-L21165` → after: `L21164-L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21164-L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21164-L21165) · [Before (L21164-L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21164-L21165)

```diff
-                           heading: kZ("tryNext", !1),
-                           markdown: Bh.join("\n")
+                           heading: rr("tryNext", !1),
+                           markdown: iK.join("\n")
```

#### 1940. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21170-L21171` → after: `L21170-L21171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21170-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21170-L21171) · [Before (L21170-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21170-L21171)

```diff
-                           ...hh,
-                           sections: xh.filter((hh => "" !== hh.markdown))
+                           ...KK,
+                           sections: pK.filter((KK => "" !== KK.markdown))
```

#### 1941. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21173-L21174` → after: `L21173-L21174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21173-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21173-L21174) · [Before (L21173-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21173-L21174)

```diff
-                         moved: Bh.length,
-                         unlabelled: bh
+                         moved: iK.length,
+                         unlabelled: wK
```

#### 1942. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21177-L21178` → after: `L21177-L21178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21177-L21178) · [Before (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21177-L21178)

```diff
-                     const kN = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                       ON = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                     const lM = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                       nM = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1943. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21212` → after: `L21212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21212) · [Before (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21212)

```diff
-                               if (!Bh.startsWith(`${bh}: `)) continue;
+                               if (!iK.startsWith(`${wK}: `)) continue;
```

#### 1944. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21221` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21221) · [Before (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21221)

```diff
-                           }(null !== (Vh = null !== (kh = Oh[1]) && void 0 !== kh ? kh : Oh[2]) && void 0 !== Vh ? Vh : Oh[3], bh) : null;
+                           }(null !== (aK = null !== (AK = XK[1]) && void 0 !== AK ? AK : XK[2]) && void 0 !== aK ? aK : XK[3], wK) : null;
```

#### 1945. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21226` → after: `L21226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21226) · [Before (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21226)

```diff
-                                 return hh.isLiteralType && (xh === bh || xh.startsWith(`${bh}: `))
+                                 return KK.isLiteralType && (pK === wK || pK.startsWith(`${wK}: `))
```

#### 1946. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21229-L21230` → after: `L21229-L21230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21229-L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21229-L21230) · [Before (L21229-L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21229-L21230)

```diff
-                             const kh = (0, ek.i)(bh, nN, (0, ek.n)("\\w$")).map((hh => hh[1]));
-                             return kh.length > 0 && !kh.some((hh => Vh.some((bh => new RegExp(`(?:^|[^\\w$])${(0,jk.e)(hh)}(?![\\w$])`).test(bh.where)))))
+                             const AK = (0, TA.e)(wK, iO, (0, TA.l)("\\w$")).map((KK => KK[1]));
+                             return AK.length > 0 && !AK.some((KK => aK.some((wK => new RegExp(`(?:^|[^\\w$])${(0,mA.g)(KK)}(?![\\w$])`).test(wK.where)))))
```

#### 1947. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21236-L21237` → after: `L21236-L21237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21236-L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21236-L21237) · [Before (L21236-L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21236-L21237)

```diff
-                         const hh = (null !== (vh = null !== (Zh = null !== (Rh = Oh[1]) && void 0 !== Rh ? Rh : Oh[2]) && void 0 !== Zh ? Zh : Oh[3]) && void 0 !== vh ? vh : Oh[4]).trim(),
-                           Bh = (null !== (nh = bh.calls) && void 0 !== nh ? nh : []).find((bh => {
+                         const KK = (null !== (VK = null !== (rK = null !== (QK = XK[1]) && void 0 !== QK ? QK : XK[2]) && void 0 !== rK ? rK : XK[3]) && void 0 !== VK ? VK : XK[4]).trim(),
+                           iK = (null !== (WK = wK.calls) && void 0 !== WK ? WK : []).find((wK => {
```

#### 1948. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21239` → after: `L21239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21239) · [Before (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21239)

```diff
-                             return "giveItem" === bh.name && "onPlayerJoin" === bh.where.split(" > ")[0] && tN(null !== (Bh = bh.strings[0]) && void 0 !== Bh ? Bh : "") === tN(hh)
+                             return "giveItem" === wK.name && "onPlayerJoin" === wK.where.split(" > ")[0] && VO(null !== (iK = wK.strings[0]) && void 0 !== iK ? iK : "") === VO(KK)
```

#### 1949. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21273` → after: `L21273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21273) · [Before (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21273)

```diff
-                             const bh = xh.indexOf(`\`${hh}\``);
+                             const wK = pK.indexOf(`\`${KK}\``);
```

#### 1950. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21276` → after: `L21276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21276) · [Before (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21276)

```diff
-                           const bh = (0, ek.i)(xh, new RegExp(`${(0,jk.h)(hh)}(?![\\w$])`), ek.o)[0];
+                           const wK = (0, TA.e)(pK, new RegExp(`${(0,mA.h)(KK)}(?![\\w$])`), TA.m)[0];
```

#### 1951. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21314` → after: `L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21314) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21314)

```diff
-                             Vh = (0, CR.b)(bh.constants);
+                             aK = (0, HQ.d)(wK.constants);
```

#### 1952. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21323` → after: `L21323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21323) · [Before (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21323)

```diff
-                               value: (0, CR.t)(Oh)
+                               value: (0, HQ.u)(XK)
```

#### 1953. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21335` → after: `L21335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21335) · [Before (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21335)

```diff
-                         return (null !== (bh = hh.messages) && void 0 !== bh ? bh : []).some((hh => {
+                         return (null !== (wK = KK.messages) && void 0 !== wK ? wK : []).some((KK => {
```

#### 1954. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21365-L21366` → after: `L21365-L21366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21365-L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21365-L21366) · [Before (L21365-L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21365-L21366)

```diff
-                       sN = new RegExp(String.raw`\b(${FN})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                       qN = new RegExp(String.raw`\b(${FN})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                       bO = new RegExp(String.raw`\b(${NO})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                       CO = new RegExp(String.raw`\b(${NO})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 1955. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21376` → after: `L21376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21376) · [Before (L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21376)

```diff
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Bh}(?![\\p{L}\\p{N}])`, "u").test(function(hh) {
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${iK}(?![\\p{L}\\p{N}])`, "u").test(function(KK) {
```

#### 1956. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21384` → after: `L21384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21384) · [Before (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21384)

```diff
-                       for (let Vh = bh.start + 1; Vh < bh.end; Vh++) nZ.test(hh[Vh]) ? xh = !xh : xh && Bh.push(Vh);
+                       for (let aK = wK.start + 1; aK < wK.end; aK++) sr.test(KK[aK]) ? pK = !pK : pK && iK.push(aK);
```

#### 1957. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21395` → after: `L21395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21395) · [Before (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21395)

```diff
-                             return void 0 === vh || jN(Bh, `${Vh} Potion`) ? hh : `api.applyEffect(${bh}, ${xh}${vh}${xh}, ${dN}, { inbuiltLevel: ${kh&&JN.has(Oh)?2:1} })`
+                             return void 0 === VK || OO(iK, `${aK} Potion`) ? KK : `api.applyEffect(${wK}, ${pK}${VK}${pK}, ${YO}, { inbuiltLevel: ${AK&&gO.has(XK)?2:1} })`
```

#### 1958. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21405` → after: `L21405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21405) · [Before (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21405)

```diff
-                         for (let xh = bh.start + 1; xh < bh.end; xh++) Bh.has(xh) || nZ.test(hh[xh]) || (hh[xh] = hh[xh].replace(aN, ((hh, bh, Bh, xh) => void 0 === bh ? xh : `${bh[0]}${Bh}${xh}`)))
+                         for (let pK = wK.start + 1; pK < wK.end; pK++) iK.has(pK) || sr.test(KK[pK]) || (KK[pK] = KK[pK].replace(LO, ((KK, wK, iK, pK) => void 0 === wK ? pK : `${wK[0]}${iK}${pK}`)))
```

#### 1959. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21428` → after: `L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21428) · [Before (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21428)

```diff
-                             Zh = null !== Oh && void 0 !== Oh ? Oh : vh;
+                             rK = null !== XK && void 0 !== XK ? XK : VK;
```

#### 1960. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21432-L21434` → after: `L21432-L21434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21432-L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21432-L21434) · [Before (L21432-L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21432-L21434)

```diff
-                           if (!(null !== Oh ? !jN(xh, Rh.replace(/^the\s+/i, "")) : !cN.test(oh) && !jN(xh, oh) && !jN(`${Bh.from}\n${Bh.to}`, oh))) return hh;
-                           const Wh = `${kh.slice(0,Zh.index)}${Zh[1]}${Vh}${kh.slice(Zh.index+Zh[0].length)}`;
-                           return Wh.includes(bh) ? hh : (nh.set(kh, Wh), `${bh}${Wh}${bh}`)
+                           if (!(null !== XK ? !OO(pK, QK.replace(/^the\s+/i, "")) : !JO.test(UK) && !OO(pK, UK) && !OO(`${iK.from}\n${iK.to}`, UK))) return KK;
+                           const vK = `${AK.slice(0,rK.index)}${rK[1]}${aK}${AK.slice(rK.index+rK[0].length)}`;
+                           return vK.includes(wK) ? KK : (WK.set(AK, vK), `${wK}${vK}${wK}`)
```

#### 1961. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21445` → after: `L21445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21445) · [Before (L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21445)

```diff
-                           for (const [bh, Bh] of nh) hh[Wh] = hh[Wh].split(`"${bh}"`).join(`"${Bh}"`);
+                           for (const [wK, iK] of WK) KK[vK] = KK[vK].split(`"${wK}"`).join(`"${iK}"`);
```

#### 1962. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21453` → after: `L21453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21453) · [Before (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21453)

```diff
-                         const Bh = `${(0,jk.h)(hh)}(?![\\w$])`,
+                         const iK = `${(0,mA.h)(KK)}(?![\\w$])`,
```

#### 1963. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21455-L21456` → after: `L21455-L21456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21455-L21456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21455-L21456) · [Before (L21455-L21456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21455-L21456)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${xh}${Bh}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${xh}${Bh}`), new RegExp(`(?:^|[^\\w$.])${Bh}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(hh.name, hh.usedIn)) && ((0, jk.t)(hh.name).some((hh => PN.has(hh))) || rN.test(hh.usedIn))
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${pK}${iK}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${pK}${iK}`), new RegExp(`(?:^|[^\\w$.])${iK}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }(KK.name, KK.usedIn)) && ((0, mA.u)(KK.name).some((KK => oO.has(KK))) || FO.test(KK.usedIn))
```

#### 1964. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21464` → after: `L21464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21464) · [Before (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21464)

```diff
-                       const Vh = Math.min((0, jk.P)(hh, bh), Bh);
+                       const aK = Math.min((0, mA.L)(KK, wK), iK);
```

#### 1965. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21468` → after: `L21468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21468) · [Before (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21468)

```diff
-                         Zh = (0, jk.P)(vh, 0),
+                         rK = (0, mA.L)(VK, 0),
```

#### 1966. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21471` → after: `L21471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21471) · [Before (L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21471)

```diff
-                           return (0, jk.t)(hh.name).filter((hh => PN.has(hh) || "cooldown" === hh || "delay" === hh))
+                           return (0, mA.u)(KK.name).filter((KK => oO.has(KK) || "cooldown" === KK || "delay" === KK))
```

#### 1967. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21473-L21474` → after: `L21473-L21474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21473-L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21473-L21474) · [Before (L21473-L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21473-L21474)

```diff
-                         oh = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Rh) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Rh) && nh.some((hh => new RegExp(`\\b${hh}`, "i").test(Rh)));
-                       return "" !== vh.trim() && oh && (kh = `${kh} ${Rh}`, Oh = Vh + Zh), {
+                         UK = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(QK) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(QK) && WK.some((KK => new RegExp(`\\b${KK}`, "i").test(QK)));
+                       return "" !== VK.trim() && UK && (AK = `${AK} ${QK}`, XK = aK + rK), {
```

#### 1968. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21485` → after: `L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21485) · [Before (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21485)

```diff
-                         const Oh = null !== (Vh = null === (kh = Bh[xh + 1]) || void 0 === kh ? void 0 : kh.start) && void 0 !== Vh ? Vh : hh.length,
+                         const XK = null !== (aK = null === (AK = iK[pK + 1]) || void 0 === AK ? void 0 : AK.start) && void 0 !== aK ? aK : KK.length,
```

#### 1969. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21509-L21510` → after: `L21509-L21510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21509-L21510) · [Before (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21509-L21510)

```diff
-                       const bh = `\`${hh.event}\``;
-                       return hh.clusterShare >= 90 ? `where your ${bh} events happen` : hh.clusterShare >= 50 ? `where most of your ${bh} events happen` : `where the most ${bh} events happen`
+                       const wK = `\`${KK.event}\``;
+                       return KK.clusterShare >= 90 ? `where your ${wK} events happen` : KK.clusterShare >= 50 ? `where most of your ${wK} events happen` : `where the most ${wK} events happen`
```

#### 1970. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21519-L21520` → after: `L21519-L21520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21519-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21519-L21520) · [Before (L21519-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21519-L21520)

```diff
-                       const Oh = (null !== (xh = null === (Vh = hh.match(/`/g)) || void 0 === Vh ? void 0 : Vh.length) && void 0 !== xh ? xh : 0) % 2 === 1,
-                         vh = !kg.test(hh) || /\/\/|\/\*/.test(hh) || Oh ? null : null !== (kh = (0, ek.i)(hh, Vg, (0, ek.n)("\\w."))[0]) && void 0 !== kh ? kh : null;
+                       const XK = (null !== (pK = null === (aK = KK.match(/`/g)) || void 0 === aK ? void 0 : aK.length) && void 0 !== pK ? pK : 0) % 2 === 1,
+                         VK = !lO.test(KK) || /\/\/|\/\*/.test(KK) || XK ? null : null !== (AK = (0, TA.e)(KK, kO, (0, TA.l)("\\w."))[0]) && void 0 !== AK ? AK : null;
```

#### 1971. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21528` → after: `L21528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21528) · [Before (L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21528)

```diff
-                           return 1 !== xh.length ? null : `your ${"spawn"===xh[0].place?"spawn point":"lobby"} from ${xh[0].from}`
+                           return 1 !== pK.length ? null : `your ${"spawn"===pK[0].place?"spawn point":"lobby"} from ${pK[0].from}`
```

#### 1972. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21530` → after: `L21530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21530) · [Before (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21530)

```diff
-                       return null === Rh ? hh : (Bh.add(Zh), `${hh.trimEnd()} // ${Rh}`)
+                       return null === QK ? KK : (iK.add(rK), `${KK.trimEnd()} // ${QK}`)
```

#### 1973. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21534-L21535` → after: `L21534-L21535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21534-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21534-L21535) · [Before (L21534-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21534-L21535)

```diff
-                       const [Bh, xh] = hh.event.split(": "), Vh = (0, jk.w)(Bh).every((hh => "death" === Ef(hh))) ? void 0 === xh || "" === xh ? "deaths" : "fall" === Ef(xh) ? "falls" : `${xh} deaths` : `\`${hh.event}\` events`;
-                       return bh || "" === hh.category ? Vh : `${Vh} in ${hh.category}`
+                       const [iK, pK] = KK.event.split(": "), aK = (0, mA.x)(iK).every((KK => "death" === lR(KK))) ? void 0 === pK || "" === pK ? "deaths" : "fall" === lR(pK) ? "falls" : `${pK} deaths` : `\`${KK.event}\` events`;
+                       return wK || "" === KK.category ? aK : `${aK} in ${KK.category}`
```

#### 1974. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21562` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21562) · [Before (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21562)

```diff
-                         const Oh = hh.markdown.split("\n").map((hh => nZ.test(hh) ? (Bh = !Bh, hh) : Bh ? Wg(hh, bh, xh) : /^\s*#/.test(hh) ? hh : function(hh, bh, Bh) {
+                         const XK = KK.markdown.split("\n").map((KK => sr.test(KK) ? (iK = !iK, KK) : iK ? Xd(KK, wK, pK) : /^\s*#/.test(KK) ? KK : function(KK, wK, iK) {
```

#### 1975. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21574` → after: `L21574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21574) · [Before (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21574)

```diff
-                                   vh = !/[\w$]/.test(null !== (Bh = hh[kh]) && void 0 !== Bh ? Bh : "") && !(/^[\w$]/.test(bh) && /[\w$]/.test(null !== (xh = hh[Vh - 1]) && void 0 !== xh ? xh : "")),
+                                   VK = !/[\w$]/.test(null !== (iK = KK[AK]) && void 0 !== iK ? iK : "") && !(/^[\w$]/.test(wK) && /[\w$]/.test(null !== (pK = KK[aK - 1]) && void 0 !== pK ? pK : "")),
```

#### 1976. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21589` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21589) · [Before (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21589)

```diff
-                               text: ` (${Zh.note})`
+                               text: ` (${rK.note})`
```

#### 1977. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21609` → after: `L21609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21609) · [Before (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21609)

```diff
-                                 text: ` (the spot with the most ${Tg(oh,Bh.isOneCategory)})`
+                                 text: ` (the spot with the most ${Vd(UK,iK.isOneCategory)})`
```

#### 1978. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21621` → after: `L21621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21621) · [Before (L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21621)

```diff
-                         return kh ||= Oh !== hh.markdown, Oh === hh.markdown ? hh : {
+                         return AK ||= XK !== KK.markdown, XK === KK.markdown ? KK : {
```

#### 1979. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21635-L21636` → after: `L21635-L21636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21635-L21636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21635-L21636) · [Before (L21635-L21636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21635-L21636)

```diff
-                       wg = new RegExp(String.raw`^\s*,?\s*${mg}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       lg = new RegExp(String.raw`\b${mg}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       jd = new RegExp(String.raw`^\s*,?\s*${sd}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       td = new RegExp(String.raw`\b${sd}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 1980. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21639-L21640` → after: `L21639-L21640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21639-L21640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21639-L21640) · [Before (L21639-L21640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21639-L21640)

```diff
-                       Yg = new RegExp(String.raw`${ig}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       Qg = new RegExp(String.raw`${ig}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       Pd = new RegExp(String.raw`${cd}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       ud = new RegExp(String.raw`${cd}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 1981. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21645-L21646` → after: `L21645-L21646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21645-L21646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21645-L21646) · [Before (L21645-L21646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21645-L21646)

```diff
-                         [new RegExp(String.raw`(${pg})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${pg}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${qd})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${qd}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 1982. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21663` → after: `L21663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21663) · [Before (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21663)

```diff
-                       if (1 !== new Set(Vh.map((hh => `${hh.category}\n${Jg(hh.event)}`))).size) return null;
+                       if (1 !== new Set(aK.map((KK => `${KK.category}\n${Ld(KK.event)}`))).size) return null;
```

#### 1983. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21665` → after: `L21665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21665) · [Before (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21665)

```diff
-                         Oh = (0, jk.w)(kh).map(Ef).includes(xh),
+                         XK = (0, mA.x)(AK).map(lR).includes(pK),
```

#### 1984. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21678-L21679` → after: `L21678-L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21678-L21679) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21678-L21679)

```diff
-                               Bh = `${hh.x},${hh.z}`,
-                               nh = null !== (kh = xh.get(Bh)) && void 0 !== kh ? kh : {
+                               iK = `${KK.x},${KK.z}`,
+                               WK = null !== (AK = pK.get(iK)) && void 0 !== AK ? AK : {
```

#### 1985. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21685` → after: `L21685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21685) · [Before (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21685)

```diff
-                                 y: null !== (Oh = hh.y) && void 0 !== Oh ? Oh : 0,
+                                 y: null !== (XK = KK.y) && void 0 !== XK ? XK : 0,
```

#### 1986. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21689` → after: `L21689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21689) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21689)

```diff
-                             if (nh.count += bh, nh.sumX += (null !== (vh = hh.centreX) && void 0 !== vh ? vh : hh.x + Vh) * bh, nh.sumZ += (null !== (Zh = hh.centreZ) && void 0 !== Zh ? Zh : hh.z + Vh) * bh, bh > nh.yCount) nh.y = null !== (Rh = hh.y) && void 0 !== Rh ? Rh : 0, n … [truncated]
+                             if (WK.count += wK, WK.sumX += (null !== (VK = KK.centreX) && void 0 !== VK ? VK : KK.x + aK) * wK, WK.sumZ += (null !== (rK = KK.centreZ) && void 0 !== rK ? rK : KK.z + aK) * wK, wK > WK.yCount) WK.y = null !== (QK = KK.y) && void 0 !== QK ? QK : 0, W … [truncated]
```

#### 1987. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21729` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21729) · [Before (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21729)

```diff
-                         return bh ? TX(hh) : `x ${Math.round(hh.centreX)}, z ${Math.round(hh.centreZ)}`
+                         return wK ? vc(KK) : `x ${Math.round(KK.centreX)}, z ${Math.round(KK.centreZ)}`
```

#### 1988. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21734` → after: `L21734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21734) · [Before (L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21734)

```diff
-                         return bh === Bh ? `${bh}` : `${bh} to ${Bh}`
+                         return wK === iK ? `${wK}` : `${wK} to ${iK}`
```

#### 1989. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21736` → after: `L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21736) · [Before (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21736)

```diff
-                       return `x ${xh(Bh.map((hh=>Math.round(hh.centreX))))}, z ${xh(Bh.map((hh=>Math.round(hh.centreZ))))}`
+                       return `x ${pK(iK.map((KK=>Math.round(KK.centreX))))}, z ${pK(iK.map((KK=>Math.round(KK.centreZ))))}`
```

#### 1990. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21745` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21745) · [Before (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21745)

```diff
-                       }, kh = bh.reduce(((hh, bh) => Vh(bh) < Vh(hh) ? bh : hh));
+                       }, AK = wK.reduce(((KK, wK) => aK(wK) < aK(KK) ? wK : KK));
```

#### 1991. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21757` → after: `L21757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21757) · [Before (L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21757)

```diff
-                           for (const xh of bh) null !== xh.event && xh.words.includes(hh) && Bh.set(`${xh.category}\n${Jg(xh.event)}`, hh)
+                           for (const pK of wK) null !== pK.event && pK.words.includes(KK) && iK.set(`${pK.category}\n${Ld(pK.event)}`, KK)
```

#### 1992. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21797` → after: `L21797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21797) · [Before (L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21797)

```diff
-                         const nh = 0 === bh.length ? Zh : function(hh, bh, Bh, xh) {
+                         const WK = 0 === wK.length ? rK : function(KK, wK, iK, pK) {
```

#### 1993. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21837` → after: `L21837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21837) · [Before (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21837)

```diff
-                                       vh = hh.slice(0, mh) + ih.slice(null !== (Th = null === Oh || void 0 === Oh ? void 0 : Oh[0].length) && void 0 !== Th ? Th : 0);
+                                       VK = KK.slice(0, uK) + IK.slice(null !== (sK = null === XK || void 0 === XK ? void 0 : XK[0].length) && void 0 !== sK ? sK : 0);
```

#### 1994. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21842` → after: `L21842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21842) · [Before (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21842)

```diff
-                                         Zh = null === Oh || Bh ? "" : Vh ? null !== (Hh = Oh[1]) && void 0 !== Hh ? Hh : "" : `${null!==(th=Oh[1])&&void 0!==th?th:""}, where ${bh.clusterShare}% of \`${bh.event}\` events happen`;
+                                         rK = null === XK || iK ? "" : aK ? null !== (jK = XK[1]) && void 0 !== jK ? jK : "" : `${null!==(tK=XK[1])&&void 0!==tK?tK:""}, where ${wK.clusterShare}% of \`${wK.event}\` events happen`;
```

#### 1995. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21854-L21855` → after: `L21854-L21855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21854-L21855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21854-L21855) · [Before (L21854-L21855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21854-L21855)

```diff
-                                     Qh = null !== (vh = null === Yh || void 0 === Yh ? void 0 : Yh[1]) && void 0 !== vh ? vh : null === (Zh = lg.exec(Ch)) || void 0 === Zh ? void 0 : Zh[1],
-                                     Lh = null !== (Rh = null === (nh = sg.exec(ih.slice(null !== (oh = null === Yh || void 0 === Yh ? void 0 : Yh[0].length) && void 0 !== oh ? oh : 0))) || void 0 === nh ? void 0 : nh[1]) && void 0 !== Rh ? Rh : "",
+                                     HK = null !== (VK = null === LK || void 0 === LK ? void 0 : LK[1]) && void 0 !== VK ? VK : null === (rK = td.exec(gK)) || void 0 === rK ? void 0 : rK[1],
+                                     hK = null !== (QK = null === (WK = Dd.exec(IK.slice(null !== (UK = null === LK || void 0 === LK ? void 0 : LK[0].length) && void 0 !== UK ? UK : 0))) || void 0 === WK ? void 0 : WK[1]) && void 0 !== QK ? QK : "",
```

#### 1996. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21860` → after: `L21860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21860) · [Before (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21860)

```diff
-                                       return zg(hh, mh, wh + (null !== (bh = null === Yh || void 0 === Yh ? void 0 : Yh[0].length) && void 0 !== bh ? bh : 0), ph, xh)
+                                       return Md(KK, uK, YK + (null !== (wK = null === LK || void 0 === LK ? void 0 : LK[0].length) && void 0 !== wK ? wK : 0), NK, pK)
```

#### 1997. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21894` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21894) · [Before (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21894)

```diff
-                                     to: ` at ${Ng(Oh,!1)}`,
+                                     to: ` at ${Nd(XK,!1)}`,
```

#### 1998. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21970` → after: `L21970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21970) · [Before (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21970)

```diff
-                             return null === bh ? null : "-" === hh.text ? -bh : bh
+                             return null === wK ? null : "-" === KK.text ? -wK : wK
```

#### 1999. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21986` → after: `L21986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21986) · [Before (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21986)

```diff
-                             hh = bh ? hh / kh : hh * kh
+                             KK = wK ? KK / AK : KK * AK
```

#### 2000. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21997` → after: `L21997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L21997) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L21997)

```diff
-                             hh = bh ? hh - Vh : hh + Vh
+                             KK = wK ? KK - aK : KK + aK
```

#### 2001. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22002` → after: `L22002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22002) · [Before (L22002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22002)

```diff
-                       return null !== vh && Bh === bh.length && Number.isFinite(vh) ? vh : null
+                       return null !== VK && iK === wK.length && Number.isFinite(VK) ? VK : null
```

#### 2002. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22008` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22008) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22008)

```diff
-                     const eg = `\\b(${ZR})\\b`,
+                     const ed = `\\b(${UQ})\\b`,
```

#### 2003. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22010-L22011` → after: `L22010-L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22010-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22010-L22011) · [Before (L22010-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22010-L22011)

```diff
-                       yg = new RegExp(`${eg}${`((?:(?!\\b(?:${ZR})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Gg}\\s+to\\s+|${Gg}\\s*(?:\u2192|->)\\s*)${Gg}`, "gi"),
-                       Pg = new RegExp(`${eg}[*_]*\\s+${Gg}\\s+to\\s+${Gg}`, "gi"),
+                       Fd = new RegExp(`${ed}${`((?:(?!\\b(?:${UQ})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${od}\\s+to\\s+|${od}\\s*(?:\u2192|->)\\s*)${od}`, "gi"),
+                       Zd = new RegExp(`${ed}[*_]*\\s+${od}\\s+to\\s+${od}`, "gi"),
```

#### 2004. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22028` → after: `L22028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22028) · [Before (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22028)

```diff
-                         if ((null !== (bh = hh.slice(0, Zh).match(/`/g)) && void 0 !== bh ? bh : []).length % 2 === 1) return vh;
+                         if ((null !== (wK = KK.slice(0, rK).match(/`/g)) && void 0 !== wK ? wK : []).length % 2 === 1) return VK;
```

#### 2005. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22030` → after: `L22030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22030) · [Before (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22030)

```diff
-                         return null === nh || nh === vh ? vh : (xh++, nh)
+                         return null === WK || WK === VK ? VK : (pK++, WK)
```

#### 2006. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22051` → after: `L22051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22051) · [Before (L22051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22051)

```diff
-                         for (const xh of null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.constants) && void 0 !== Bh ? Bh : []) {
+                         for (const pK of null !== (iK = null === KK || void 0 === KK ? void 0 : KK.constants) && void 0 !== iK ? iK : []) {
```

#### 2007. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22064` → after: `L22064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22064) · [Before (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22064)

```diff
-                             const [Bh, xh, Vh, kh, Oh, vh] = hh, Zh = null !== kh && void 0 !== kh ? kh : Oh;
+                             const [iK, pK, aK, AK, XK, VK] = KK, rK = null !== AK && void 0 !== AK ? AK : XK;
```

#### 2008. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22076` → after: `L22076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22076) · [Before (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22076)

```diff
-                               Rh = Ug.test(Zh) ? null !== (xh = Bh.get(Zh)) && void 0 !== xh ? xh : null : Dg(Oh),
+                               QK = yd.test(rK) ? null !== (pK = iK.get(rK)) && void 0 !== pK ? pK : null : dd(XK),
```

#### 2009. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22083` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22083) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22083)

```diff
-                         markdown: 0 === Vh ? hh : kh.join("\n"),
+                         markdown: 0 === aK ? KK : AK.join("\n"),
```

#### 2010. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22099` → after: `L22099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22099) · [Before (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22099)

```diff
-                         return VF(hh) && (null !== (bh = hh.match(/\p{L}/gu)) && void 0 !== bh ? bh : []).length >= 4
+                         return nd(KK) && (null !== (wK = KK.match(/\p{L}/gu)) && void 0 !== wK ? wK : []).length >= 4
```

#### 2011. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22105` → after: `L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22105) · [Before (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22105)

```diff
-                           return hh.length < BF ? null : `${hh.replace(/\.+$/,"")}\u2026`
+                           return KK.length < kd ? null : `${KK.replace(/\.+$/,"")}\u2026`
```

#### 2012. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22110` → after: `L22110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22110) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22110)

```diff
-                         return `${(Vh>hF/2?xh.slice(0,Vh):xh).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(aK>Gd/2?pK.slice(0,aK):pK).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2013. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22113` → after: `L22113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22113) · [Before (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22113)

```diff
-                         words: `"${bh}"`,
+                         words: `"${wK}"`,
```

#### 2014. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22131` → after: `L22131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22131) · [Before (L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22131)

```diff
-                           return null !== (bh = hh.messages) && void 0 !== bh ? bh : hh.playerText.map((hh => ({
+                           return null !== (wK = KK.messages) && void 0 !== wK ? wK : KK.playerText.map((KK => ({
```

#### 2015. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22155` → after: `L22155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22155) · [Before (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22155)

```diff
-                       const Vh = OF(null !== (bh = hh.messages) && void 0 !== bh ? bh : [], (hh => {
+                       const aK = Kf(null !== (wK = KK.messages) && void 0 !== wK ? wK : [], (KK => {
```

#### 2016. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22159` → after: `L22159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22159) · [Before (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22159)

```diff
-                         return "onPlayerJoin" === (0, qo.h)(bh)
+                         return "onPlayerJoin" === (0, fU.i)(wK)
```

#### 2017. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22166` → after: `L22166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22166) · [Before (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22166)

```diff
-                       const Bh = OF(null !== (bh = hh.messages) && void 0 !== bh ? bh : [], (hh => {
+                       const iK = Kf(null !== (wK = KK.messages) && void 0 !== wK ? wK : [], (KK => {
```

#### 2018. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22171` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22171) · [Before (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22171)

```diff
-                         return "onPlayerJoin" !== (0, qo.h)(Bh) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(bh)
+                         return "onPlayerJoin" !== (0, fU.i)(iK) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(wK)
```

#### 2019. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22179` → after: `L22179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22179) · [Before (L22179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22179)

```diff
-                       const Bh = OF(null !== (bh = hh.messages) && void 0 !== bh ? bh : [], (hh => {
+                       const iK = Kf(null !== (wK = KK.messages) && void 0 !== wK ? wK : [], (KK => {
```

#### 2020. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22184` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22184) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22184)

```diff
-                         return RF.test((0, qo.h)(Bh)) || /\b(?:got you|you died|eliminated)\b/i.test(bh)
+                         return af.test((0, fU.i)(iK)) || /\b(?:got you|you died|eliminated)\b/i.test(wK)
```

#### 2021. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22196` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22196) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22196)

```diff
-                             values: (null !== (bh = hh[2]) && void 0 !== bh ? bh : "").split(/,\s*/).filter((hh => "" !== hh.trim()))
+                             values: (null !== (wK = KK[2]) && void 0 !== wK ? wK : "").split(/,\s*/).filter((KK => "" !== KK.trim()))
```

#### 2022. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22200` → after: `L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22200) · [Before (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22200)

```diff
-                       return Bh.length > 0 ? Bh : hh.events
+                       return iK.length > 0 ? iK : KK.events
```

#### 2023. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22219` → after: `L22219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22219) · [Before (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22219)

```diff
-                           return 0 === Bh.length ? null : Bh.length < hh.length ? `${Bh.join(", ")}, \u2026` : Bh.join(", ")
+                           return 0 === iK.length ? null : iK.length < KK.length ? `${iK.join(", ")}, \u2026` : iK.join(", ")
```

#### 2024. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22222` → after: `L22222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22222) · [Before (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22222)

```diff
-                         words: `(${xh})`,
+                         words: `(${pK})`,
```

#### 2025. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22249` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22249) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22249)

```diff
-                         words: `${xh.replace(/(^|\s)([a-z])/g,((hh,bh,Bh)=>bh+Bh.toUpperCase()))}${/\bboss$/.test(xh)?"":" boss"}`,
+                         words: `${pK.replace(/(^|\s)([a-z])/g,((KK,wK,iK)=>wK+iK.toUpperCase()))}${/\bboss$/.test(pK)?"":" boss"}`,
```

#### 2026. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22258` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22258) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22258)

```diff
-                       mF = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${KF}?|(?:ROUND|MATCH|GAME)${KF}|TIME_?LIMIT${KF}?)$`),
+                       jf = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${sf}?|(?:ROUND|MATCH|GAME)${sf}|TIME_?LIMIT${sf}?)$`),
```

#### 2027. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22267` → after: `L22267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22267) · [Before (L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22267)

```diff
-                         kh = /MS\b|MILLI/.test(Vh) || /\*\s*1000\b/.test(bh) ? xh / 1e3 : /SEC/.test(Vh) ? xh : /MIN/.test(Vh) ? 60 * xh : null;
+                         AK = /MS\b|MILLI/.test(aK) || /\*\s*1000\b/.test(wK) ? pK / 1e3 : /SEC/.test(aK) ? pK : /MIN/.test(aK) ? 60 * pK : null;
```

#### 2028. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22269` → after: `L22269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22269) · [Before (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22269)

```diff
-                       if (kh < 60) return `${kh} second${1===kh?"":"s"}`;
+                       if (AK < 60) return `${AK} second${1===AK?"":"s"}`;
```

#### 2029. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22271` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22271) · [Before (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22271)

```diff
-                       return Number.isInteger(2 * Oh) ? `${Oh} minute${1===Oh?"":"s"}` : null
+                       return Number.isInteger(2 * XK) ? `${XK} minute${1===XK?"":"s"}` : null
```

#### 2030. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22289` → after: `L22289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22289) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22289)

```diff
-                         words: `\`${xh} = ${Vh}\``,
+                         words: `\`${pK} = ${aK}\``,
```

#### 2031. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22333-L22334` → after: `L22333-L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22333-L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22333-L22334) · [Before (L22333-L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22333-L22334)

```diff
-                           Wh = `${oh?"Your":"your"} ${Rh} ${Bh.words}`
-                         } else if ("boss" === bh) Wh = `${Zh} ${Rh}${Bh.words}`;
+                           vK = `${UK?"Your":"your"} ${QK} ${iK.words}`
+                         } else if ("boss" === wK) vK = `${rK} ${QK}${iK.words}`;
```

#### 2032. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22337` → after: `L22337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22337) · [Before (L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22337)

```diff
-                           const bh = null !== (Vh = Bh.length) && void 0 !== Vh ? Vh : null,
+                           const wK = null !== (aK = iK.length) && void 0 !== aK ? aK : null,
```

#### 2033. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22339-L22342` → after: `L22339-L22342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22339-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22339-L22342) · [Before (L22339-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22339-L22342)

```diff
-                             kh = null !== xh && (0, ek.i)(hh, new RegExp(`${xh.replace(".","\\.")}(?![\\d.])`), (0, ek.n)("\\d.")).length > 0;
-                           Wh = `${Zh} ${Rh} (${null===bh||kh?Bh.words:`${Bh.words.slice(0,-1)} // ${bh}\``})`
-                         } else Wh = `${oh?"Your":"your"} ${Rh} (${Bh.words})`;
-                         return `${hh.slice(0,Oh)}${Wh}${hh.slice(vh)}`
+                             AK = null !== pK && (0, TA.e)(KK, new RegExp(`${pK.replace(".","\\.")}(?![\\d.])`), (0, TA.l)("\\d.")).length > 0;
+                           vK = `${rK} ${QK} (${null===wK||AK?iK.words:`${iK.words.slice(0,-1)} // ${wK}\``})`
+                         } else vK = `${UK?"Your":"your"} ${QK} (${iK.words})`;
+                         return `${KK.slice(0,XK)}${vK}${KK.slice(VK)}`
```

#### 2034. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22414` → after: `L22414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22414) · [Before (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22414)

```diff
-                       return hh.length > JF ? `${(0,jk.k)(hh,JF-1).trimEnd()}\u2026` : hh
+                       return KK.length > hf ? `${(0,mA.l)(KK,hf-1).trimEnd()}\u2026` : KK
```

#### 2035. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22419-L22420` → after: `L22419-L22420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22419-L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22419-L22420) · [Before (L22419-L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22419-L22420)

```diff
-                       const kh = null !== (Bh = hh.messages) && void 0 !== Bh ? Bh : [],
-                         Oh = kh.find((hh => "onPlayerJoin" === (0, qo.h)(hh.where))),
+                       const AK = null !== (iK = KK.messages) && void 0 !== iK ? iK : [],
+                         XK = AK.find((KK => "onPlayerJoin" === (0, fU.i)(KK.where))),
```

#### 2036. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22423` → after: `L22423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22423) · [Before (L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22423)

```diff
-                           return void 0 === hh ? null : null !== (bh = null === (Bh = /\bapi\.(\w+)/.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
+                           return void 0 === KK ? null : null !== (wK = null === (iK = /\bapi\.(\w+)/.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : null
```

#### 2037. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22425` → after: `L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22425) · [Before (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22425)

```diff
-                       return null !== (xh = null !== (Vh = vh.find((hh => /\bwelcome\b/i.test(hh.text)))) && void 0 !== Vh ? Vh : vh[0]) && void 0 !== xh ? xh : null
+                       return null !== (pK = null !== (aK = VK.find((KK => /\bwelcome\b/i.test(KK.text)))) && void 0 !== aK ? aK : VK[0]) && void 0 !== pK ? pK : null
```

#### 2038. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22438` → after: `L22438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22438) · [Before (L22438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22438)

```diff
-                     function jF(hh) {
+                     function of(KK) {
```

#### 2039. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22453` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22453) · [Before (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22453)

```diff
-                           vh = null === Oh ? bh : bh.slice(Oh[0].length);
+                           VK = null === XK ? wK : wK.slice(XK[0].length);
```

#### 2040. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22455` → after: `L22455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22455) · [Before (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22455)

```diff
-                           eF.test(vh) || !xh.isAddStep(vh) ? kh.push(bh) : Vh || (kh.push(`${Oh[1]}${xh.change}`), Vh = !0);
+                           Ff.test(VK) || !pK.isAddStep(VK) ? AK.push(wK) : aK || (AK.push(`${XK[1]}${pK.change}`), aK = !0);
```

#### 2041. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22458` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22458) · [Before (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22458)

```diff
-                         const Zh = (0, ek.z)(vh, /\s+(?=[A-Z`"])/g, (0, ek.s)(".!?")).flatMap((hh => !xh.isAddSentence(hh) || eF.test(hh) ? [hh] : Vh ? [] : (Vh = !0, [xh.change])));
+                         const rK = (0, TA.s)(VK, /\s+(?=[A-Z`"])/g, (0, TA.p)(".!?")).flatMap((KK => !pK.isAddSentence(KK) || Ff.test(KK) ? [KK] : aK ? [] : (aK = !0, [pK.change])));
```

#### 2042. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22470` → after: `L22470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22470) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22470)

```diff
-                       kh[Rh] = `${kf.exec(kh[Rh])[1]}replace the line \`${xh.replacedLine}\``;
+                       AK[QK] = `${XR.exec(AK[QK])[1]}replace the line \`${pK.replacedLine}\``;
```

#### 2043. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22480-L22481` → after: `L22480-L22481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22480-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22480-L22481) · [Before (L22480-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22480-L22481)

```diff
-                           const vh = (null !== (Bh = nh.get(Vh)) && void 0 !== Bh ? Bh : 0) + 1;
-                           return nh.set(Vh, vh), `${xh[1]}${vh}${xh[3]}${hh.slice(xh[0].length)}`
+                           const VK = (null !== (iK = WK.get(aK)) && void 0 !== iK ? iK : 0) + 1;
+                           return WK.set(aK, VK), `${pK[1]}${VK}${pK[3]}${KK.slice(pK[0].length)}`
```

#### 2044. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22505-L22507` → after: `L22505-L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22505-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22505-L22507) · [Before (L22505-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22505-L22507)

```diff
-                       EF = new RegExp(`^,?\\s*(?:that|which)\\s+(${MF})(?:s|es)?\\b\\s*`, "i"),
-                       uF = new RegExp(`^,?\\s*(${MF.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       hs = new RegExp(`^,?\\s*to\\s+(${MF})\\b\\s*`, "i");
+                       Gf = new RegExp(`^,?\\s*(?:that|which)\\s+(${Tf})(?:s|es)?\\b\\s*`, "i"),
+                       Ef = new RegExp(`^,?\\s*(${Tf.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       kf = new RegExp(`^,?\\s*to\\s+(${Tf})\\b\\s*`, "i");
```

#### 2045. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22521` → after: `L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22521) · [Before (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22521)

```diff
-                           Vh = null !== (Bh = AF[xh]) && void 0 !== Bh ? Bh : AF[`${xh}e`];
+                           aK = null !== (iK = mf[pK]) && void 0 !== iK ? iK : mf[`${pK}e`];
```

#### 2046. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22554` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22554) · [Before (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22554)

```diff
-                         vh = null !== (bh = null === (Bh = SF.exec(Oh)) || void 0 === Bh ? void 0 : Bh[0]) && void 0 !== bh ? bh : "",
+                         VK = null !== (wK = null === (iK = Nf.exec(XK)) || void 0 === iK ? void 0 : iK[0]) && void 0 !== wK ? wK : "",
```

#### 2047. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22556` → after: `L22556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22556) · [Before (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22556)

```diff
-                         Rh = null !== (xh = null === (Vh = aF.exec(Zh)) || void 0 === Vh ? void 0 : Vh[0]) && void 0 !== xh ? xh : "";
+                         QK = null !== (pK = null === (aK = bf.exec(rK)) || void 0 === aK ? void 0 : aK[0]) && void 0 !== pK ? pK : "";
```

#### 2048. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22558` → after: `L22558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22558) · [Before (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22558)

```diff
-                         head: `${kh[0]}${vh}`,
+                         head: `${AK[0]}${VK}`,
```

#### 2049. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22569` → after: `L22569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22569) · [Before (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22569)

```diff
-                       if (null === kh || rF.test(null !== (Bh = kh[1]) && void 0 !== Bh ? Bh : "")) return null;
+                       if (null === AK || zf.test(null !== (iK = AK[1]) && void 0 !== iK ? iK : "")) return null;
```

#### 2050. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22573` → after: `L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22573) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22573)

```diff
-                       Oh = Oh.slice(null !== (xh = null === vh || void 0 === vh ? void 0 : vh[0].length) && void 0 !== xh ? xh : 0);
+                       XK = XK.slice(null !== (pK = null === VK || void 0 === VK ? void 0 : VK[0].length) && void 0 !== pK ? pK : 0);
```

#### 2051. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22576-L22579` → after: `L22576-L22579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22576-L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22576-L22579) · [Before (L22576-L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22576-L22579)

```diff
-                       if (null === Zh) return /\bwelcome\b/i.test(null !== (Rh = kh[1]) && void 0 !== Rh ? Rh : "") ? "drop" : null;
-                       const nh = "onPlayerJoin" === (0, qo.h)(bh.where) ? Vh.joinStep : "",
-                         oh = `change your welcome message ("${FF(bh.text)}") so it also ${Zh.verb} ${Zh.after}`;
-                       return `${Vh.head}${nh}${""===nh&&/^[A-Z]/.test(Vh.text)?`C${oh.slice(1)}`:oh}`
+                       if (null === rK) return /\bwelcome\b/i.test(null !== (QK = AK[1]) && void 0 !== QK ? QK : "") ? "drop" : null;
+                       const WK = "onPlayerJoin" === (0, fU.i)(wK.where) ? aK.joinStep : "",
+                         UK = `change your welcome message ("${Jf(wK.text)}") so it also ${rK.verb} ${rK.after}`;
+                       return `${aK.head}${WK}${""===WK&&/^[A-Z]/.test(aK.text)?`C${UK.slice(1)}`:UK}`
```

#### 2052. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22596` → after: `L22596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22596) · [Before (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22596)

```diff
-                       const Zh = (null !== (xh = null !== (Vh = null !== (kh = vh[1]) && void 0 !== kh ? kh : vh[2]) && void 0 !== Vh ? Vh : vh[3]) && void 0 !== xh ? xh : vh[4]).trim(),
+                       const rK = (null !== (pK = null !== (aK = null !== (AK = VK[1]) && void 0 !== AK ? AK : VK[2]) && void 0 !== aK ? aK : VK[3]) && void 0 !== pK ? pK : VK[4]).trim(),
```

#### 2053. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22607` → after: `L22607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22607) · [Before (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22607)

```diff
-                       return null === oh ? "drop" : `${Oh.head}Your shop already has "${Zh}": make it ${Zs[oh[1].toLowerCase()]}${nh.slice(oh[0].length)}`
+                       return null === UK ? "drop" : `${XK.head}Your shop already has "${rK}": make it ${ae[UK[1].toLowerCase()]}${WK.slice(UK[0].length)}`
```

#### 2054. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22618-L22619` → after: `L22618-L22619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22618-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22618-L22619) · [Before (L22618-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22618-L22619)

```diff
-                       const Zh = NF(null !== (Bh = null !== (xh = null !== (Vh = vh[1]) && void 0 !== Vh ? Vh : vh[2]) && void 0 !== xh ? xh : vh[3]) && void 0 !== Bh ? Bh : vh[4]),
-                         Rh = (null !== (kh = bh.calls) && void 0 !== kh ? kh : []).flatMap((hh => {
+                       const rK = Cf(null !== (iK = null !== (pK = null !== (aK = VK[1]) && void 0 !== aK ? aK : VK[2]) && void 0 !== pK ? pK : VK[3]) && void 0 !== iK ? iK : VK[4]),
+                         QK = (null !== (AK = wK.calls) && void 0 !== AK ? AK : []).flatMap((KK => {
```

#### 2055. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22621` → after: `L22621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22621) · [Before (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22621)

```diff
-                           return "giveItem" === hh.name && NF(null !== (bh = hh.strings[0]) && void 0 !== bh ? bh : "") === Zh ? [(0, qo.h)(hh.where)] : []
+                           return "giveItem" === KK.name && Cf(null !== (wK = KK.strings[0]) && void 0 !== wK ? wK : "") === rK ? [(0, fU.i)(KK.where)] : []
```

#### 2056. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22628` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22628) · [Before (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22628)

```diff
-                       return Rh.length > 0 && (0 === nh.size ? !oh : [...nh].every((hh => Rh.includes(hh))))
+                       return QK.length > 0 && (0 === WK.size ? !UK : [...WK].every((KK => QK.includes(KK))))
```

#### 2057. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22637` → after: `L22637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22637) · [Before (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22637)

```diff
-                       const vh = (null !== (Bh = bh.calls) && void 0 !== Bh ? Bh : []).filter((hh => hh.strings.some((hh => /leaderboard/i.test(hh)))));
+                       const VK = (null !== (iK = wK.calls) && void 0 !== iK ? iK : []).filter((KK => KK.strings.some((KK => /leaderboard/i.test(KK)))));
```

#### 2058. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22641-L22642` → after: `L22641-L22642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22641-L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22641-L22642) · [Before (L22641-L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22641-L22642)

```diff
-                         return /\bkills?\s*:/i.test(null !== (bh = hh.line) && void 0 !== bh ? bh : "")
-                       })) || (null !== (Zh = bh.messages) && void 0 !== Zh ? Zh : []).some((hh => {
+                         return /\bkills?\s*:/i.test(null !== (wK = KK.line) && void 0 !== wK ? wK : "")
+                       })) || (null !== (rK = wK.messages) && void 0 !== rK ? rK : []).some((KK => {
```

#### 2059. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22651` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22651) · [Before (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22651)

```diff
-                         return (null !== (bh = hh.line) && void 0 !== bh ? bh : "").toLowerCase().includes(Rh)
+                         return (null !== (wK = KK.line) && void 0 !== wK ? wK : "").toLowerCase().includes(QK)
```

#### 2060. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22658` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22658) · [Before (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22658)

```diff
-                       if (null === bh || void 0 === bh || hh.length > jk.q) return {
+                       if (null === wK || void 0 === wK || KK.length > mA.r) return {
```

#### 2061. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22677-L22678` → after: `L22677-L22678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22677-L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22677-L22678) · [Before (L22677-L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22677-L22678)

```diff
-                           const nh = (0, ll.x)(vh[0], Zh[0].length),
-                             oh = null === nh ? null : (0, ll.t)(vh[0], Zh[0].length),
+                           const WK = (0, Pq.t)(VK[0], rK[0].length),
+                             UK = null === WK ? null : (0, Pq.o)(VK[0], rK[0].length),
```

#### 2062. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22680` → after: `L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22680) · [Before (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22680)

```diff
-                             Th = null !== nh && /^\s*;?\s*(?:\/\/.*)?$/.test(Wh) ? (0, ll.h)(nh[Rh], new Map) : null,
+                             sK = null !== WK && /^\s*;?\s*(?:\/\/.*)?$/.test(vK) ? (0, Pq.f)(WK[QK], new Map) : null,
```

#### 2063. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22684` → after: `L22684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22684) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22684)

```diff
-                           if ((0, ll.e)(Hh, th.text)) return null;
+                           if ((0, Pq.d)(jK, tK.text)) return null;
```

#### 2064. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22687-L22688` → after: `L22687-L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22687-L22688) · [Before (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22687-L22688)

```diff
-                             Kh = jF(Hh),
-                             mh = cF.test(`${fh}\n${Xh}`) || "" !== Kh && Kh === jF(th.text),
+                             PK = of(jK),
+                             uK = ff.test(`${RK}\n${cK}`) || "" !== PK && PK === of(tK.text),
```

#### 2065. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22691-L22692` → after: `L22691-L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22691-L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22691-L22692) · [Before (L22691-L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22691-L22692)

```diff
-                           const lh = mh ? Hh.trim() : /[.!?]$/.test(th.text.trim()) ? `${th.text.trim()} ${wh}` : `${th.text.trim()}. ${wh}`,
-                             Ch = "onPlayerJoin" === (0, qo.h)(th.where),
+                           const qK = uK ? jK.trim() : /[.!?]$/.test(tK.text.trim()) ? `${tK.text.trim()} ${YK}` : `${tK.text.trim()}. ${YK}`,
+                             gK = "onPlayerJoin" === (0, fU.i)(tK.where),
```

#### 2066. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22695-L22696` → after: `L22695-L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22695-L22696) · [Before (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22695-L22696)

```diff
-                             Qh = `${th.line.slice(0,ih.start)}${(0,jk.Q)(lh,ih.quote)}${th.line.slice(ih.end)}`,
-                             Lh = `Change your welcome message ("${FF(th.text)}") to "${lh}".`,
+                             HK = `${tK.line.slice(0,IK.start)}${(0,mA.P)(qK,IK.quote)}${tK.line.slice(IK.end)}`,
+                             hK = `Change your welcome message ("${Jf(tK.text)}") to "${qK}".`,
```

#### 2067. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22704` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22704) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22704)

```diff
-                             newCode: [`${Yh}${Qh}`],
+                             newCode: [`${LK}${HK}`],
```

#### 2068. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22727` → after: `L22727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22727) · [Before (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22727)

```diff
-                         if (nZ.test(hh) && (Wh = !Wh), !Wh && /^##\s/.test(hh) && (nh = Kh, oh = /track|measure/i.test(hh)), null !== vh && Kh === vh.start) Rh.set(nh, (null !== (th = Rh.get(nh)) && void 0 !== th ? th : 0) + 1);
+                         if (sr.test(KK) && (vK = !vK), !vK && /^##\s/.test(KK) && (WK = PK, UK = /track|measure/i.test(KK)), null !== VK && PK === VK.start) QK.set(WK, (null !== (tK = QK.get(WK)) && void 0 !== tK ? tK : 0) + 1);
```

#### 2069. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22733` → after: `L22733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22733) · [Before (L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22733)

```diff
-                         if (Rh.set(nh, (null !== (Th = Rh.get(nh)) && void 0 !== Th ? Th : 0) + 1), null !== vh && Kh > vh.start && Kh < vh.end && /^\s*\d+[.)]/.test(hh)) {
+                         if (QK.set(WK, (null !== (sK = QK.get(WK)) && void 0 !== sK ? sK : 0) + 1), null !== VK && PK > VK.start && PK < VK.end && /^\s*\d+[.)]/.test(KK)) {
```

#### 2070. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22740-L22741` → after: `L22740-L22741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22740-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22740-L22741) · [Before (L22740-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22740-L22741)

```diff
-                           mh = null !== (Hh = null !== kh && void 0 !== kh ? kh : fh) && void 0 !== Hh ? Hh : null === Xh ? null : "drop",
-                           wh = null !== kh ? "drop" === kh ? "welcomeDropped" : "welcomeIdea" : null !== fh ? "drop" === fh ? "shopDropped" : "shopItem" : null !== Xh && void 0 !== Xh ? Xh : "givenDropped";
+                           uK = null !== (jK = null !== AK && void 0 !== AK ? AK : RK) && void 0 !== jK ? jK : null === cK ? null : "drop",
+                           YK = null !== AK ? "drop" === AK ? "welcomeDropped" : "welcomeIdea" : null !== RK ? "drop" === RK ? "shopDropped" : "shopItem" : null !== cK && void 0 !== cK ? cK : "givenDropped";
```

#### 2071. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22753` → after: `L22753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22753) · [Before (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22753)

```diff
-                         if ("drop" === Kh.to) fh.set(Kh.section, (null !== (Xh = fh.get(Kh.section)) && void 0 !== Xh ? Xh : 0) + 1)
+                         if ("drop" === PK.to) RK.set(PK.section, (null !== (cK = RK.get(PK.section)) && void 0 !== cK ? cK : 0) + 1)
```

#### 2072. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22806` → after: `L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22806) · [Before (L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22806)

```diff
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Bh}(?![\\p{L}\\p{N}])`, "iu").test(hh)
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${iK}(?![\\p{L}\\p{N}])`, "iu").test(KK)
```

#### 2073. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22809` → after: `L22809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22809) · [Before (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22809)

```diff
-                     function as(hh, bh, Bh) {
+                     function he(KK, wK, iK) {
```

#### 2074. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22819-L22820` → after: `L22819-L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22819-L22820) · [Before (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22819-L22820)

```diff
-                           for (const [Oh] of(0, ek.i)(hh, /\/[a-z][\w-]*/gi, (0, ek.n)("\\w/"))) xh.push(Oh);
-                         const Vh = (null !== (Bh = bh.calls) && void 0 !== Bh ? Bh : []).flatMap((hh => /^createShopItem/.test(hh.name) && void 0 !== hh.strings[0] ? [hh.strings[0]] : [])),
+                           for (const [XK] of(0, TA.e)(KK, /\/[a-z][\w-]*/gi, (0, TA.l)("\\w/"))) pK.push(XK);
+                         const aK = (null !== (iK = wK.calls) && void 0 !== iK ? iK : []).flatMap((KK => /^createShopItem/.test(KK.name) && void 0 !== KK.strings[0] ? [KK.strings[0]] : [])),
```

#### 2075. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22834` → after: `L22834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22834) · [Before (L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22834)

```diff
-                       return hh.length > ws ? `${hh.slice(0,ws-1).trimEnd()}\u2026` : hh
+                       return KK.length > Re ? `${KK.slice(0,Re-1).trimEnd()}\u2026` : KK
```

#### 2076. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22838` → after: `L22838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22838) · [Before (L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22838)

```diff
-                       return /[.!?]$/.test(hh.trim()) ? hh.trim() : `${hh.trim()}.`
+                       return /[.!?]$/.test(KK.trim()) ? KK.trim() : `${KK.trim()}.`
```

#### 2077. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22851-L22853` → after: `L22851-L22853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22851-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22851-L22853) · [Before (L22851-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22851-L22853)

```diff
-                             Oh = kh[1][0] === kh[1][0].toUpperCase() ? `${xh[0].toUpperCase()}${xh.slice(1)}` : xh,
-                             vh = `${null!==(Bh=kh[2])&&void 0!==Bh?Bh:""}${kh[3]}`;
-                           return `${hh.slice(0,kh.index)}${Oh} "${bh}" to your ${vh}${hh.slice(kh.index+kh[0].length)}`
+                             XK = AK[1][0] === AK[1][0].toUpperCase() ? `${pK[0].toUpperCase()}${pK.slice(1)}` : pK,
+                             VK = `${null!==(iK=AK[2])&&void 0!==iK?iK:""}${AK[3]}`;
+                           return `${KK.slice(0,AK.index)}${XK} "${wK}" to your ${VK}${KK.slice(AK.index+AK[0].length)}`
```

#### 2078. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22872-L22873` → after: `L22872-L22873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22872-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22872-L22873) · [Before (L22872-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22872-L22873)

```diff
-                       const nh = (0, ll.x)(vh[0], Zh[0].length),
-                         oh = null === nh ? null : (0, ll.t)(vh[0], Zh[0].length),
+                       const WK = (0, Pq.t)(VK[0], rK[0].length),
+                         UK = null === WK ? null : (0, Pq.o)(VK[0], rK[0].length),
```

#### 2079. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22875` → after: `L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22875) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22875)

```diff
-                         Th = null !== nh && /^\s*;?\s*(?:\/\/.*)?$/.test(Wh) ? (0, ll.h)(nh[Rh], new Map) : null,
+                         sK = null !== WK && /^\s*;?\s*(?:\/\/.*)?$/.test(vK) ? (0, Pq.f)(WK[QK], new Map) : null,
```

#### 2080. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22880` → after: `L22880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22880) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22880)

```diff
-                         const vh = (null !== (xh = bh.messages) && void 0 !== xh ? xh : []).filter((hh => void 0 !== hh.line && null !== Is(hh.line, hh.text) && !hh.text.includes("\u2026"))),
+                         const VK = (null !== (pK = wK.messages) && void 0 !== pK ? pK : []).filter((KK => void 0 !== KK.line && null !== Le(KK.line, KK.text) && !KK.text.includes("\u2026"))),
```

#### 2081. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22885` → after: `L22885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22885) · [Before (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22885)

```diff
-                           return null !== (Rh = vh.find((bh => bh.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === hh))) && void 0 !== Rh ? Rh : null
+                           return null !== (QK = VK.find((wK => wK.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === KK))) && void 0 !== QK ? QK : null
```

#### 2082. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22889` → after: `L22889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22889) · [Before (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22889)

```diff
-                         const oh = vh.filter((hh => (0, qo.h)(hh.where) === nh && new RegExp(`\\bapi\\.${Bh}\\s*\\(`).test(hh.line))),
+                         const UK = VK.filter((KK => (0, fU.i)(KK.where) === WK && new RegExp(`\\bapi\\.${iK}\\s*\\(`).test(KK.line))),
```

#### 2083. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22896-L22897` → after: `L22896-L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22896-L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22896-L22897) · [Before (L22896-L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22896-L22897)

```diff
-                         mh = as(fh.text, Hh, bh);
-                       if (0 === mh.length || !Cs.test(`${Xh}\n${Kh}`)) return null;
+                         uK = he(RK.text, jK, wK);
+                       if (0 === uK.length || !Pe.test(`${cK}\n${PK}`)) return null;
```

#### 2084. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22899` → after: `L22899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22899) · [Before (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22899)

```diff
-                       if ("" === wh || (0, ll.e)(wh, fh.text)) return null;
+                       if ("" === YK || (0, Pq.d)(YK, RK.text)) return null;
```

#### 2085. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22902` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22902) · [Before (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22902)

```diff
-                           if (null === Bh) return `${gs(hh)} ${gs(bh)}`;
+                           if (null === iK) return `${be(KK)} ${be(wK)}`;
```

#### 2086. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22904` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22904) · [Before (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22904)

```diff
-                           return "" === xh ? `${Bh[1]} ${gs(bh)}` : `${Bh[1]} ${gs(bh)} ${xh}`
+                           return "" === pK ? `${iK[1]} ${be(wK)}` : `${iK[1]} ${be(wK)} ${pK}`
```

#### 2087. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22908-L22909` → after: `L22908-L22909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22908-L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22908-L22909) · [Before (L22908-L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22908-L22909)

```diff
-                         Yh = `${fh.line.slice(0,Ch.start)}${(0,jk.Q)(lh,Ch.quote)}${fh.line.slice(Ch.end)}`,
-                         Qh = `Change your ${/\bwelcome\b/i.test(fh.text)?`welcome message ("${Ns(fh.text)}")`:`"${Ns(fh.text)}" message in ${(0,qo.h)(fh.where)}`} so it also says "${wh}".`,
+                         LK = `${RK.line.slice(0,gK.start)}${(0,mA.P)(qK,gK.quote)}${RK.line.slice(gK.end)}`,
+                         HK = `Change your ${/\bwelcome\b/i.test(RK.text)?`welcome message ("${Ne(RK.text)}")`:`"${Ne(RK.text)}" message in ${(0,fU.i)(RK.where)}`} so it also says "${YK}".`,
```

#### 2088. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22918` → after: `L22918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22918) · [Before (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22918)

```diff
-                         newCode: [`${ih}${Yh}`],
+                         newCode: [`${IK}${LK}`],
```

#### 2089. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22926` → after: `L22926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22926) · [Before (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22926)

```diff
-                         null !== bh && null !== xh && (hh[dh] = `${bh[0]}${xh[1]}${Qh}`)
+                         null !== wK && null !== pK && (KK[bK] = `${wK[0]}${pK[1]}${HK}`)
```

#### 2090. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22944` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22944) · [Before (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22944)

```diff
-                       const [, Vh, kh, Oh, vh, Zh] = xh, Rh = (null !== (Bh = bh.messages) && void 0 !== Bh ? Bh : []).find((hh => ds(hh.text) === ds(vh)));
+                       const [, aK, AK, XK, VK, rK] = pK, QK = (null !== (iK = wK.messages) && void 0 !== iK ? iK : []).find((KK => Ie(KK.text) === Ie(VK)));
```

#### 2091. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22946-L22947` → after: `L22946-L22947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22946-L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22946-L22947) · [Before (L22946-L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22946-L22947)

```diff
-                       const nh = as(Rh.text, Oh, bh);
-                       if (0 === nh.length || (0, ll.e)(Oh, Rh.text)) return null;
+                       const WK = he(QK.text, XK, wK);
+                       if (0 === WK.length || (0, Pq.d)(XK, QK.text)) return null;
```

#### 2092. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22949` → after: `L22949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22949) · [Before (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22949)

```diff
-                         to: `${Vh}${kh}hange your "${vh}" message in ${(0,qo.h)(Rh.where)} so it also says "${Oh}"${Zh}`,
+                         to: `${aK}${AK}hange your "${VK}" message in ${(0,fU.i)(QK.where)} so it also says "${XK}"${rK}`,
```

#### 2093. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22955` → after: `L22955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22955) · [Before (L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22955)

```diff
-                       es = new RegExp(`\\b(?:the|your)\\s+(${[...cs,...Ds].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       fe = new RegExp(`\\b(?:the|your)\\s+(${[...Oe,...de].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2094. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22984` → after: `L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22984) · [Before (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22984)

```diff
-                       const xh = null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.messageOrders) && void 0 !== Bh ? Bh : [];
+                       const pK = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.messageOrders) && void 0 !== iK ? iK : [];
```

#### 2095. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22990` → after: `L22990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L22990) · [Before (L22990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L22990)

```diff
-                       const kh = of(hh, (hh => {
+                       const AK = vR(KK, (KK => {
```

#### 2096. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23052` → after: `L23052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23052) · [Before (L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23052)

```diff
-                       return `(?:\\b${hh}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${hh}s?\\b)`
+                       return `(?:\\b${KK}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${KK}s?\\b)`
```

#### 2097. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23074` → after: `L23074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23074) · [Before (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23074)

```diff
-                         for (const bh of (0, ek.i)(hh[Vh], Bh, xh)) {
+                         for (const wK of (0, TA.e)(KK[aK], iK, pK)) {
```

#### 2098. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23097-L23100` → after: `L23097-L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23097-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23097-L23100) · [Before (L23097-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23097-L23100)

```diff
-                         Oh = `[\\w'\u2019-]+${kh}`,
-                         vh = `(?:['\u2019]s)?${kh}(?:${Oh}){0,${bq}}?`,
-                         Zh = new RegExp(`(?:^|[^\\w-])${xh}(?![\\w-])${vh}${Vh}|${Vh}${vh}(?:${Oh})?${xh}(?![\\w-])`, "i");
-                       return (0, jk.m)(hh).some((hh => Zh.test(hh)))
+                         XK = `[\\w'\u2019-]+${AK}`,
+                         VK = `(?:['\u2019]s)?${AK}(?:${XK}){0,${Ge}}?`,
+                         rK = new RegExp(`(?:^|[^\\w-])${pK}(?![\\w-])${VK}${aK}|${aK}${VK}(?:${XK})?${pK}(?![\\w-])`, "i");
+                       return (0, mA.o)(KK).some((KK => rK.test(KK)))
```

#### 2099. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23104-L23105` → after: `L23104-L23105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23104-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23104-L23105) · [Before (L23104-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23104-L23105)

```diff
-                       const Bh = new RegExp(`\\b(${bh})\\s+\\d+`, "i").exec(hh);
-                       return null === Bh ? bh : Bh[1]
+                       const iK = new RegExp(`\\b(${wK})\\s+\\d+`, "i").exec(KK);
+                       return null === iK ? wK : iK[1]
```

#### 2100. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23110` → after: `L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23110) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23110)

```diff
-                       return (null !== (bh = null === hh || void 0 === hh ? void 0 : hh.ordinals) && void 0 !== bh ? bh : []).filter((hh => /^[a-z]{3,20}$/.test(hh.thing)))
+                       return (null !== (wK = null === KK || void 0 === KK ? void 0 : KK.ordinals) && void 0 !== wK ? wK : []).filter((KK => /^[a-z]{3,20}$/.test(KK.thing)))
```

#### 2101. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23128` → after: `L23128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23128) · [Before (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23128)

```diff
-                         const bh = `${Zh.unit}\n${Zh.n}`;
+                         const wK = `${rK.unit}\n${rK.n}`;
```

#### 2102. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23131-L23133` → after: `L23131-L23133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23131-L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23131-L23133) · [Before (L23131-L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23131-L23133)

```diff
-                           Rh = new RegExp(`(?:^|[^\\w-])${us}\\s+(?:the|your)\\s+${Es}$`, "i"),
-                           nh = new RegExp(`${xh}(?![\\w-])`, "gi"),
-                           oh = "final" === Zh.thing ? ` (${Zq(hh,Zh.unit)} ${Zh.n})` : ` ${"round"===Zh.unit?"in":"on"} ${Zq(hh,Zh.unit)} ${Zh.n}`,
+                           QK = new RegExp(`(?:^|[^\\w-])${me}\\s+(?:the|your)\\s+${Se}$`, "i"),
+                           WK = new RegExp(`${pK}(?![\\w-])`, "gi"),
+                           UK = "final" === rK.thing ? ` (${wo(KK,rK.unit)} ${rK.n})` : ` ${"round"===rK.unit?"in":"on"} ${wo(KK,rK.unit)} ${rK.n}`,
```

#### 2103. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23135-L23136` → after: `L23135-L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23135-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23135-L23136) · [Before (L23135-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23135-L23136)

```diff
-                           Th = new RegExp(`(?:^|[^\\d.,])${Zh.n}(?!\\d|[.,]\\d)`),
-                           Hh = kq(Vh, kh, nh, (0, ek.n)("\\w-"));
+                           sK = new RegExp(`(?:^|[^\\d.,])${rK.n}(?!\\d|[.,]\\d)`),
+                           jK = ne(aK, AK, WK, (0, TA.l)("\\w-"));
```

#### 2104. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23143` → after: `L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23143) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23143)

```diff
-                         Bh.has(th) || !Rh.test(Kh.slice(0, fh)) || /^(?:['\u2019]s\b|-)/.test(Kh.slice(mh)) || Th.test(Kh.slice(wh, lh)) || Wh.test(Kh.slice(mh, lh)) || !hq.test(Kh.slice(mh)) || (Vh[th] = `${Kh.slice(0,mh)}${oh}${Kh.slice(mh)}`, Oh.push({
+                         iK.has(tK) || !QK.test(PK.slice(0, RK)) || /^(?:['\u2019]s\b|-)/.test(PK.slice(uK)) || sK.test(PK.slice(YK, qK)) || vK.test(PK.slice(uK, qK)) || !Te.test(PK.slice(uK)) || (aK[tK] = `${PK.slice(0,uK)}${UK}${PK.slice(uK)}`, XK.push({
```

#### 2105. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23145` → after: `L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23145) · [Before (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23145)

```diff
-                           text: `${Kh.slice(fh,mh)}${oh}`
+                           text: `${PK.slice(RK,uK)}${UK}`
```

#### 2106. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23149` → after: `L23149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23149) · [Before (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23149)

```diff
-                         markdown: 0 === Oh.length ? hh : Vh.join("\n"),
+                         markdown: 0 === XK.length ? KK : aK.join("\n"),
```

#### 2107. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23188` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23188) · [Before (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23188)

```diff
-                         sections: hh.sections.map(((hh, bh) => nh[bh + 1] === hh.markdown ? hh : {
+                         sections: KK.sections.map(((KK, wK) => WK[wK + 1] === KK.markdown ? KK : {
```

#### 2108. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23198` → after: `L23198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23198) · [Before (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23198)

```diff
-                         Vh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.ordinals) && void 0 !== Bh ? Bh : [],
+                         aK = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.ordinals) && void 0 !== iK ? iK : [],
```

#### 2109. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23204` → after: `L23204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23204) · [Before (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23204)

```diff
-                           return `${bh}\n${Bh}`
+                           return `${wK}\n${iK}`
```

#### 2110. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23218` → after: `L23218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23218) · [Before (L23218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23218)

```diff
-                         })).filter((hh => "final" !== hh)), nh = Rh.includes("boss") ? "boss" : null !== (Oh = Rh[0]) && void 0 !== Oh ? Oh : null;
+                         })).filter((KK => "final" !== KK)), WK = QK.includes("boss") ? "boss" : null !== (XK = QK[0]) && void 0 !== XK ? XK : null;
```

#### 2111. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23227` → after: `L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23227) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23227)

```diff
-                           const Bh = Zh ? `${bh("your last")} ${hh}, ${bh("with the")} ${nh}` : `${bh("your")} ${nh} ${hh}`;
+                           const iK = rK ? `${wK("your last")} ${KK}, ${wK("with the")} ${WK}` : `${wK("your")} ${WK} ${KK}`;
```

#### 2112. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23233-L23234` → after: `L23233-L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23233-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23233-L23234) · [Before (L23233-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23233-L23234)

```diff
-                           paren: `${bh("your last")} ${hh}`,
-                           inline: `${bh("your last")} ${hh}`
+                           paren: `${wK("your last")} ${KK}`,
+                           inline: `${wK("your last")} ${KK}`
```

#### 2113. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23242-L23243` → after: `L23242-L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23242-L23243) · [Before (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23242-L23243)

```diff
-                       return 0 === bh.size ? [...hh] : hh.map((hh => "string" !== typeof hh ? hh : hh.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((hh, xh, Vh, kh) => {
-                         const Oh = `${xh.toLowerCase()}\n${Vh}`,
+                       return 0 === wK.size ? [...KK] : KK.map((KK => "string" !== typeof KK ? KK : KK.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((KK, pK, aK, AK) => {
+                         const XK = `${pK.toLowerCase()}\n${aK}`,
```

#### 2114. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23245` → after: `L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23245) · [Before (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23245)

```diff
-                         return void 0 === vh || Bh.has(Oh) || null !== kh && void 0 !== kh && kh.includes("\u2192") ? hh : (Bh.add(Oh), void 0 === kh ? `${xh} ${Vh} (${vh.paren})` : `${xh} ${Vh}, ${vh.inline}${kh}`)
+                         return void 0 === VK || iK.has(XK) || null !== AK && void 0 !== AK && AK.includes("\u2192") ? KK : (iK.add(XK), void 0 === AK ? `${pK} ${aK} (${VK.paren})` : `${pK} ${aK}, ${VK.inline}${AK}`)
```

#### 2115. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23280` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23280) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23280)

```diff
-                         keep: (0, ek.k)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, TA.i)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2116. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23341` → after: `L23341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23341) · [Before (L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23341)

```diff
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Bh}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Bh}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(hh.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${iK}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${iK}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(KK.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2117. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23346` → after: `L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23346) · [Before (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23346)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,jk.h)(bh)}(?![\\w])`).test(hh)
+                       return new RegExp(`(?:^|\\W)${(0,mA.h)(wK)}(?![\\w])`).test(KK)
```

#### 2118. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23382` → after: `L23382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23382) · [Before (L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23382)

```diff
-                         } = Rh[0], Wh = nh.split(".").pop(), Th = /(?:ms|millis?)$/i.test(Wh) || /\*\s*1000$/.test(oh) ? lF(/ms$/i.test(Wh) ? Wh : `${Wh}_MS`, oh.trim()) : null, Hh = null === Th ? null : /^[\d.]+/.exec(Th)[0];
+                         } = QK[0], vK = WK.split(".").pop(), sK = /(?:ms|millis?)$/i.test(vK) || /\*\s*1000$/.test(UK) ? Rf(/ms$/i.test(vK) ? vK : `${vK}_MS`, UK.trim()) : null, jK = null === sK ? null : /^[\d.]+/.exec(sK)[0];
```

#### 2119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23393` → after: `L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23393) · [Before (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23393)

```diff
-                             return `${hh} (\`${nh}${kh?"":` = ${oh.trim()}${null===Th?"":` // ${Th}`}`}\`)`
+                             return `${KK} (\`${WK}${AK?"":` = ${UK.trim()}${null===sK?"":` // ${sK}`}`}\`)`
```

#### 2120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23404` → after: `L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23404) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23404)

```diff
-                         const xh = null !== (Bh = hh.calls) && void 0 !== Bh ? Bh : null;
+                         const pK = null !== (iK = KK.calls) && void 0 !== iK ? iK : null;
```

#### 2121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23476` → after: `L23476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23476) · [Before (L23476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23476)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${hh}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${KK}\\b(?!\\s*-)`, "i"),
```

#### 2122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23486` → after: `L23486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23486) · [Before (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23486)

```diff
-                             return [/^[A-Z]/.test(xh) ? `${Rh[0].toUpperCase()}${Rh.slice(1)}` : Rh, ...Vh, kh].join(" ")
+                             return [/^[A-Z]/.test(pK) ? `${QK[0].toUpperCase()}${QK.slice(1)}` : QK, ...aK, AK].join(" ")
```

#### 2123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23508` → after: `L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23508) · [Before (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23508)

```diff
-                           return [`\`${bh}\``, `${bh}:`, `"${bh}"`, `${bh} event`]
+                           return [`\`${wK}\``, `${wK}:`, `"${wK}"`, `${wK} event`]
```

#### 2124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23516` → after: `L23516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23516) · [Before (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23516)

```diff
-                         rewrite: hh => `${hh} (logged as \`${Oh}\`)`
+                         rewrite: KK => `${KK} (logged as \`${XK}\`)`
```

#### 2125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23524` → after: `L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23524) · [Before (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23524)

```diff
-                         rewrite: hh => `${hh} (logged as \`${vh}\`)`
+                         rewrite: KK => `${KK} (logged as \`${VK}\`)`
```

#### 2126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23544` → after: `L23544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23544) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23544)

```diff
-                             return bh.includes(xh) ? `${Bh} (logged as \`${hh}: ${xh}\`)` : null
+                             return wK.includes(pK) ? `${iK} (logged as \`${KK}: ${pK}\`)` : null
```

#### 2127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23553` → after: `L23553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23553) · [Before (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23553)

```diff
-                       for (const xh of (0, ek.i)(hh, new RegExp(bh.phrase.source, "gi"), bh.keep)) {
+                       for (const pK of (0, TA.e)(KK, new RegExp(wK.phrase.source, "gi"), wK.keep)) {
```

#### 2128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23562` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23562) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23562)

```diff
-                         if (null !== vh && vh !== xh[0]) return `${hh.slice(0,Vh)}${vh}${hh.slice(kh)}`
+                         if (null !== VK && VK !== pK[0]) return `${KK.slice(0,aK)}${VK}${KK.slice(AK)}`
```

#### 2129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23613-L23617` → after: `L23613-L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23613-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23613-L23617) · [Before (L23613-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23613-L23617)

```diff
-                       aq = new RegExp(String.raw`(${Sq})\s*,\s*(${Sq})\s*,\s*(${Sq})(?![\w.])`, "g"),
-                       Nq = (0, ek.n)("\\w."),
-                       gq = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Sq}|x)(\s*,\s*)(${Sq}|y)(\s*,\s*)(${Sq}|z)(\s*\]?\s*\))`, "g"),
-                       Fq = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Sq}|x)(\s*,\s*)(${Sq}|y)(\s*,\s*)(${Sq}|z)(\s*\]?\s*,)`, "g"),
-                       sq = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Sq})\s*,\s*(${Sq})\s*,\s*(${Sq})\s*\]`),
+                       Ho = new RegExp(String.raw`(${Lo})\s*,\s*(${Lo})\s*,\s*(${Lo})(?![\w.])`, "g"),
+                       ho = (0, TA.l)("\\w."),
+                       No = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Lo}|x)(\s*,\s*)(${Lo}|y)(\s*,\s*)(${Lo}|z)(\s*\]?\s*\))`, "g"),
+                       bo = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Lo}|x)(\s*,\s*)(${Lo}|y)(\s*,\s*)(${Lo}|z)(\s*\]?\s*,)`, "g"),
+                       Co = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Lo})\s*,\s*(${Lo})\s*,\s*(${Lo})\s*\]`),
```

#### 2130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23649` → after: `L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23649) · [Before (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23649)

```diff
-                             const kh = null !== (Vh = Bh.get(hh)) && void 0 !== Vh ? Vh : new Map;
+                             const AK = null !== (aK = iK.get(KK)) && void 0 !== aK ? aK : new Map;
```

#### 2131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23664` → after: `L23664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23664) · [Before (L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23664)

```diff
-                           for (const kh of [...hh.callbacks, ...null !== (Bh = hh.functions) && void 0 !== Bh ? Bh : []]) {
+                           for (const AK of [...KK.callbacks, ...null !== (iK = KK.functions) && void 0 !== iK ? iK : []]) {
```

#### 2132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23687` → after: `L23687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23687) · [Before (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23687)

```diff
-                             of [...null !== (xh = hh.messages) && void 0 !== xh ? xh : [], ...null !== (Vh = hh.calls) && void 0 !== Vh ? Vh : []]) {
+                             of [...null !== (pK = KK.messages) && void 0 !== pK ? pK : [], ...null !== (aK = KK.calls) && void 0 !== aK ? aK : []]) {
```

#### 2133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23696` → after: `L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23696) · [Before (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23696)

```diff
-                             text: `${kh.name} = ${kh.value}`,
+                             text: `${AK.name} = ${AK.value}`,
```

#### 2134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23706` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23706) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23706)

```diff
-                         for (const xh of (0, ek.i)(Vh, aq, Nq)) bh.add(Uq([xh[1], xh[2], xh[3]]));
+                         for (const pK of (0, TA.e)(aK, Ho, ho)) wK.add(yo([pK[1], pK[2], pK[3]]));
```

#### 2135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23712` → after: `L23712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23712) · [Before (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23712)

```diff
-                             test: `${null!==Oh&&void 0!==Oh?Oh:""} ${Vh.slice(0,hh.index)}`,
+                             test: `${null!==XK&&void 0!==XK?XK:""} ${aK.slice(0,KK.index)}`,
```

#### 2136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23716` → after: `L23716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23716) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23716)

```diff
-                             test: `${null!==Oh&&void 0!==Oh?Oh:""} ${Bh[1]}`,
+                             test: `${null!==XK&&void 0!==XK?XK:""} ${iK[1]}`,
```

#### 2137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23722` → after: `L23722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23722) · [Before (L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23722)

```diff
-                         xh(Rh ? rq(Zh.test, !1) : null !== nh && void 0 !== nh ? nh : rq(kh, !1), Zh.position, kh)
+                         pK(QK ? xo(rK.test, !1) : null !== WK && void 0 !== WK ? WK : xo(AK, !1), rK.position, AK)
```

#### 2138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23740-L23742` → after: `L23740-L23742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23740-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23740-L23742) · [Before (L23740-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23740-L23742)

```diff
-                             if (null === hh || "" === hh[1] || !new RegExp(`^${Sq}$`).test(Oh)) continue;
-                             const vh = null !== (xh = bh.get(hh[1])) && void 0 !== xh ? xh : {};
-                             vh[hh[2].toLowerCase()] = Oh, bh.set(hh[1], vh), Bh.set(hh[1], [...null !== (Vh = Bh.get(hh[1])) && void 0 !== Vh ? Vh : [], kh])
+                             if (null === KK || "" === KK[1] || !new RegExp(`^${Lo}$`).test(XK)) continue;
+                             const VK = null !== (pK = wK.get(KK[1])) && void 0 !== pK ? pK : {};
+                             VK[KK[2].toLowerCase()] = XK, wK.set(KK[1], VK), iK.set(KK[1], [...null !== (aK = iK.get(KK[1])) && void 0 !== aK ? aK : [], AK])
```

#### 2139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23775-L23777` → after: `L23775-L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23775-L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23775-L23777) · [Before (L23775-L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23775-L23777)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${hh}\b|\{[^}]*\b${hh}\b|${hh}\b)|\(([^()]*\b)?${hh}\b[^()]*\)\s*=>`).test(bh)) return !0;
-                       const Zh = new Set(null !== (Vh = Bh.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Vh ? Vh : []),
-                         Rh = [...null !== (kh = xh.messages) && void 0 !== kh ? kh : [], ...null !== (Oh = xh.calls) && void 0 !== Oh ? Oh : []].flatMap((hh => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${KK}\b|\{[^}]*\b${KK}\b|${KK}\b)|\(([^()]*\b)?${KK}\b[^()]*\)\s*=>`).test(wK)) return !0;
+                       const rK = new Set(null !== (aK = iK.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== aK ? aK : []),
+                         QK = [...null !== (AK = pK.messages) && void 0 !== AK ? AK : [], ...null !== (XK = pK.calls) && void 0 !== XK ? XK : []].flatMap((KK => {
```

#### 2140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23784` → after: `L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23784) · [Before (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23784)

```diff
-                       return [...xh.callbacks, ...null !== (vh = xh.functions) && void 0 !== vh ? vh : []].some((bh => {
+                       return [...pK.callbacks, ...null !== (VK = pK.functions) && void 0 !== VK ? VK : []].some((wK => {
```

#### 2141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23786` → after: `L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23786) · [Before (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23786)

```diff
-                         return (Zh.has(bh.name) || Rh.includes(bh.name)) && ((null !== (Bh = bh.params) && void 0 !== Bh ? Bh : []).includes(hh) || (null !== (xh = null === (Vh = bh.body) || void 0 === Vh ? void 0 : Vh.locals) && void 0 !== xh ? xh : []).includes(hh))
+                         return (rK.has(wK.name) || QK.includes(wK.name)) && ((null !== (iK = wK.params) && void 0 !== iK ? iK : []).includes(KK) || (null !== (pK = null === (aK = wK.body) || void 0 === aK ? void 0 : aK.locals) && void 0 !== pK ? pK : []).includes(KK))
```

#### 2142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23814` → after: `L23814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23814) · [Before (L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23814)

```diff
-                         const Bh = [...hh.matchAll(new RegExp(String.raw`\b${mg}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((hh => {
+                         const iK = [...KK.matchAll(new RegExp(String.raw`\b${sd}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((KK => {
```

#### 2143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23842)

```diff
-                       for (const Xh of null !== (Hh = null === Vh || void 0 === Vh ? void 0 : Vh.codeLines) && void 0 !== Hh ? Hh : []) {
+                       for (const cK of null !== (jK = null === aK || void 0 === aK ? void 0 : aK.codeLines) && void 0 !== jK ? jK : []) {
```

#### 2144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23844` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23844) · [Before (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23844)

```diff
-                         for (const hh of (0, ek.i)(Xh, aq, Nq)) vh.add(Uq([hh[1], hh[2], hh[3]]))
+                         for (const KK of (0, TA.e)(cK, Ho, ho)) VK.add(yo([KK[1], KK[2], KK[3]]))
```

#### 2145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23863-L23866` → after: `L23863-L23866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23863-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23863-L23866) · [Before (L23863-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23863-L23866)

```diff
-                       const Vh = new RegExp(String.raw`\bthe\s+(?:${xh.join("|")})\b`, "gi");
-                       return hh.replace(bh ? Pq : yq, (hh => hh.replace(Vh, (hh => {
-                         const bh = `the ${Bh}`;
-                         return hh === hh.toUpperCase() ? bh.toUpperCase() : /^The/.test(hh) ? `T${bh.slice(1)}` : bh
+                       const aK = new RegExp(String.raw`\bthe\s+(?:${pK.join("|")})\b`, "gi");
+                       return KK.replace(wK ? Zo : Fo, (KK => KK.replace(aK, (KK => {
+                         const wK = `the ${iK}`;
+                         return KK === KK.toUpperCase() ? wK.toUpperCase() : /^The/.test(KK) ? `T${wK.slice(1)}` : wK
```

#### 2146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23900` → after: `L23900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23900) · [Before (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23900)

```diff
-                         th = hz(Wh.code, null !== (Vh = Wh.where) && void 0 !== Vh ? Vh : "", Th, bh, Bh, xh, kh);
+                         tK = Go(vK.code, null !== (aK = vK.where) && void 0 !== aK ? aK : "", sK, wK, iK, pK, AK);
```

#### 2147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23906` → after: `L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23906) · [Before (L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23906)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(bh=arguments.length<=2?void 0:arguments[2])&&void 0!==bh?bh:""}${Bh}${arguments.length<=4?void 0:arguments[4]}${xh}${arguments.length<=6?void 0:arguments[6]}${Vh}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(wK=arguments.length<=2?void 0:arguments[2])&&void 0!==wK?wK:""}${iK}${arguments.length<=4?void 0:arguments[4]}${pK}${arguments.length<=6?void 0:arguments[6]}${aK}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23927` → after: `L23927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23927) · [Before (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23927)

```diff
-                         const hh = [...bh.playerText, ...(null !== (Xh = bh.messages) && void 0 !== Xh ? Xh : []).map((hh => {
+                         const KK = [...wK.playerText, ...(null !== (cK = wK.messages) && void 0 !== cK ? cK : []).map((KK => {
```

#### 2149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23932-L23933` → after: `L23932-L23933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23932-L23933) · [Before (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23932-L23933)

```diff
-                           })), null !== (Kh = null === Bh || void 0 === Bh ? void 0 : Bh.gameText) && void 0 !== Kh ? Kh : ""].join("\n"),
-                           xh = ["exit", "finish line", "finish"].filter((bh => !new RegExp(`\\b${bh.split(" ")[0]}`, "i").test(hh)));
+                           })), null !== (PK = null === iK || void 0 === iK ? void 0 : iK.gameText) && void 0 !== PK ? PK : ""].join("\n"),
+                           pK = ["exit", "finish line", "finish"].filter((wK => !new RegExp(`\\b${wK.split(" ")[0]}`, "i").test(KK)));
```

#### 2150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23943` → after: `L23943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23943) · [Before (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23943)

```diff
-                       return 0 === Hh.length ? Oh : {
+                       return 0 === jK.length ? XK : {
```

#### 2151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23948` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23948) · [Before (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23948)

```diff
-                     const xz = (0, ek.n)("\\w");
+                     const no = (0, TA.l)("\\w");
```

#### 2152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23964` → after: `L23964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23964) · [Before (L23964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23964)

```diff
-                         vh = null !== Oh && Oh.length >= 3 && !/^-?\d+$/.test(Oh) ? Oh : null,
+                         VK = null !== XK && XK.length >= 3 && !/^-?\d+$/.test(XK) ? XK : null,
```

#### 2153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23966-L23968` → after: `L23966-L23968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23966-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23966-L23968) · [Before (L23966-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23966-L23968)

```diff
-                         Rh = null !== (bh = null === (Bh = /(?:^|\s|:)(-?\d+)$/.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null,
-                         nh = null === Rh ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,jk.h)(Rh)}(?![\\w]|\\.\\d)`,
-                         oh = `(${Zh.join("|")})(?![\\w])${nh}`,
+                         QK = null !== (wK = null === (iK = /(?:^|\s|:)(-?\d+)$/.exec(KK)) || void 0 === iK ? void 0 : iK[1]) && void 0 !== wK ? wK : null,
+                         WK = null === QK ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,mA.h)(QK)}(?![\\w]|\\.\\d)`,
+                         UK = `(${rK.join("|")})(?![\\w])${WK}`,
```

#### 2154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23973-L23975` → after: `L23973-L23975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23973-L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L23973-L23975) · [Before (L23973-L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L23973-L23975)

```diff
-                           parts: (0, jk.w)(hh),
-                           atStart: new RegExp(`^(?:${oh})`, "i"),
-                           anywhere: new RegExp(`(?:${oh})`, "gi")
+                           parts: (0, mA.x)(KK),
+                           atStart: new RegExp(`^(?:${UK})`, "i"),
+                           anywhere: new RegExp(`(?:${UK})`, "gi")
```

#### 2155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24008` → after: `L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24008) · [Before (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24008)

```diff
-                       for (const Bh of (0, ek.i)(hh, bh.anywhere, xz)) {
+                       for (const iK of (0, TA.e)(KK, wK.anywhere, no)) {
```

#### 2156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24029` → after: `L24029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24029) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24029)

```diff
-                       return [hh, ...bh.flowSteps].some((bh => bh.from === hh.from && (0, jk.w)(bh.to).some((hh => Oz.test(hh)))))
+                       return [KK, ...wK.flowSteps].some((wK => wK.from === KK.from && (0, mA.x)(wK.to).some((KK => wF.test(KK)))))
```

#### 2157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24038` → after: `L24038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24038) · [Before (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24038)

```diff
-                       for (const Bh of (0, ek.i)(hh, tz, (0, ek.n)("\\w.,"))) {
+                       for (const iK of (0, TA.e)(KK, WF, (0, TA.l)("\\w.,"))) {
```

#### 2158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24075` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24075) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24075)

```diff
-                       }(bh, hh)))))) && void 0 !== Vh ? Vh : null : 1 === Bh.length && Cz.test(bh) ? Bh[0] : null
+                       }(wK, KK)))))) && void 0 !== aK ? aK : null : 1 === iK.length && cF.test(wK) ? iK[0] : null
```

#### 2159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24108` → after: `L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24108) · [Before (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24108)

```diff
-                       return null !== bh.word && null !== hh.number && Rz(bh.word, hh) ? `${bh.word} ${hh.number}` : bh.isValue && null !== hh.value ? hh.value : hh.plain
+                       return null !== wK.word && null !== KK.number && aF(wK.word, KK) ? `${wK.word} ${KK.number}` : wK.isValue && null !== KK.value ? KK.value : KK.plain
```

#### 2160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24121` → after: `L24121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24121) · [Before (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24121)

```diff
-                       const Oh = null === bh.to.number ? null : new RegExp(`^${(0,jk.h)(bh.to.number)}(?![\\w]|\\.\\d)`).exec(Vh);
+                       const XK = null === wK.to.number ? null : new RegExp(`^${(0,mA.h)(wK.to.number)}(?![\\w]|\\.\\d)`).exec(aK);
```

#### 2161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24175` → after: `L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24175) · [Before (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24175)

```diff
-                           Sh = null !== (Zh = null !== (Rh = iz(Jh, wh, Ih)) && void 0 !== Rh ? Rh : iz(Jh, wh, qz(Ih, Lh))) && void 0 !== Zh ? Zh : ph && 1 === Ih.length && 0 === mz(Jh).length ? Ih[0] : null;
+                           JK = null !== (rK = null !== (QK = PF(DK, YK, CK)) && void 0 !== QK ? QK : PF(DK, YK, MF(CK, hK))) && void 0 !== rK ? rK : NK && 1 === CK.length && 0 === jF(DK).length ? CK[0] : null;
```

#### 2162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24185-L24186` → after: `L24185-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24185-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24185-L24186) · [Before (L24185-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24185-L24186)

```diff
-                         })), gh = Nz(az(null === Hh || void 0 === Hh ? void 0 : Hh.toLowerCase(), th, fh), xh), Fh = Kh + Th.indexOf(fh) - (null !== (nh = null === Ch || void 0 === Ch || null === (oh = Ch[1]) || void 0 === oh ? void 0 : oh.length) && void 0 !== nh ? nh : 0);
-                         let sh = `${gh} `,
+                         })), dK = bF(NF(null === jK || void 0 === jK ? void 0 : jK.toLowerCase(), tK, RK), pK), fK = PK + sK.indexOf(RK) - (null !== (WK = null === gK || void 0 === gK || null === (UK = gK[1]) || void 0 === UK ? void 0 : UK.length) && void 0 !== WK ? WK : 0);
+                         let eK = `${dK} `,
```

#### 2163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24189` → after: `L24189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24189) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24189)

```diff
-                         if (null !== Nh) sh = `${gh} ${Nh.text} after ${Qh.slice(0,ah.length)}`, qh = mh + Yh.length + ah.length + Nh.length, zh = qh;
+                         if (null !== OK) eK = `${dK} ${OK.text} after ${HK.slice(0,MK.length)}`, oK = uK + LK.length + MK.length + OK.length, FK = oK;
```

#### 2164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24196)

```diff
-                             sh = `${gh} ${bh.slice(Bh[0].length,Bh[0].length+xh.length)} after ${hh}`, qh = mh + hh.length + Bh[0].length + xh.length, zh = qh
+                             eK = `${dK} ${wK.slice(iK[0].length,iK[0].length+pK.length)} after ${KK}`, oK = uK + KK.length + iK[0].length + pK.length, FK = oK
```

#### 2165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24199` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24199) · [Before (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24199)

```diff
-                             sh = `${gh} ${/^[a-z][a-z_]*$/.test(hh)&&new RegExp(`\\bthe\\s+${(0,jk.h)(hh)}\\b`,"i").test(Jh)?"the ":""}${hh} after `, qh = mh
+                             eK = `${dK} ${/^[a-z][a-z_]*$/.test(KK)&&new RegExp(`\\bthe\\s+${(0,mA.h)(KK)}\\b`,"i").test(DK)?"the ":""}${KK} after `, oK = uK
```

#### 2166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24225` → after: `L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24225) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24225)

```diff
-                             Ch = null === mh ? iz(fh, Kh, wh) : null !== (Zh = bh.find((hh => lh.some((bh => lz(bh, hh)))))) && void 0 !== Zh ? Zh : null;
+                             gK = null === uK ? PF(RK, PK, YK) : null !== (rK = wK.find((KK => qK.some((wK => RF(wK, KK)))))) && void 0 !== rK ? rK : null;
```

#### 2167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24228-L24230` → after: `L24228-L24230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24228-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24228-L24230) · [Before (L24228-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24228-L24230)

```diff
-                             Yh = /[_:]/.test(Ch.to.plain) ? `\`${Ch.step.to}\`` : Ch.to.plain,
-                             Qh = `${Nz(az(void 0,void 0,Th),xh)} ${null===ih?Yh:gz(Ch.to,ih)}`,
-                             Lh = Hh - (null !== (Rh = null === mh || void 0 === mh || null === (nh = mh[1]) || void 0 === nh ? void 0 : nh.length) && void 0 !== Rh ? Rh : 0);
+                             LK = /[_:]/.test(gK.to.plain) ? `\`${gK.step.to}\`` : gK.to.plain,
+                             HK = `${bF(NF(void 0,void 0,sK),pK)} ${null===IK?LK:CF(gK.to,IK)}`,
+                             hK = jK - (null !== (QK = null === uK || void 0 === uK || null === (WK = uK[1]) || void 0 === WK ? void 0 : WK.length) && void 0 !== QK ? QK : 0);
```

#### 2168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24242` → after: `L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24242) · [Before (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24242)

```diff
-                         const Bh = (0, ek.i)(hh, bh.from.anywhere, xz).at(-1);
+                         const iK = (0, TA.e)(KK, wK.from.anywhere, no).at(-1);
```

#### 2169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24267` → after: `L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24267) · [Before (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24267)

```diff
-                             oh = jz.test((0, ek.v)((0, ek.v)(Zh, Vh.to.anywhere, xz, Vz), Vh.from.anywhere, xz, Vz));
+                             UK = eF.test((0, TA.r)((0, TA.r)(rK, aK.to.anywhere, no, Bo), aK.from.anywhere, no, Bo));
```

#### 2170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24292` → after: `L24292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24292) · [Before (L24292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24292)

```diff
-                       const bh = (0, jk.k)(hh, Pz - 1),
+                       const wK = (0, mA.l)(KK, xF - 1),
```

#### 2171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24294` → after: `L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24294) · [Before (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24294)

```diff
-                       return `${(Bh>Pz/2?bh.slice(0,Bh):bh).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(iK>xF/2?wK.slice(0,iK):wK).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24318` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24318) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24318)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Az}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${SF}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24330` → after: `L24330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24330) · [Before (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24330)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Uz}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Az}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${zF}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${SF}(?!\w)\s*`, "i"),
```

#### 2174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24342` → after: `L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24342) · [Before (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24342)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Uz}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Uz}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zF}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${zF}dies?)(?!\w)\s*`, "i"),
```

#### 2175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24355` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24355) · [Before (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24355)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Uz}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${zF}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24367` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24367) · [Before (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24367)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Uz}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zF}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24379` → after: `L24379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24379) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24379)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Uz}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${zF}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24388-L24389` → after: `L24388-L24389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24388-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24388-L24389) · [Before (L24388-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24388-L24389)

```diff
-                       const bh = (0, qo.n)(hh);
-                       return /[|&?=<>!,]/.test(bh) ? `(${bh})` : bh
+                       const wK = (0, fU.m)(KK);
+                       return /[|&?=<>!,]/.test(wK) ? `(${wK})` : wK
```

#### 2179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24394-L24395` → after: `L24394-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24394-L24395) · [Before (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24394-L24395)

```diff
-                       const kh = (0, qo.n)(hh);
-                       return null !== (bh = null !== (Bh = null === (xh = /^(.+)\.toString\(\)$/.exec(kh)) || void 0 === xh ? void 0 : xh[1]) && void 0 !== Bh ? Bh : null === (Vh = /^String\((.+)\)$/.exec(kh)) || void 0 === Vh ? void 0 : Vh[1]) && void 0 !== bh ? bh : hh
+                       const AK = (0, fU.m)(KK);
+                       return null !== (wK = null !== (iK = null === (pK = /^(.+)\.toString\(\)$/.exec(AK)) || void 0 === pK ? void 0 : pK[1]) && void 0 !== iK ? iK : null === (aK = /^String\((.+)\)$/.exec(AK)) || void 0 === aK ? void 0 : aK[1]) && void 0 !== wK ? wK : KK
```

#### 2180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24399` → after: `L24399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24399) · [Before (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24399)

```diff
-                       return (0, qo.n)(hh).replace(/\s+/g, "")
+                       return (0, fU.m)(KK).replace(/\s+/g, "")
```

#### 2181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24405` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24405) · [Before (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24405)

```diff
-                         return "literal" in Bh && new RegExp(String.raw`\b${bh}\s*[:#]?\s*$`, "i").test(Bh.literal) && void 0 !== Vh && "code" in Vh
+                         return "literal" in iK && new RegExp(String.raw`\b${wK}\s*[:#]?\s*$`, "i").test(iK.literal) && void 0 !== aK && "code" in aK
```

#### 2182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24430` → after: `L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24430) · [Before (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24430)

```diff
-                       if (VF(Vh) && /\p{L}{2}/u.test(Vh)) return `"${Mz(Vh)}"`;
+                       if (nd(aK) && /\p{L}{2}/u.test(aK)) return `"${mF(aK)}"`;
```

#### 2183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24434` → after: `L24434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24434) · [Before (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24434)

```diff
-                       }(kh) ? `\`${kh}\`` : null
+                       }(AK) ? `\`${AK}\`` : null
```

#### 2184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24439` → after: `L24439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24439) · [Before (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24439)

```diff
-                       const Vh = (null !== (xh = hh.messages) && void 0 !== xh ? xh : []).filter((hh => bh.isMessage(hh) && (null === Bh || Ez(hh.where).includes(Bh)))),
+                       const aK = (null !== (pK = KK.messages) && void 0 !== pK ? pK : []).filter((KK => wK.isMessage(KK) && (null === iK || TF(KK.where).includes(iK)))),
```

#### 2185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24444` → after: `L24444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24444) · [Before (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24444)

```diff
-                             kh = null === Vh ? null : (0, ll.x)(xh, Vh[0].length);
+                             AK = null === aK ? null : (0, Pq.t)(pK, aK[0].length);
```

#### 2186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24461` → after: `L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24461) · [Before (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24461)

```diff
-                                       '"' === Oh || "'" === Oh ? xh = Oh : "([{".includes(Oh) ? Bh++ : ")]}".includes(Oh) ? Bh-- : "+" === Oh && 0 === Bh && (bh.push(hh.slice(Vh, kh).trim()), Vh = kh + 1)
+                                       '"' === XK || "'" === XK ? pK = XK : "([{".includes(XK) ? iK++ : ")]}".includes(XK) ? iK-- : "+" === XK && 0 === iK && (wK.push(KK.slice(aK, AK).trim()), aK = AK + 1)
```

#### 2187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24464` → after: `L24464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24464) · [Before (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24464)

```diff
-                                   return bh.push(hh.slice(Vh).trim()), bh.every((hh => "" !== hh)) ? bh : null
+                                   return wK.push(KK.slice(aK).trim()), wK.every((KK => "" !== KK)) ? wK : null
```

#### 2188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24472-L24473` → after: `L24472-L24473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24472-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24472-L24473) · [Before (L24472-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24472-L24473)

```diff
-                                 }))) && void 0 !== bh ? bh : null
-                               }(null !== (Bh = null === xh || void 0 === xh ? void 0 : xh[1]) && void 0 !== Bh ? Bh : bh);
+                                 }))) && void 0 !== wK ? wK : null
+                               }(null !== (iK = null === pK || void 0 === pK ? void 0 : pK[1]) && void 0 !== iK ? iK : wK);
```

#### 2189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24485` → after: `L24485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24485) · [Before (L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24485)

```diff
-                           } = Oh[0], nh = xh.indexOf(vh, Vh[0].length), oh = null !== (bh = null === (Bh = /["']/.exec(vh)) || void 0 === Bh ? void 0 : Bh[0]) && void 0 !== bh ? bh : '"';
+                           } = XK[0], WK = pK.indexOf(VK, aK[0].length), UK = null !== (wK = null === (iK = /["']/.exec(VK)) || void 0 === iK ? void 0 : iK[0]) && void 0 !== wK ? wK : '"';
```

#### 2190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24504)

```diff
-                       return new Set([...hh.callbacks, ...null !== (bh = hh.functions) && void 0 !== bh ? bh : []].map((hh => {
+                       return new Set([...KK.callbacks, ...null !== (wK = KK.functions) && void 0 !== wK ? wK : []].map((KK => {
```

#### 2191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24519` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24519) · [Before (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24519)

```diff
-                       if (null === xh || null === Vh || rF.test(null !== (Bh = Vh[1]) && void 0 !== Bh ? Bh : "") || oc.test(xh.text)) return null;
+                       if (null === pK || null === aK || zf.test(null !== (iK = aK[1]) && void 0 !== iK ? iK : "") || XZ.test(pK.text)) return null;
```

#### 2192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24534` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24534) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24534)

```diff
-                           const Vh = null !== (bh = null === (Bh = hh.ideaPlace) || void 0 === Bh ? void 0 : Bh.exec(Oh)) && void 0 !== bh ? bh : null;
+                           const aK = null !== (wK = null === (iK = KK.ideaPlace) || void 0 === iK ? void 0 : iK.exec(XK)) && void 0 !== wK ? wK : null;
```

#### 2193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24537` → after: `L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24537) · [Before (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24537)

```diff
-                             number: null !== (xh = Vh[1]) && void 0 !== xh ? xh : null,
+                             number: null !== (pK = aK[1]) && void 0 !== pK ? pK : null,
```

#### 2194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24555-L24557` → after: `L24555-L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24555-L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24555-L24557) · [Before (L24555-L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24555-L24557)

```diff
-                       const th = null === Wh ? "" : `at ${oh.numberWord} ${Wh} `,
-                         fh = `hange your ${oh.noun} message (${Hh}) so ${th}it also ${Rh.verb} ${Rh.after}`;
-                       return `${xh.head}${/^[A-Z]/.test(xh.text)?"C":"c"}${fh}`
+                       const tK = null === vK ? "" : `at ${UK.numberWord} ${vK} `,
+                         RK = `hange your ${UK.noun} message (${jK}) so ${tK}it also ${QK.verb} ${QK.after}`;
+                       return `${pK.head}${/^[A-Z]/.test(pK.text)?"C":"c"}${RK}`
```

#### 2195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24592` → after: `L24592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24592) · [Before (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24592)

```diff
-                             Oh = null === kh ? null : (0, ll.x)(Vh, kh[0].length),
+                             XK = null === AK ? null : (0, Pq.t)(aK, AK[0].length),
```

#### 2196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24610` → after: `L24610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24610) · [Before (L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24610)

```diff
-                             Rh = (0, ll.h)(Oh[Tc[kh[3]]], new Map),
+                             QK = (0, Pq.f)(XK[rZ[AK[3]]], new Map),
```

#### 2197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24617` → after: `L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24617) · [Before (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24617)

```diff
-                             player: "broadcastMessage" === kh[3] ? null : null !== (bh = Oh[0]) && void 0 !== bh ? bh : null,
+                             player: "broadcastMessage" === AK[3] ? null : null !== (wK = XK[0]) && void 0 !== wK ? wK : null,
```

#### 2198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24619` → after: `L24619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24619) · [Before (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24619)

```diff
-                             condition: null !== (Bh = kh[2]) && void 0 !== Bh ? Bh : null,
+                             condition: null !== (iK = AK[2]) && void 0 !== iK ? iK : null,
```

#### 2199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24628-L24629` → after: `L24628-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24628-L24629) · [Before (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24628-L24629)

```diff
-                           const xh = null === hh.mention ? "join" === hh.kind && "onPlayerJoin" === th : hh.mention.test(fh),
-                             Vh = (null !== (Bh = bh.messages) && void 0 !== Bh ? Bh : []).filter((bh => hh.isMessage(bh) && Ez(bh.where).includes(th)));
+                           const pK = null === KK.mention ? "join" === KK.kind && "onPlayerJoin" === tK : KK.mention.test(RK),
+                             aK = (null !== (iK = wK.messages) && void 0 !== iK ? iK : []).filter((wK => KK.isMessage(wK) && TF(wK.where).includes(tK)));
```

#### 2200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24647-L24648` → after: `L24647-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24647-L24648) · [Before (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24647-L24648)

```diff
-                           return void 0 === kh || "broadcastMessage" === kh === (null === hh.player) && (null === hh.player || (0, ll.u)(hh.player, bh.line, Bh, xh))
-                         }(Hh, wh.read, Ez(wh.message.where)[0], bh) || (0, ll.e)(Hh.words, wh.message.text)) return null;
+                           return void 0 === AK || "broadcastMessage" === AK === (null === KK.player) && (null === KK.player || (0, Pq.r)(KK.player, wK.line, iK, pK))
+                         }(jK, YK.read, TF(YK.message.where)[0], wK) || (0, Pq.d)(jK.words, YK.message.text)) return null;
```

#### 2201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24653-L24654` → after: `L24653-L24654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24653-L24654) · [Before (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24653-L24654)

```diff
-                         Qh = null !== mh.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${mh.numberWord}s?\b`, "i").test(fh),
-                         Lh = null === mh.numberWord || Qh ? new Set : new Set((0, jk.m)(fh).filter((hh => !/\d\s*%/.test(hh))).flatMap((hh => [...hh.matchAll(new RegExp(String.raw`\b${mh.numberWord}\s*:?\s*(\d{1,3})\b${Az}`, "gi"))].map((hh => hh[1])))));
+                         HK = null !== uK.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${uK.numberWord}s?\b`, "i").test(RK),
+                         hK = null === uK.numberWord || HK ? new Set : new Set((0, mA.o)(RK).filter((KK => !/\d\s*%/.test(KK))).flatMap((KK => [...KK.matchAll(new RegExp(String.raw`\b${uK.numberWord}\s*:?\s*(\d{1,3})\b${SF}`, "gi"))].map((KK => KK[1])))));
```

#### 2202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24656` → after: `L24656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24656) · [Before (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24656)

```diff
-                       const ph = null !== (Bh = null === Yh || void 0 === Yh ? void 0 : Yh[2]) && void 0 !== Bh ? Bh : 1 === Lh.size ? [...Lh][0] : null;
+                       const NK = null !== (iK = null === LK || void 0 === LK ? void 0 : LK[2]) && void 0 !== iK ? iK : 1 === hK.size ? [...hK][0] : null;
```

#### 2203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24665` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24665) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24665)

```diff
-                       })) && fc.test(hh), ah = null !== (xh = mh.mention) && void 0 !== xh ? xh : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && UZ.test(KK), MK = null !== (pK = uK.mention) && void 0 !== pK ? pK : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24669-L24671` → after: `L24669-L24671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24669-L24671) · [Before (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24669-L24671)

```diff
-                             Bh = null === bh ? hh : hh.slice(bh[0].length),
-                             xh = (null === bh ? (0, ek.z)(Bh, /\s+(?=[A-Z`"])/g, (0, ek.s)(".!?")) : [Bh]).some((hh => {
-                               const bh = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(hh) ? `${Nh} ${hh}` : hh;
+                             iK = null === wK ? KK : KK.slice(wK[0].length),
+                             pK = (null === wK ? (0, TA.s)(iK, /\s+(?=[A-Z`"])/g, (0, TA.p)(".!?")) : [iK]).some((KK => {
+                               const wK = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(KK) ? `${OK} ${KK}` : KK;
```

#### 2205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24685` → after: `L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24685) · [Before (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24685)

```diff
-                               literal: `${xh}${/[.!?]$/.test(xh)||""===xh?" ":". "}${bh}`
+                               literal: `${pK}${/[.!?]$/.test(pK)||""===pK?" ":". "}${wK}`
```

#### 2206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24689` → after: `L24689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24689) · [Before (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24689)

```diff
-                             literal: `. ${bh}`
+                             literal: `. ${wK}`
```

#### 2207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24700` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24700) · [Before (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24700)

```diff
-                           return Bh.map((hh => "literal" in hh ? (0, jk.Q)(hh.literal, bh) : hh.code)).join(" + ")
+                           return iK.map((KK => "literal" in KK ? (0, mA.P)(KK.literal, wK) : KK.code)).join(" + ")
```

#### 2208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24702-L24703` → after: `L24702-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24702-L24703) · [Before (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24702-L24703)

```diff
-                         zh = `${Ih.line.slice(0,Ih.start)}${Ih.isList?`[${qh}]`:qh}${Ih.line.slice(Ih.end)}`,
-                         ch = null === ph ? Th.map((hh => hh === Hh.line ? `${Hh.indent}${zh}` : hh)) : [`${Hh.indent}if (${null!==(Vh=null===(kh=Hh.condition)||void 0===kh?void 0:kh.trim())&&void 0!==Vh?Vh:`${bc(Bc(ih))} === ${ph}`}) ${zh}`, `${Hh.indent}else ${Ih.line}`],
+                         FK = `${CK.line.slice(0,CK.start)}${CK.isList?`[${oK}]`:oK}${CK.line.slice(CK.end)}`,
+                         ZK = null === NK ? sK.map((KK => KK === jK.line ? `${jK.indent}${FK}` : KK)) : [`${jK.indent}if (${null!==(aK=null===(AK=jK.condition)||void 0===AK?void 0:AK.trim())&&void 0!==aK?aK:`${kF(lF(IK))} === ${NK}`}) ${FK}`, `${jK.indent}else ${CK.line}`],
```

#### 2209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24705` → after: `L24705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24705) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24705)

```diff
-                         jh = gh ? `Change your ${mh.noun} message (${dh}) to "${Hh.words}"${Dh}` : `Change your ${mh.noun} message (${dh}) so ${null===ph?"":`at ${mh.numberWord} ${ph} `}it also says "${Hh.words}"${Dh}`,
+                         yK = dK ? `Change your ${uK.noun} message (${bK}) to "${jK.words}"${xK}` : `Change your ${uK.noun} message (${bK}) so ${null===NK?"":`at ${uK.numberWord} ${NK} `}it also says "${jK.words}"${xK}`,
```

#### 2210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24724` → after: `L24724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24724) · [Before (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24724)

```diff
-                       const xh = null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.messages) && void 0 !== Bh ? Bh : [];
+                       const pK = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.messages) && void 0 !== iK ? iK : [];
```

#### 2211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24749)

```diff
-                         return Cc(null !== Vh && void 0 !== Vh ? Vh : kh, void 0 === Oh ? Zh ? "players coming back" : "keeping players" : Zh ? "how many players come back" : "how many players stay")
+                         return cZ(null !== aK && void 0 !== aK ? aK : AK, void 0 === XK ? rK ? "players coming back" : "keeping players" : rK ? "how many players come back" : "how many players stay")
```

#### 2212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24763-L24764` → after: `L24763-L24764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24763-L24764) · [Before (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24763-L24764)

```diff
-                           const Vh = null !== (Bh = hh.match(Lc)) && void 0 !== Bh ? Bh : [],
-                             kh = null !== (xh = bh.match(Lc)) && void 0 !== xh ? xh : [],
+                           const aK = null !== (iK = KK.match(qZ)) && void 0 !== iK ? iK : [],
+                             AK = null !== (pK = wK.match(qZ)) && void 0 !== pK ? pK : [],
```

#### 2213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24777` → after: `L24777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24777) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24777)

```diff
-                           return "" === Zh ? vh : [...vh, Zh]
+                           return "" === rK ? VK : [...VK, rK]
```

#### 2214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24798` → after: `L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24798) · [Before (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24798)

```diff
-                           xh = (0, CR.b)(hh.constants),
+                           pK = (0, HQ.d)(KK.constants),
```

#### 2215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24802` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24802) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24802)

```diff
-                           Vh.set(nh.name, (null !== (kh = Vh.get(nh.name)) && void 0 !== kh ? kh : 0) + 1)
+                           aK.set(WK.name, (null !== (AK = aK.get(WK.name)) && void 0 !== AK ? AK : 0) + 1)
```

#### 2216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24807` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24807) · [Before (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24807)

```diff
-                           const hh = (0, CR.t)(nh.value),
+                           const KK = (0, HQ.u)(WK.value),
```

#### 2217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24809-L24811` → after: `L24809-L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24809-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24809-L24811) · [Before (L24809-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24809-L24811)

```diff
-                             oh = (0, jk.t)(nh.name),
-                             Wh = null !== (Oh = nh.usedIn) && void 0 !== Oh ? Oh : "",
-                             Th = void 0 === kh ? null : null !== (vh = uR(kh)) && void 0 !== vh ? vh : null;
+                             UK = (0, mA.u)(WK.name),
+                             vK = null !== (XK = WK.usedIn) && void 0 !== XK ? XK : "",
+                             sK = void 0 === AK ? null : null !== (VK = iW(AK)) && void 0 !== VK ? VK : null;
```

#### 2218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24818)

```diff
-                             value: null !== (Zh = null === kh || void 0 === kh ? void 0 : kh.value) && void 0 !== Zh ? Zh : hh,
+                             value: null !== (rK = null === AK || void 0 === AK ? void 0 : AK.value) && void 0 !== rK ? rK : KK,
```

#### 2219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24820` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24820) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24820)

```diff
-                             codeKind: null === th ? Th : null,
+                             codeKind: null === tK ? sK : null,
```

#### 2220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24822` → after: `L24822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24822) · [Before (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24822)

```diff
-                             hazard: null !== (Rh = null === th || void 0 === th ? void 0 : th.hazard) && void 0 !== Rh ? Rh : null,
+                             hazard: null !== (QK = null === tK || void 0 === tK ? void 0 : tK.hazard) && void 0 !== QK ? QK : null,
```

#### 2221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24830` → after: `L24830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24830) · [Before (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24830)

```diff
-                       }(kh), th), Kh = an(QQ(kh), th), mh = null !== (Bh = null === Oh || void 0 === Oh ? void 0 : Oh.places) && void 0 !== Bh ? Bh : Qc, wh = null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.grounds) && void 0 !== xh ? xh : null, lh = (() => {
+                       }(AK), tK), PK = MW(YH(AK), tK), uK = null !== (iK = null === XK || void 0 === XK ? void 0 : XK.places) && void 0 !== iK ? iK : YZ, YK = null !== (pK = null === rK || void 0 === rK ? void 0 : rK.grounds) && void 0 !== pK ? pK : null, qK = (() => {
```

#### 2222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24851` → after: `L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24851) · [Before (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24851)

```diff
-                                 const bh = (null !== (Vh = xh.get(hh.name)) && void 0 !== Vh ? Vh : []).filter((hh => JSON.stringify(hh.selection) !== JSON.stringify(fh.selection)));
+                                 const wK = (null !== (aK = pK.get(KK.name)) && void 0 !== aK ? aK : []).filter((KK => JSON.stringify(KK.selection) !== JSON.stringify(RK.selection)));
```

#### 2223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24863` → after: `L24863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24863) · [Before (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24863)

```diff
-                             const [Oh, [vh]] = kh[0], Zh = new RegExp(`${(0,jk.h)(Oh)}(?![\\w$])`);
+                             const [XK, [VK]] = AK[0], rK = new RegExp(`${(0,mA.h)(XK)}(?![\\w$])`);
```

#### 2224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24877` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24877) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24877)

```diff
-                               if (Rh || !nh || /^\s*[#|]/.test(Xh) || kf.test(Xh) || 0 === (0, ek.i)(Xh.replace(/\[\[[^\]\n]+\]\]/g, " "), Zh, ek.o).length) continue;
+                               if (QK || !WK || /^\s*[#|]/.test(cK) || XR.test(cK) || 0 === (0, TA.e)(cK.replace(/\[\[[^\]\n]+\]\]/g, " "), rK, TA.m).length) continue;
```

#### 2225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24882` → after: `L24882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24882) · [Before (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24882)

```diff
-                               const bh = null !== (Wh = null === (Th = Vf.exec(Xh)) || void 0 === Th ? void 0 : Th[0].length) && void 0 !== Wh ? Wh : 0,
+                               const wK = null !== (vK = null === (sK = AR.exec(cK)) || void 0 === sK ? void 0 : sK[0].length) && void 0 !== vK ? vK : 0,
```

#### 2226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24890` → after: `L24890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24890) · [Before (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24890)

```diff
-                                 kh = Vh + (null !== (Hh = null === (th = jY.exec(Xh.slice(Vh))) || void 0 === th ? void 0 : th[0].length) && void 0 !== Hh ? Hh : 0),
+                                 AK = aK + (null !== (jK = null === (tK = eL.exec(cK.slice(aK))) || void 0 === tK ? void 0 : tK[0].length) && void 0 !== jK ? jK : 0),
```

#### 2227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24892-L24893` → after: `L24892-L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24892-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24892-L24893) · [Before (L24892-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24892-L24893)

```diff
-                                 Kh = `${eY(vh)} [[Heatmap]].`;
-                               return oh[fh] = `${Xh.slice(0,kh)}${Oh} ${Kh}${Xh.slice(kh)}`, {
+                                 PK = `${oL(VK)} [[Heatmap]].`;
+                               return UK[RK] = `${cK.slice(0,AK)}${XK} ${PK}${cK.slice(AK)}`, {
```

#### 2228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24909` → after: `L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24909) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24909)

```diff
-                           }(Zh.markdown, [...null !== Wh && void 0 !== Wh ? Wh : [], ...null !== Th && void 0 !== Th ? Th : []], kh);
+                           }(rK.markdown, [...null !== vK && void 0 !== vK ? vK : [], ...null !== sK && void 0 !== sK ? sK : []], AK);
```

#### 2229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24917-L24919` → after: `L24917-L24919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24917-L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24917-L24919) · [Before (L24917-L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24917-L24919)

```diff
-                         const hh = [...(null !== oh && void 0 !== oh ? oh : []).flatMap((hh => [hh.reason, hh.typical])), ...lh.repairs.map((hh => hh.to))];
-                         return Ct(Rh, null === nh ? hh : [nh.change, ...hh])
-                       })(), ih = new Set((null !== oh && void 0 !== oh ? oh : []).flatMap((hh => "good" === hh.verdict ? [hh.key] : []))), Yh = BH(vh), Qh = function(hh, bh) {
+                         const KK = [...(null !== UK && void 0 !== UK ? UK : []).flatMap((KK => [KK.reason, KK.typical])), ...qK.repairs.map((KK => KK.to))];
+                         return Lt(QK, null === WK ? KK : [WK.change, ...KK])
+                       })(), IK = new Set((null !== UK && void 0 !== UK ? UK : []).flatMap((KK => "good" === KK.verdict ? [KK.key] : []))), LK = pj(VK), HK = function(KK, wK) {
```

#### 2230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24927-L24928` → after: `L24927-L24928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24927-L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24927-L24928) · [Before (L24927-L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24927-L24928)

```diff
-                             return `${bh} ${Bh}`
-                           })), ...(null !== (Bh = bh.calls) && void 0 !== Bh ? Bh : []).flatMap((hh => {
+                             return `${wK} ${iK}`
+                           })), ...(null !== (iK = wK.calls) && void 0 !== iK ? iK : []).flatMap((KK => {
```

#### 2231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24933` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24933) · [Before (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24933)

```diff
-                           })), ...(null !== (xh = bh.messages) && void 0 !== xh ? xh : []).map((hh => {
+                           })), ...(null !== (pK = wK.messages) && void 0 !== pK ? pK : []).map((KK => {
```

#### 2232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24944-L24945` → after: `L24944-L24945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24944-L24945) · [Before (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24944-L24945)

```diff
-                             return [bh, ...Bh, null !== xh && void 0 !== xh ? xh : ""]
-                           })), ...(null !== (Vh = bh.functions) && void 0 !== Vh ? Vh : []).map((hh => {
+                             return [wK, ...iK, null !== pK && void 0 !== pK ? pK : ""]
+                           })), ...(null !== (aK = wK.functions) && void 0 !== aK ? aK : []).map((KK => {
```

#### 2233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24953` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24953) · [Before (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24953)

```diff
-                           text: `${hh.gameText}\n${kh.toLowerCase()}${Oh===kh?"":`\n${Oh.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${KK.gameText}\n${AK.toLowerCase()}${XK===AK?"":`\n${XK.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24956` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24956) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24956)

```diff
-                       }(wh, kh), Lh = lh.markdown, ph = null === Zh ? Lh : Ma(Lh, Zh, ih, "young" === vh, Ch).markdown, dh = Yh ? TY(ph, (Ih = Oh, null === Ih ? [] : [...Ih.flowSteps, ...Ih.progressSteps].flatMap((hh => {
+                       }(YK, AK), hK = qK.markdown, NK = null === rK ? hK : yM(hK, rK, IK, "young" === VK, gK).markdown, bK = LK ? rL(NK, (CK = XK, null === CK ? [] : [...CK.flowSteps, ...CK.progressSteps].flatMap((KK => {
```

#### 2235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24973` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24973) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24973)

```diff
-                             kh = of(hh, (hh => zz(hh, xh, bh, Bh, Vh)));
+                             AK = vR(KK, (KK => OF(KK, pK, wK, iK, aK)));
```

#### 2236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24975` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L24975) · [Before (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L24975)

```diff
-                             markdown: 0 === Vh.length ? hh : kh,
+                             markdown: 0 === aK.length ? KK : AK,
```

#### 2237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25004` → after: `L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25004) · [Before (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25004)

```diff
-                             return `${hh.slice(0,Vh.end)}${Oh}${hh.slice(kh)}`
+                             return `${KK.slice(0,aK.end)}${XK}${KK.slice(AK)}`
```

#### 2238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25026` → after: `L25026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25026) · [Before (L25026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25026)

```diff
-                             Bh = of(hh, (hh => {
+                             iK = vR(KK, (KK => {
```

#### 2239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25042` → after: `L25042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25042) · [Before (L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25042)

```diff
-                             markdown: 0 === bh.length ? hh : Bh,
+                             markdown: 0 === wK.length ? KK : iK,
```

#### 2240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25059)

```diff
-                               const bh = `the ${hh}`;
+                               const wK = `the ${KK}`;
```

#### 2241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25070` → after: `L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25070) · [Before (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25070)

```diff
-                             of Bh) Vh = (0, ek.v)(Vh, new RegExp(`(${(0,jk.h)(kh)})(?![\\w-])`, "gi"), (0, ek.n)("\\w-"), (hh => {
+                             of iK) aK = (0, TA.r)(aK, new RegExp(`(${(0,mA.h)(AK)})(?![\\w-])`, "gi"), (0, TA.l)("\\w-"), (KK => {
```

#### 2242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25072` → after: `L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25072) · [Before (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25072)

```diff
-                             return /^T/.test(bh) ? `T${Oh.slice(1)}` : Oh
+                             return /^T/.test(wK) ? `T${XK.slice(1)}` : XK
```

#### 2243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25079` → after: `L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25079) · [Before (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25079)

```diff
-                         Fh = [...null !== Wh && void 0 !== Wh ? Wh : [], ...null !== Th && void 0 !== Th ? Th : []].flatMap((hh => "deaths" === hh.kind ? [hh.square] : [])),
+                         fK = [...null !== vK && void 0 !== vK ? vK : [], ...null !== sK && void 0 !== sK ? sK : []].flatMap((KK => "deaths" === KK.kind ? [KK.square] : [])),
```

#### 2244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25082` → after: `L25082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25082) · [Before (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25082)

```diff
-                           if (null === bh || void 0 === bh || hh.length > jk.q) return {
+                           if (null === wK || void 0 === wK || KK.length > mA.r) return {
```

#### 2245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25084` → after: `L25084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25084) · [Before (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25084)

```diff
-                             ZW: []
+                             fU: []
```

#### 2246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25110` → after: `L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25110) · [Before (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25110)

```diff
-                             ZW: []
+                             fU: []
```

#### 2247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25113` → after: `L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25113) · [Before (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25113)

```diff
-                             ZW: xh
+                             fU: pK
```

#### 2248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25126` → after: `L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25126) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25126)

```diff
-                           if (null === bh || void 0 === bh || hh.length > jk.q) return {
+                           if (null === wK || void 0 === wK || KK.length > mA.r) return {
```

#### 2249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25137` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25137) · [Before (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25137)

```diff
-                             vh = `${null!==Bh&&void 0!==Bh?Bh:""}\n${Oh}\n${Oh.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                             VK = `${null!==iK&&void 0!==iK?iK:""}\n${XK}\n${XK.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25146` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25146) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25146)

```diff
-                         }(qh, kh, null !== (Vh = null === Qh || void 0 === Qh ? void 0 : Qh.text) && void 0 !== Vh ? Vh : null, zh).markdown,
+                         }(oK, AK, null !== (aK = null === HK || void 0 === HK ? void 0 : HK.text) && void 0 !== aK ? aK : null, FK).markdown,
```

#### 2251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25150` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25150) · [Before (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25150)

```diff
-                               if (null === bh || void 0 === bh || hh.length > jk.q || 0 === (null !== (Bh = bh.messages) && void 0 !== Bh ? Bh : []).length) return {
+                               if (null === wK || void 0 === wK || KK.length > mA.r || 0 === (null !== (iK = wK.messages) && void 0 !== iK ? iK : []).length) return {
```

#### 2252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25200` → after: `L25200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25200) · [Before (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25200)

```diff
-                                 if (null !== hh && VZ(hh.text)) Vh = null !== (Zh = Bh.get("fixFirst")) && void 0 !== Zh ? Zh : [], Bh.set("fixFirst", Vh), Vh.push(oh);
+                                 if (null !== KK && Vr(KK.text)) aK = null !== (rK = iK.get("fixFirst")) && void 0 !== rK ? rK : [], iK.set("fixFirst", aK), aK.push(UK);
```

#### 2253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25203` → after: `L25203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25203) · [Before (L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25203)

```diff
-                                   kh ??= hh.style, WZ(hh.text) === kZ(Th, !0).toLowerCase() && xh.add(Th), Vh = null !== (Rh = Bh.get(Th)) && void 0 !== Rh ? Rh : [], Bh.set(Th, Vh), Vh.length > 0 && Vh.push(tZ)
+                                   AK ??= KK.style, tr(KK.text) === rr(sK, !0).toLowerCase() && pK.add(sK), aK = null !== (QK = iK.get(sK)) && void 0 !== QK ? QK : [], iK.set(sK, aK), aK.length > 0 && aK.push(Pr)
```

#### 2254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25222` → after: `L25222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25222) · [Before (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25222)

```diff
-                             Vh = null === xh || null === kh ? xh : {
+                             aK = null === pK || null === AK ? pK : {
```

#### 2255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25285` → after: `L25285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25285) · [Before (L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25285)

```diff
-                               return null === hh || 0 === Bh.length ? hh : {
+                               return null === KK || 0 === iK.length ? KK : {
```

#### 2256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25289` → after: `L25289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25289) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25289)

```diff
-                             }(null !== (hh = null === Zh || void 0 === Zh ? void 0 : Zh.grounds) && void 0 !== hh ? hh : null, lh.repairs),
+                             }(null !== (KK = null === rK || void 0 === rK ? void 0 : rK.grounds) && void 0 !== KK ? KK : null, qK.repairs),
```

#### 2257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25323` → after: `L25323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25323) · [Before (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25323)

```diff
-                                 Bh = null === Oh ? bh : Gf(bh, Oh, Ch).markdown;
+                                 iK = null === XK ? wK : zR(wK, XK, gK).markdown;
```

#### 2258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25380` → after: `L25380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25380) · [Before (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25380)

```diff
-                                 markdown: 0 === xh.length ? hh : Vh.join("\n"),
+                                 markdown: 0 === pK.length ? KK : aK.join("\n"),
```

#### 2259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25390` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25390) · [Before (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25390)

```diff
-                             layout: 0 === bh ? Dh : {
+                             layout: 0 === wK ? xK : {
```

#### 2260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25425` → after: `L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25425) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25425)

```diff
-                         Eh = null === Ch || null === yh || null === Ah || Ah === yh ? Ch : Ct(Ch, pc(yh, Ah));
+                         nK = null === gK || null === mK || null === kK || kK === mK ? gK : Lt(gK, gZ(mK, kK));
```

#### 2261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25469` → after: `L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25469) · [Before (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25469)

```diff
-                       return new RegExp(`(?:^|[^\\w$])${(0,jk.h)(bh)}(?![\\w$])`, "i").test(hh)
+                       return new RegExp(`(?:^|[^\\w$])${(0,mA.h)(wK)}(?![\\w$])`, "i").test(KK)
```

#### 2262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25477` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25477) · [Before (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25477)

```diff
-                       return (0, ek.i)(hh, /[A-Za-z_$][\w$]*(?![\w$])/g, ek.o).map((hh => {
+                       return (0, TA.e)(KK, /[A-Za-z_$][\w$]*(?![\w$])/g, TA.m).map((KK => {
```

#### 2263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25486` → after: `L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25486) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25486)

```diff
-                         xh = null !== (bh = new RegExp(String.raw`^\s*${Bh}\s*===?\s*(-?\d+)\s*$`).exec(hh)) && void 0 !== bh ? bh : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Bh}\s*$`).exec(hh);
+                         pK = null !== (wK = new RegExp(String.raw`^\s*${iK}\s*===?\s*(-?\d+)\s*$`).exec(KK)) && void 0 !== wK ? wK : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${iK}\s*$`).exec(KK);
```

#### 2264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25497` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25497) · [Before (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25497)

```diff
-                       const xh = new Set([...bh.callbacks, ...null !== (Bh = bh.functions) && void 0 !== Bh ? Bh : []].map((hh => {
+                       const pK = new Set([...wK.callbacks, ...null !== (iK = wK.functions) && void 0 !== iK ? iK : []].map((KK => {
```

#### 2265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25515` → after: `L25515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25515) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25515)

```diff
-                             const kh = new RegExp(`^${(0,jk.h)(bh)} (\\d{1,4})$`).exec(hh);
+                             const AK = new RegExp(`^${(0,mA.h)(wK)} (\\d{1,4})$`).exec(KK);
```

#### 2266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25522` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf...build/bloxd.io/49qi7v.a32b8f7a#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/49qi7v.a32b8f7a/bundles/bloxd.io/chunks/js/119.js#L25522) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/d2d3a0c9681944bb80d614f4a5b955e93ef02ebf/bundles/bloxd.io/chunks/js/119.js#L25522)

```diff
-                             else if (hh.startsWith(`${bh}: `) && hh.length > bh.length + 2) {
+                             else if (KK.startsWith(`${wK}: `) && KK.length > wK.length + 2) {
```
