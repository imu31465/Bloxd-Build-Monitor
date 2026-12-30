# Changed — Bundle Modifications Report (Part 016 / 135)

- **Updated at**: `2026-12-30T20:51 JST`
- **Part**: `16 / 135` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2850 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1925. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20824-L20832` → after: `L20824-L20832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20824-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20824-L20832) · [Before (L20824-L20832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20824-L20832)

```diff
-                         const Ow = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(ow);
-                         if (null === Ow) return [];
-                         const Ww = Ow[2],
-                           Sw = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(ww.slice(Kw));
-                         if (null !== Sw && "sessions" === Ea(ya(dw.facts, Sw[1])) && function(ww, dw, xw, sw, Kw) {
-                             const ow = ww.slice(xw),
-                               vw = ma.find((ww => {
-                                 let [dw] = ww;
-                                 return dw.test(ow)
+                         const Bm = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(Am);
+                         if (null === Bm) return [];
+                         const Pm = Bm[2],
+                           Lm = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(mm.slice(xm));
+                         if (null !== Lm && "sessions" === In(Rn(Hm.facts, Lm[1])) && function(mm, Hm, Um, dm, xm) {
+                             const Am = mm.slice(Um),
+                               Dm = xn.find((mm => {
+                                 let [Hm] = mm;
+                                 return Hm.test(Am)
```

#### 1926. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20834-L20845` → after: `L20834-L20845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20834-L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20834-L20845) · [Before (L20834-L20845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20834-L20845)

```diff
-                               Ow = /[,;:](?=\s)|[.!?](?!\d)/.exec(ow),
-                               Ww = ow.slice(0, null === Ow ? ow.length : Ow.index),
-                               Sw = na.test(Ww) || Kw.facts.stepNames.some((ww => Na(Ww, ww))),
-                               Cw = ya(Kw.facts, sw).map((ww => "sessions" === ww.noun ? ww.side : null));
-                             if (void 0 === vw || Sw || !Cw.every((ww => null === ww || ww === vw[2]))) return !1;
-                             const Hw = `${ww.slice(0,dw)}${sw}% of players${ww.slice(xw)}`,
-                               bw = aa(Hw, Kw).find((ww => ww.start === dw));
-                             return void 0 !== bw && Aa(Hw, bw, Kw, !1).length > 0
-                           }(ww, sw, Kw + Sw[0].length, Sw[1], dw)) return [{
-                           start: sw,
-                           end: Kw + Sw[0].length,
-                           text: `${Sw[1]}% of players`,
+                               Bm = /[,;:](?=\s)|[.!?](?!\d)/.exec(Am),
+                               Pm = Am.slice(0, null === Bm ? Am.length : Bm.index),
+                               Lm = Fn.test(Pm) || xm.facts.stepNames.some((mm => an(Pm, mm))),
+                               Fm = Rn(xm.facts, dm).map((mm => "sessions" === mm.noun ? mm.side : null));
+                             if (void 0 === Dm || Lm || !Fm.every((mm => null === mm || mm === Dm[2]))) return !1;
+                             const hm = `${mm.slice(0,Hm)}${dm}% of players${mm.slice(Um)}`,
+                               bm = qn(hm, xm).find((mm => mm.start === Hm));
+                             return void 0 !== bm && cn(hm, bm, xm, !1).length > 0
+                           }(mm, dm, xm + Lm[0].length, Lm[1], Hm)) return [{
+                           start: dm,
+                           end: xm + Lm[0].length,
+                           text: `${Lm[1]}% of players`,
```

#### 1927. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20848-L20852` → after: `L20848-L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20848-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20848-L20852) · [Before (L20848-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20848-L20852)

```diff
-                         const Cw = (0, Bo.h)(function(ww, dw) {
-                             return ww.slice(...(0, Xo.L)(ww, dw))
-                           }(ww, sw), va, Bo.v).map((ww => Number(ww[1]))),
-                           Hw = null === Sw ? Math.max(...Cw) : Number(Sw[1]),
-                           bw = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Ww);
+                         const Fm = (0, VA.g)(function(mm, Hm) {
+                             return mm.slice(...(0, EA.T)(mm, Hm))
+                           }(mm, dm), wC, VA.p).map((mm => Number(mm[1]))),
+                           hm = null === Lm ? Math.max(...Fm) : Number(Lm[1]),
+                           bm = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Pm);
```

#### 1928. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20854-L20856` → after: `L20854-L20856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20854-L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20854-L20856) · [Before (L20854-L20856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20854-L20856)

```diff
-                           start: sw,
-                           end: Kw,
-                           text: ia((Hw >= 45 ? "nearly half of" : Hw >= 30 ? bw ? "many of" : "many" : bw ? "some of" : "some") + Ww, ow),
+                           start: dm,
+                           end: xm,
+                           text: Qn((hm >= 45 ? "nearly half of" : hm >= 30 ? bm ? "many of" : "many" : bm ? "some of" : "some") + Pm, Am),
```

#### 1929. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20860-L20867` → after: `L20860-L20867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20860-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20860-L20867) · [Before (L20860-L20867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20860-L20867)

```diff
-                     }, function(ww, dw) {
-                       const xw = [...dw.facts.shares].flatMap((ww => {
-                         let [dw, xw] = ww;
-                         return xw.flatMap((ww => {
-                           if ("players" !== ww.noun || null === ww.step) return [];
-                           const xw = [ww.step.from, ww.step.to].flatMap((ww => {
-                             const dw = null === ww || void 0 === ww ? void 0 : ww.split(": ")[1];
-                             return null === ww ? [] : void 0 !== dw && /^[a-z_]{4,}$/i.test(dw) ? [ww, dw] : [ww]
+                     }, function(mm, Hm) {
+                       const Um = [...Hm.facts.shares].flatMap((mm => {
+                         let [Hm, Um] = mm;
+                         return Um.flatMap((mm => {
+                           if ("players" !== mm.noun || null === mm.step) return [];
+                           const Um = [mm.step.from, mm.step.to].flatMap((mm => {
+                             const Hm = null === mm || void 0 === mm ? void 0 : mm.split(": ")[1];
+                             return null === mm ? [] : void 0 !== Hm && /^[a-z_]{4,}$/i.test(Hm) ? [mm, Hm] : [mm]
```

#### 1930. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20870-L20871` → after: `L20870-L20871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20870-L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20870-L20871) · [Before (L20870-L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20870-L20871)

```diff
-                             value: dw,
-                             names: xw
+                             value: Hm,
+                             names: Um
```

#### 1931. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20873-L20874` → after: `L20873-L20874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20873-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20873-L20874) · [Before (L20873-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20873-L20874)

```diff
-                             value: 100 - dw,
-                             names: xw
+                             value: 100 - Hm,
+                             names: Um
```

#### 1932. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20878-L20879` → after: `L20878-L20879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20878-L20879) · [Before (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20878-L20879)

```diff
-                       return IU(ww, dw.facts.timeMarks, xw, Na).map((ww => ({
-                         ...ww,
+                       return kZ(mm, Hm.facts.timeMarks, Um, an).map((mm => ({
+                         ...mm,
```

#### 1933. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20882-L20886` → after: `L20882-L20886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20882-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20882-L20886) · [Before (L20882-L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20882-L20886)

```diff
-                     }, function(ww, dw) {
-                       return [...aa(ww, dw).flatMap((xw => Aa(ww, xw, dw, !1))), ...aa(ww, dw, !0).flatMap((xw => Aa(ww, xw, dw, !0)))]
-                     }, function(ww, dw) {
-                       return aa(ww, dw).flatMap((xw => {
-                         var sw;
+                     }, function(mm, Hm) {
+                       return [...qn(mm, Hm).flatMap((Um => cn(mm, Um, Hm, !1))), ...qn(mm, Hm, !0).flatMap((Um => cn(mm, Um, Hm, !0)))]
+                     }, function(mm, Hm) {
+                       return qn(mm, Hm).flatMap((Um => {
+                         var dm;
```

#### 1934. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20888-L20901` → after: `L20888-L20901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20888-L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20888-L20901) · [Before (L20888-L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20888-L20901)

```diff
-                           start: Kw,
-                           end: ow,
-                           facts: vw
-                         } = xw;
-                         const Ow = Ja(vw);
-                         if (null === Ow || !Ow.isLost || null === Ow.to) return [];
-                         const Ww = `\`?(?:${[Ow.from,Ow.to].flatMap((ww=>null===ww?[]:[Va(ww)])).join("|")})\`?`,
-                           Sw = null === (sw = /(\d+)$/.exec(Ow.to)) || void 0 === sw ? void 0 : sw[1],
-                           Cw = new RegExp(`^((?:\\s+of\\s+${Wa}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Ww})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
-                         if (null === Cw || !ca.test(ww.slice(ow + Cw[0].length))) return [];
-                         return "" === Cw[1] && /^\s+(?:drop|drops)\b/i.test(Cw[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(ww.slice(0, Kw)) ? [] : [{
-                           start: ow,
-                           end: ow + Cw[0].length,
-                           text: `${Cw[1]} didn't reach ${Pa(Ow.to,dw.markdown)}`,
+                           start: xm,
+                           end: Am,
+                           facts: Dm
+                         } = Um;
+                         const Bm = sn(Dm);
+                         if (null === Bm || !Bm.isLost || null === Bm.to) return [];
+                         const Pm = `\`?(?:${[Bm.from,Bm.to].flatMap((mm=>null===mm?[]:[hn(mm)])).join("|")})\`?`,
+                           Lm = null === (dm = /(\d+)$/.exec(Bm.to)) || void 0 === dm ? void 0 : dm[1],
+                           Fm = new RegExp(`^((?:\\s+of\\s+${iC}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Pm})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropp … [truncated]
+                         if (null === Fm || !Pn.test(mm.slice(Am + Fm[0].length))) return [];
+                         return "" === Fm[1] && /^\s+(?:drop|drops)\b/i.test(Fm[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(mm.slice(0, xm)) ? [] : [{
+                           start: Am,
+                           end: Am + Fm[0].length,
+                           text: `${Fm[1]} didn't reach ${kn(Bm.to,Hm.markdown)}`,
```

#### 1935. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20905-L20907` → after: `L20905-L20907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20905-L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20905-L20907) · [Before (L20905-L20907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20905-L20907)

```diff
-                     }, function(ww, dw) {
-                       return aa(ww, dw).flatMap((xw => {
-                         var sw, Kw;
+                     }, function(mm, Hm) {
+                       return qn(mm, Hm).flatMap((Um => {
+                         var dm, xm;
```

#### 1936. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20909-L20923` → after: `L20909-L20923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20909-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20909-L20923) · [Before (L20909-L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20909-L20923)

```diff
-                           end: ow,
-                           facts: vw,
-                           sentence: Ow
-                         } = xw;
-                         const Ww = Ja(vw),
-                           Sw = new RegExp(`^(\\s+of\\s+)${Wa}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(ww.slice(ow));
-                         if (null === Ww || null === Ww.from || null === Ww.to || null === Sw) return [];
-                         const Cw = fa(Ww.to),
-                           Hw = dw.facts.stepNames.some((ww => fa(ww) !== Cw && Na(Ow, ww))),
-                           bw = null === (sw = /(\d+)$/.exec(Ww.from)) || void 0 === sw ? void 0 : sw[1],
-                           mw = void 0 !== bw && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${bw}(?![\\d%])`, "i").test(Ow);
-                         if (!Na(Ow, Ww.to) || Hw || mw || Ma.test(Ow)) return [];
-                         const Dw = Ia(Ow, Ww.to, "i")[0][0],
-                           Yw = /^[^:`]*$/.test(Ww.from) ? Ww.from : null === (Kw = /^(.+?):\s*(\d+)$/.exec(Ww.from)) || void 0 === Kw ? void 0 : Kw.slice(1).join(" "),
-                           tw = void 0 === Yw || /[:`]/.test(Dw) ? Pa(Ww.from, dw.markdown) : Yw;
+                           end: Am,
+                           facts: Dm,
+                           sentence: Bm
+                         } = Um;
+                         const Pm = sn(Dm),
+                           Lm = new RegExp(`^(\\s+of\\s+)${iC}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(mm.slice(Am));
+                         if (null === Pm || null === Pm.from || null === Pm.to || null === Lm) return [];
+                         const Fm = Nn(Pm.to),
+                           hm = Hm.facts.stepNames.some((mm => Nn(mm) !== Fm && an(Bm, mm))),
+                           bm = null === (dm = /(\d+)$/.exec(Pm.from)) || void 0 === dm ? void 0 : dm[1],
+                           am = void 0 !== bm && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${bm}(?![\\d%])`, "i").test(Bm);
+                         if (!an(Bm, Pm.to) || hm || am || Ln.test(Bm)) return [];
+                         const km = bn(Bm, Pm.to, "i")[0][0],
+                           Rm = /^[^:`]*$/.test(Pm.from) ? Pm.from : null === (xm = /^(.+?):\s*(\d+)$/.exec(Pm.from)) || void 0 === xm ? void 0 : xm.slice(1).join(" "),
+                           lm = void 0 === Rm || /[:`]/.test(km) ? kn(Pm.from, Hm.markdown) : Rm;
```

#### 1937. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20925-L20927` → after: `L20925-L20927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20925-L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20925-L20927) · [Before (L20925-L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20925-L20927)

```diff
-                           start: ow,
-                           end: ow + Sw[0].length,
-                           text: `${Sw[1]}players who reached ${tw}`,
+                           start: Am,
+                           end: Am + Lm[0].length,
+                           text: `${Lm[1]}players who reached ${lm}`,
```

#### 1938. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20931` → after: `L20931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20931) · [Before (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20931)

```diff
-                     }, function(ww, dw) {
+                     }, function(mm, Hm) {
```

#### 1939. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20933-L20937` → after: `L20933-L20937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20933-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20933-L20937) · [Before (L20933-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20933-L20937)

```diff
-                         periods: xw,
-                         wholeCounts: sw
-                       } = dw.facts, Kw = Ta(ww);
-                       return [...lc(ww, xw.allTimeCounts, sw, Kw).map((ww => ({
-                         ...ww,
+                         periods: Um,
+                         wholeCounts: dm
+                       } = Hm.facts, xm = Mn(mm);
+                       return [...oI(mm, Um.allTimeCounts, dm, xm).map((mm => ({
+                         ...mm,
```

#### 1940. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20939-L20940` → after: `L20939-L20940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20939-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20939-L20940) · [Before (L20939-L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20939-L20940)

```diff
-                       }))), ...Rc(ww, sw, Kw).map((ww => ({
-                         ...ww,
+                       }))), ...uI(mm, dm, xm).map((mm => ({
+                         ...mm,
```

#### 1941. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20943-L20945` → after: `L20943-L20945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20943-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20943-L20945) · [Before (L20943-L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20943-L20945)

```diff
-                     }, function(ww, dw) {
-                       return ci(ww, dw.facts.eventTimes, Ta(ww)).map((ww => ({
-                         ...ww,
+                     }, function(mm, Hm) {
+                       return FC(mm, Hm.facts.eventTimes, Mn(mm)).map((mm => ({
+                         ...mm,
```

#### 1942. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20948` → after: `L20948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20948) · [Before (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20948)

```diff
-                     }, function(ww, dw) {
+                     }, function(mm, Hm) {
```

#### 1943. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20950-L20971` → after: `L20950-L20971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20950-L20971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20950-L20971) · [Before (L20950-L20971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20950-L20971)

```diff
-                         checked: xw,
-                         facts: sw
-                       } = dw;
-                       if (null === xw) return [];
-                       const Kw = Ta(ww);
-                       return iY(ww, xw).flatMap((dw => {
-                         var xw;
-                         const ow = dw.index + dw.raw.length;
-                         if (dw.isChecked || !Ua(dw.index, ow, Kw)) return [];
-                         if (Ra.test(ww.slice(Math.max(0, dw.index - 20), dw.index)) || za.test(ww.slice(ow)) || bU(ww, dw.index, ow)) return [];
-                         const vw = dw.raw.endsWith("%"),
-                           Ow = vw ? Number(dw.raw.slice(0, -1)) : ja(dw.raw);
-                         if (null === Ow || !vw && (Ow < 1e3 || /k$/i.test(dw.raw))) return [];
-                         const Ww = (vw ? [...sw.shares.keys()] : [...sw.periods.counts]).filter((ww => vw ? Math.abs(ww - Ow) <= 2 : Math.abs(ww - Ow) <= .03 * ww)),
-                           Sw = vw && [...sw.shares.keys()].some((ww => Math.abs(100 - ww - Ow) < .5));
-                         if (1 !== Ww.length || Sw) return [];
- ... (6 more removed lines; see GitHub link above)
+                         checked: Um,
+                         facts: dm
+                       } = Hm;
+                       if (null === Um) return [];
+                       const xm = Mn(mm);
+                       return vR(mm, Um).flatMap((Hm => {
+                         var Um;
+                         const Am = Hm.index + Hm.raw.length;
+                         if (Hm.isChecked || !Kn(Hm.index, Am, xm)) return [];
+                         if (Jn.test(mm.slice(Math.max(0, Hm.index - 20), Hm.index)) || un.test(mm.slice(Am)) || AZ(mm, Hm.index, Am)) return [];
+                         const Dm = Hm.raw.endsWith("%"),
+                           Bm = Dm ? Number(Hm.raw.slice(0, -1)) : vn(Hm.raw);
+                         if (null === Bm || !Dm && (Bm < 1e3 || /k$/i.test(Hm.raw))) return [];
+                         const Pm = (Dm ? [...dm.shares.keys()] : [...dm.periods.counts]).filter((mm => Dm ? Math.abs(mm - Bm) <= 2 : Math.abs(mm - Bm) <= .03 * mm)),
+                           Lm = Dm && [...dm.shares.keys()].some((mm => Math.abs(100 - mm - Bm) < .5));
+                         if (1 !== Pm.length || Lm) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1944. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20975` → after: `L20975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20975) · [Before (L20975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20975)

```diff
-                     }, function(ww, dw) {
+                     }, function(mm, Hm) {
```

#### 1945. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20977-L20988` → after: `L20977-L20988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20977-L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20977-L20988) · [Before (L20977-L20988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20977-L20988)

```diff
-                         allTimeCounts: xw,
-                         weeklyCounts: sw
-                       } = dw.facts.periods;
-                       if (0 === xw.size) return [];
-                       const Kw = Ta(ww),
-                         ow = iY(ww, new Set).flatMap((ww => {
-                           const dw = ja(ww.raw),
-                             xw = ww.index + ww.raw.length;
-                           return null !== dw && Ua(ww.index, xw, Kw) ? [{
-                             ...ww,
-                             value: dw,
-                             end: xw
+                         allTimeCounts: Um,
+                         weeklyCounts: dm
+                       } = Hm.facts.periods;
+                       if (0 === Um.size) return [];
+                       const xm = Mn(mm),
+                         Am = vR(mm, new Set).flatMap((mm => {
+                           const Hm = vn(mm.raw),
+                             Um = mm.index + mm.raw.length;
+                           return null !== Hm && Kn(mm.index, Um, xm) ? [{
+                             ...mm,
+                             value: Hm,
+                             end: Um
```

#### 1946. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L20991-L20999` → after: `L20991-L20999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R20991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L20991-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L20991-L20999) · [Before (L20991-L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L20991-L20999)

```diff
-                         vw = [],
-                         Ow = new Set;
-                       for (const Ww of ow) {
-                         const [dw, Kw] = (0, Xo.L)(ww, Ww.index), Sw = ww.slice(dw, Kw), Cw = dw + Math.max(0, ...[...ww.slice(dw, Ww.index).matchAll(/[,;:]\s/g)].map((ww => ww.index + 2))), Hw = /[,;:]\s/.exec(ww.slice(Ww.end, Kw)), bw = ww.slice(Cw, null === Hw ? Kw : Ww.end +  … [truncated]
-                         if (xw.has(Ww.value) && !mw && !Dw && !/^\s*\(?\s*all[- ]time/i.test(ww.slice(Ww.end)) && (vw.push(Qa(ww, Ww.end, "all time")), !Ow.has(dw) && !qa.test(Sw))) {
-                           Ow.add(dw);
-                           for (const xw of ow) {
-                             const ow = xw.value >= 100 && !ra.test(ww.slice(xw.end));
-                             xw.index >= dw && xw.end <= Kw && sw.has(xw.value) && ow && vw.push(Qa(ww, xw.end, "this week"))
+                         Dm = [],
+                         Bm = new Set;
+                       for (const Pm of Am) {
+                         const [Hm, xm] = (0, EA.T)(mm, Pm.index), Lm = mm.slice(Hm, xm), Fm = Hm + Math.max(0, ...[...mm.slice(Hm, Pm.index).matchAll(/[,;:]\s/g)].map((mm => mm.index + 2))), hm = /[,;:]\s/.exec(mm.slice(Pm.end, xm)), bm = mm.slice(Fm, null === hm ? xm : Pm.end +  … [truncated]
+                         if (Um.has(Pm.value) && !am && !km && !/^\s*\(?\s*all[- ]time/i.test(mm.slice(Pm.end)) && (Dm.push(zn(mm, Pm.end, "all time")), !Bm.has(Hm) && !tn.test(Lm))) {
+                           Bm.add(Hm);
+                           for (const Um of Am) {
+                             const Am = Um.value >= 100 && !Zn.test(mm.slice(Um.end));
+                             Um.index >= Hm && Um.end <= xm && dm.has(Um.value) && Am && Dm.push(zn(mm, Um.end, "this week"))
```

#### 1947. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21003-L21004` → after: `L21003-L21004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21003-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21003-L21004) · [Before (L21003-L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21003-L21004)

```diff
-                       return vw
-                     }, function(ww, dw) {
+                       return Dm
+                     }, function(mm, Hm) {
```

#### 1948. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21006-L21022` → after: `L21006-L21022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21006-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21006-L21022) · [Before (L21006-L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21006-L21022)

```diff
-                         playsPerPlayer: xw,
-                         playsPerPlayerShares: sw
-                       } = dw.facts.periods;
-                       if (0 === xw.size) return [];
-                       const Kw = Ta(ww);
-                       return (0, Bo.h)(ww, /(\d+(?:\.\d+)?)(%?)/g, Bo.v).flatMap((dw => {
-                         var ow, vw, Ow;
-                         const Ww = Number(dw[1]),
-                           Sw = dw.index + dw[0].length;
-                         if (!Ua(dw.index, Sw, Kw)) return [];
-                         const Cw = ww.slice(Sw);
-                         if ("%" === dw[2]) {
-                           const ww = sw.has(Ww) ? Xa.exec(Cw) : null;
-                           return null === ww ? [] : [{
-                             start: Sw,
-                             end: Sw + ww[0].length,
- ... (1 more removed lines; see GitHub link above)
+                         playsPerPlayer: Um,
+                         playsPerPlayerShares: dm
+                       } = Hm.facts.periods;
+                       if (0 === Um.size) return [];
+                       const xm = Mn(mm);
+                       return (0, VA.g)(mm, /(\d+(?:\.\d+)?)(%?)/g, VA.p).flatMap((Hm => {
+                         var Am, Dm, Bm;
+                         const Pm = Number(Hm[1]),
+                           Lm = Hm.index + Hm[0].length;
+                         if (!Kn(Hm.index, Lm, xm)) return [];
+                         const Fm = mm.slice(Lm);
+                         if ("%" === Hm[2]) {
+                           const mm = dm.has(Pm) ? gn.exec(Fm) : null;
+                           return null === mm ? [] : [{
+                             start: Lm,
+                             end: Lm + mm[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1949. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21026-L21032` → after: `L21026-L21032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21026-L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21026-L21032) · [Before (L21026-L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21026-L21032)

```diff
-                         const Hw = 10 ** (null !== (ow = null === (vw = dw[1].split(".")[1]) || void 0 === vw ? void 0 : vw.length) && void 0 !== ow ? ow : 0);
-                         if (![...xw].some((ww => Math.round(ww * Hw) === Math.round(Ww * Hw)))) return [];
-                         const bw = Za.exec(Cw);
-                         if (null !== bw) return [{
-                           start: Sw,
-                           end: Sw + bw[0].length,
-                           text: `${bw[1]}plays`,
+                         const hm = 10 ** (null !== (Am = null === (Dm = Hm[1].split(".")[1]) || void 0 === Dm ? void 0 : Dm.length) && void 0 !== Am ? Am : 0);
+                         if (![...Um].some((mm => Math.round(mm * hm) === Math.round(Pm * hm)))) return [];
+                         const bm = rn.exec(Fm);
+                         if (null !== bm) return [{
+                           start: Lm,
+                           end: Lm + bm[0].length,
+                           text: `${bm[1]}plays`,
```

#### 1950. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21035-L21037` → after: `L21035-L21037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21035-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21035-L21037) · [Before (L21035-L21037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21035-L21037)

```diff
-                         const mw = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Cw) ? Fa.exec(ww.slice(0, dw.index)) : null;
-                         if (null === mw) return [];
-                         const Dw = Ga[mw[1].toLowerCase().replace(/\s+/g, " ")];
+                         const am = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Fm) ? Sn.exec(mm.slice(0, Hm.index)) : null;
+                         if (null === am) return [];
+                         const km = en[am[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1951. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21039-L21041` → after: `L21039-L21041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21039-L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21039-L21041) · [Before (L21039-L21041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21039-L21041)

```diff
-                           start: dw.index - mw[0].length,
-                           end: dw.index,
-                           text: `${ia(Dw,mw[1])} ${null!==(Ow=mw[2])&&void 0!==Ow?Ow:""}`,
+                           start: Hm.index - am[0].length,
+                           end: Hm.index,
+                           text: `${Qn(km,am[1])} ${null!==(Bm=am[2])&&void 0!==Bm?Bm:""}`,
```

#### 1952. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21047-L21050` → after: `L21047-L21050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21047-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21047-L21050) · [Before (L21047-L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21047-L21050)

```diff
-                     function La(ww, dw) {
-                       const xw = ww.split("\n");
-                       let sw = !1;
-                       return xw.map(((ww, Kw) => cW.test(ww) ? (sw = !sw && MW(xw, Kw, xw.length), ww) : sw ? ww : dw(ww))).join("\n")
+                     function En(mm, Hm) {
+                       const Um = mm.split("\n");
+                       let dm = !1;
+                       return Um.map(((mm, xm) => bP.test(mm) ? (dm = !dm && aP(Um, xm, Um.length), mm) : dm ? mm : Hm(mm))).join("\n")
```

#### 1953. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21053-L21058` → after: `L21053-L21058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21053-L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21053-L21058) · [Before (L21053-L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21053-L21058)

```diff
-                     function ga(ww, dw, xw) {
-                       const sw = [],
-                         Kw = {
-                           facts: dw,
-                           goodStages: xw,
-                           markdown: ww,
+                     function Vn(mm, Hm, Um) {
+                       const dm = [],
+                         xm = {
+                           facts: Hm,
+                           goodStages: Um,
+                           markdown: mm,
```

#### 1954. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21062-L21073` → after: `L21062-L21073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21062-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21062-L21073) · [Before (L21062-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21062-L21073)

```diff
-                         ow = La(ww, (ww => Ba.reduce(((ww, dw) => function(ww, dw, xw) {
-                           const sw = Ta(ww);
-                           let Kw = "",
-                             ow = 0;
-                           for (const vw of [...dw].sort(((ww, dw) => ww.start - dw.start))) {
-                             if (vw.start < ow || !Ua(vw.start, vw.end, sw)) continue;
-                             const dw = ww.slice(vw.start, vw.end);
-                             dw !== vw.text && (xw.push({
-                               kind: vw.kind,
-                               from: dw.trim(),
-                               to: vw.text.trim()
-                             }), Kw += ww.slice(ow, vw.start) + vw.text, ow = vw.end)
+                         Am = En(mm, (mm => yn.reduce(((mm, Hm) => function(mm, Hm, Um) {
+                           const dm = Mn(mm);
+                           let xm = "",
+                             Am = 0;
+                           for (const Dm of [...Hm].sort(((mm, Hm) => mm.start - Hm.start))) {
+                             if (Dm.start < Am || !Kn(Dm.start, Dm.end, dm)) continue;
+                             const Hm = mm.slice(Dm.start, Dm.end);
+                             Hm !== Dm.text && (Um.push({
+                               kind: Dm.kind,
+                               from: Hm.trim(),
+                               to: Dm.text.trim()
+                             }), xm += mm.slice(Am, Dm.start) + Dm.text, Am = Dm.end)
```

#### 1955. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21075-L21076` → after: `L21075-L21076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21075-L21076) · [Before (L21075-L21076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21075-L21076)

```diff
-                           return Kw + ww.slice(ow)
-                         }(ww, dw(ww, Kw), sw)), ww)));
+                           return xm + mm.slice(Am)
+                         }(mm, Hm(mm, xm), dm)), mm)));
```

#### 1956. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21078-L21094` → after: `L21078-L21094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21078-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21078-L21094) · [Before (L21078-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21078-L21094)

```diff
-                         markdown: ow,
-                         repairs: sw
-                       }
-                     }
-                     const wA = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                       dA = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                     function xA(ww, dw) {
-                       const xw = [];
-                       return La(ww, (ww => {
-                         const sw = ww.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                         for (const Kw of iY(sw, dw)) {
-                           const ww = sw.slice(Kw.index + Kw.raw.length, Kw.index + Kw.raw.length + 40),
-                             dw = Kw.raw.endsWith("%") && !dA.test(ww);
-                           xw.push({
-                             isChecked: Kw.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                         markdown: Am,
+                         repairs: dm
+                       }
+                     }
+                     const Wn = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                       On = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                     function fn(mm, Hm) {
+                       const Um = [];
+                       return En(mm, (mm => {
+                         const dm = mm.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                         for (const xm of vR(dm, Hm)) {
+                           const mm = dm.slice(xm.index + xm.raw.length, xm.index + xm.raw.length + 40),
+                             Hm = xm.raw.endsWith("%") && !On.test(mm);
+                           Um.push({
+                             isChecked: xm.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1957. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21097-L21123` → after: `L21097-L21123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21097-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21097-L21123) · [Before (L21097-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21097-L21123)

```diff
-                         return ww
-                       })), xw
-                     }
-                     const sA = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                       KA = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                     function oA(ww) {
-                       const dw = sA.exec(ww);
-                       if (null === dw) return null;
-                       const xw = ww.slice(dw[0].length);
-                       return `${dw[1]}${xw.charAt(0).toUpperCase()}${xw.slice(1)}`
-                     }
- 
-                     function vA(ww) {
-                       let dw = 0;
-                       const xw = [],
- ... (11 more removed lines; see GitHub link above)
+                         return mm
+                       })), Um
+                     }
+                     const Gn = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                       wn = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                     function Yn(mm) {
+                       const Hm = Gn.exec(mm);
+                       if (null === Hm) return null;
+                       const Um = mm.slice(Hm[0].length);
+                       return `${Hm[1]}${Um.charAt(0).toUpperCase()}${Um.slice(1)}`
+                     }
+ 
+                     function mo(mm) {
+                       let Hm = 0;
+                       const Um = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1958. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21126-L21132` → after: `L21126-L21132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21126-L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21126-L21132) · [Before (L21126-L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21126-L21132)

```diff
-                             }(ww.markdown),
-                             Kw = [];
-                           for (let ow = 0; ow < sw.length; ow++) {
-                             const vw = sw[ow],
-                               Ow = vw.isCode ? null : oA(vw.text);
-                             if (null === Ow) Kw.push(vw.text);
-                             else if ("tryNext" === ww.key) Kw.push(Ow), dw++;
+                             }(mm.markdown),
+                             xm = [];
+                           for (let Am = 0; Am < dm.length; Am++) {
+                             const Dm = dm[Am],
+                               Bm = Dm.isCode ? null : Yn(Dm.text);
+                             if (null === Bm) xm.push(Dm.text);
+                             else if ("tryNext" === mm.key) xm.push(Bm), Hm++;
```

#### 1959. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21134-L21136` → after: `L21134-L21136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21134-L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21134-L21136) · [Before (L21134-L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21134-L21136)

```diff
-                               const ww = [Ow.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                               for (; ow + 1 < sw.length && "" !== sw[ow + 1].text.trim() && !KA.test(sw[ow + 1].text);) ow++, ww.push(sw[ow].text.trim());
-                               xw.push(`- ${ww.join(" ")}`), dw++
+                               const mm = [Bm.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                               for (; Am + 1 < dm.length && "" !== dm[Am + 1].text.trim() && !wn.test(dm[Am + 1].text);) Am++, mm.push(dm[Am].text.trim());
+                               Um.push(`- ${mm.join(" ")}`), Hm++
```

#### 1960. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21140-L21141` → after: `L21140-L21141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21140-L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21140-L21141) · [Before (L21140-L21141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21140-L21141)

```diff
-                             ...ww,
-                             markdown: Kw.join("\n").trim()
+                             ...mm,
+                             markdown: xm.join("\n").trim()
```

#### 1961. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21144-L21147` → after: `L21144-L21147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21144-L21147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21144-L21147) · [Before (L21144-L21147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21144-L21147)

```diff
-                       if (0 === xw.length) return {
-                         layout: 0 === dw ? ww : {
-                           ...ww,
-                           sections: sw
+                       if (0 === Um.length) return {
+                         layout: 0 === Hm ? mm : {
+                           ...mm,
+                           sections: dm
```

#### 1962. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21150` → after: `L21150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21150) · [Before (L21150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21150)

```diff
-                         unlabelled: dw
+                         unlabelled: Hm
```

#### 1963. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21152-L21158` → after: `L21152-L21158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21152-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21152-L21158) · [Before (L21152-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21152-L21158)

```diff
-                       const Kw = sw.findIndex((ww => "tryNext" === ww.key));
-                       if (-1 !== Kw) {
-                         const ww = sw[Kw],
-                           dw = /^\s*[-*+]\s/.test(ww.markdown) || "" === ww.markdown ? "\n" : "\n\n";
-                         sw[Kw] = {
-                           ...ww,
-                           markdown: `${xw.join("\n")}${dw}${ww.markdown}`.trim()
+                       const xm = dm.findIndex((mm => "tryNext" === mm.key));
+                       if (-1 !== xm) {
+                         const mm = dm[xm],
+                           Hm = /^\s*[-*+]\s/.test(mm.markdown) || "" === mm.markdown ? "\n" : "\n\n";
+                         dm[xm] = {
+                           ...mm,
+                           markdown: `${Um.join("\n")}${Hm}${mm.markdown}`.trim()
```

#### 1964. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21161-L21162` → after: `L21161-L21162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21161-L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21161-L21162) · [Before (L21161-L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21161-L21162)

```diff
-                         const ww = sw.findIndex((ww => "fixFirst" === ww.key));
-                         sw.splice(ww + 1, 0, {
+                         const mm = dm.findIndex((mm => "fixFirst" === mm.key));
+                         dm.splice(mm + 1, 0, {
```

#### 1965. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21164-L21165` → after: `L21164-L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21164-L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21164-L21165) · [Before (L21164-L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21164-L21165)

```diff
-                           heading: bW("tryNext", !1),
-                           markdown: xw.join("\n")
+                           heading: BP("tryNext", !1),
+                           markdown: Um.join("\n")
```

#### 1966. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21170-L21171` → after: `L21170-L21171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21170-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21170-L21171) · [Before (L21170-L21171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21170-L21171)

```diff
-                           ...ww,
-                           sections: sw.filter((ww => "" !== ww.markdown))
+                           ...mm,
+                           sections: dm.filter((mm => "" !== mm.markdown))
```

#### 1967. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21173-L21174` → after: `L21173-L21174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21173-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21173-L21174) · [Before (L21173-L21174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21173-L21174)

```diff
-                         moved: xw.length,
-                         unlabelled: dw
+                         moved: Um.length,
+                         unlabelled: Hm
```

#### 1968. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21177-L21178` → after: `L21177-L21178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21177-L21178) · [Before (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21177-L21178)

```diff
-                     const OA = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                       WA = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                     const Ho = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                       Uo = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1969. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21212` → after: `L21212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21212) · [Before (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21212)

```diff
-                               if (!xw.startsWith(`${dw}: `)) continue;
+                               if (!Um.startsWith(`${Hm}: `)) continue;
```

#### 1970. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21221` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21221) · [Before (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21221)

```diff
-                           }(null !== (Kw = null !== (ow = vw[1]) && void 0 !== ow ? ow : vw[2]) && void 0 !== Kw ? Kw : vw[3], dw) : null;
+                           }(null !== (xm = null !== (Am = Dm[1]) && void 0 !== Am ? Am : Dm[2]) && void 0 !== xm ? xm : Dm[3], Hm) : null;
```

#### 1971. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21226` → after: `L21226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21226) · [Before (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21226)

```diff
-                                 return ww.isLiteralType && (sw === dw || sw.startsWith(`${dw}: `))
+                                 return mm.isLiteralType && (dm === Hm || dm.startsWith(`${Hm}: `))
```

#### 1972. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21229-L21230` → after: `L21229-L21230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21229-L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21229-L21230) · [Before (L21229-L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21229-L21230)

```diff
-                             const ow = (0, Bo.h)(dw, bA, (0, Bo.n)("\\w$")).map((ww => ww[1]));
-                             return ow.length > 0 && !ow.some((ww => Kw.some((dw => new RegExp(`(?:^|[^\\w$])${(0,Xo.e)(ww)}(?![\\w$])`).test(dw.where)))))
+                             const Am = (0, VA.g)(Hm, Bo, (0, VA.l)("\\w$")).map((mm => mm[1]));
+                             return Am.length > 0 && !Am.some((mm => xm.some((Hm => new RegExp(`(?:^|[^\\w$])${(0,EA.f)(mm)}(?![\\w$])`).test(Hm.where)))))
```

#### 1973. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21236-L21237` → after: `L21236-L21237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21236-L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21236-L21237) · [Before (L21236-L21237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21236-L21237)

```diff
-                         const ww = (null !== (Ow = null !== (Ww = null !== (Sw = vw[1]) && void 0 !== Sw ? Sw : vw[2]) && void 0 !== Ww ? Ww : vw[3]) && void 0 !== Ow ? Ow : vw[4]).trim(),
-                           xw = (null !== (Cw = dw.calls) && void 0 !== Cw ? Cw : []).find((dw => {
+                         const mm = (null !== (Bm = null !== (Pm = null !== (Lm = Dm[1]) && void 0 !== Lm ? Lm : Dm[2]) && void 0 !== Pm ? Pm : Dm[3]) && void 0 !== Bm ? Bm : Dm[4]).trim(),
+                           Um = (null !== (Fm = Hm.calls) && void 0 !== Fm ? Fm : []).find((Hm => {
```

#### 1974. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21239` → after: `L21239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21239) · [Before (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21239)

```diff
-                             return "giveItem" === dw.name && "onPlayerJoin" === dw.where.split(" > ")[0] && cA(null !== (xw = dw.strings[0]) && void 0 !== xw ? xw : "") === cA(ww)
+                             return "giveItem" === Hm.name && "onPlayerJoin" === Hm.where.split(" > ")[0] && bo(null !== (Um = Hm.strings[0]) && void 0 !== Um ? Um : "") === bo(mm)
```

#### 1975. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21273` → after: `L21273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21273) · [Before (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21273)

```diff
-                             const dw = sw.indexOf(`\`${ww}\``);
+                             const Hm = dm.indexOf(`\`${mm}\``);
```

#### 1976. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21276` → after: `L21276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21276) · [Before (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21276)

```diff
-                           const dw = (0, Bo.h)(sw, new RegExp(`${(0,Xo.h)(ww)}(?![\\w$])`), Bo.r)[0];
+                           const Hm = (0, VA.g)(dm, new RegExp(`${(0,EA.j)(mm)}(?![\\w$])`), VA.n)[0];
```

#### 1977. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21314` → after: `L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21314) · [Before (L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21314)

```diff
-                             Kw = (0, TS.d)(dw.constants);
+                             xm = (0, qL.b)(Hm.constants);
```

#### 1978. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21323` → after: `L21323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21323) · [Before (L21323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21323)

```diff
-                               value: (0, TS.v)(vw)
+                               value: (0, qL.t)(Dm)
```

#### 1979. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21326` → after: `L21326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21326) · [Before (L21326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21326)

```diff
-                             const dw = (0, TS.B)(ow, Kw);
+                             const Hm = (0, qL.y)(Am, xm);
```

#### 1980. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21335` → after: `L21335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21335) · [Before (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21335)

```diff
-                         return (null !== (dw = ww.messages) && void 0 !== dw ? dw : []).some((ww => {
+                         return (null !== (Hm = mm.messages) && void 0 !== Hm ? Hm : []).some((mm => {
```

#### 1981. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21365-L21366` → after: `L21365-L21366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21365-L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21365-L21366) · [Before (L21365-L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21365-L21366)

```diff
-                       rA = new RegExp(String.raw`\b(${uA})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                       lA = new RegExp(String.raw`\b(${uA})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                       zo = new RegExp(String.raw`\b(${oo})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                       Jo = new RegExp(String.raw`\b(${oo})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 1982. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21375-L21376` → after: `L21375-L21376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21375-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21375-L21376) · [Before (L21375-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21375-L21376)

```diff
-                       const xw = (0, Xo.h)(dw.toLowerCase());
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${xw}(?![\\p{L}\\p{N}])`, "u").test(function(ww) {
+                       const Um = (0, EA.j)(Hm.toLowerCase());
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Um}(?![\\p{L}\\p{N}])`, "u").test(function(mm) {
```

#### 1983. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21384` → after: `L21384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21384) · [Before (L21384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21384)

```diff
-                       for (let Kw = dw.start + 1; Kw < dw.end; Kw++) cW.test(ww[Kw]) ? sw = !sw : sw && xw.push(Kw);
+                       for (let xm = Hm.start + 1; xm < Hm.end; xm++) bP.test(mm[xm]) ? dm = !dm : dm && Um.push(xm);
```

#### 1984. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21395` → after: `L21395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21395) · [Before (L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21395)

```diff
-                             return void 0 === Ow || zA(xw, `${Kw} Potion`) ? ww : `api.applyEffect(${dw}, ${sw}${Ow}${sw}, ${UA}, { inbuiltLevel: ${ow&&aA.has(vw)?2:1} })`
+                             return void 0 === Bm || So(Um, `${xm} Potion`) ? mm : `api.applyEffect(${Hm}, ${dm}${Bm}${dm}, ${vo}, { inbuiltLevel: ${Am&&to.has(Dm)?2:1} })`
```

#### 1985. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21405` → after: `L21405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21405) · [Before (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21405)

```diff
-                         for (let sw = dw.start + 1; sw < dw.end; sw++) xw.has(sw) || cW.test(ww[sw]) || (ww[sw] = ww[sw].replace(jA, ((ww, dw, xw, sw) => void 0 === dw ? sw : `${dw[0]}${xw}${sw}`)))
+                         for (let dm = Hm.start + 1; dm < Hm.end; dm++) Um.has(dm) || bP.test(mm[dm]) || (mm[dm] = mm[dm].replace(Zo, ((mm, Hm, Um, dm) => void 0 === Hm ? dm : `${Hm[0]}${Um}${dm}`)))
```

#### 1986. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21428` → after: `L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21428) · [Before (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21428)

```diff
-                             Ww = null !== vw && void 0 !== vw ? vw : Ow;
+                             Pm = null !== Dm && void 0 !== Dm ? Dm : Bm;
```

#### 1987. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21432-L21434` → after: `L21432-L21434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21432-L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21432-L21434) · [Before (L21432-L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21432-L21434)

```diff
-                           if (!(null !== vw ? !zA(sw, Sw.replace(/^the\s+/i, "")) : !QA.test(Hw) && !zA(sw, Hw) && !zA(`${xw.from}\n${xw.to}`, Hw))) return ww;
-                           const bw = `${ow.slice(0,Ww.index)}${Ww[1]}${Kw}${ow.slice(Ww.index+Ww[0].length)}`;
-                           return bw.includes(dw) ? ww : (Cw.set(ow, bw), `${dw}${bw}${dw}`)
+                           if (!(null !== Dm ? !So(dm, Lm.replace(/^the\s+/i, "")) : !To.test(hm) && !So(dm, hm) && !So(`${Um.from}\n${Um.to}`, hm))) return mm;
+                           const bm = `${Am.slice(0,Pm.index)}${Pm[1]}${xm}${Am.slice(Pm.index+Pm[0].length)}`;
+                           return bm.includes(Hm) ? mm : (Fm.set(Am, bm), `${Hm}${bm}${Hm}`)
```

#### 1988. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21445` → after: `L21445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21445) · [Before (L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21445)

```diff
-                           for (const [dw, xw] of Cw) ww[bw] = ww[bw].split(`"${dw}"`).join(`"${xw}"`);
+                           for (const [Hm, Um] of Fm) mm[bm] = mm[bm].split(`"${Hm}"`).join(`"${Um}"`);
```

#### 1989. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21453` → after: `L21453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21453) · [Before (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21453)

```diff
-                         const xw = `${(0,Xo.h)(ww)}(?![\\w$])`,
+                         const Um = `${(0,EA.j)(mm)}(?![\\w$])`,
```

#### 1990. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21455-L21456` → after: `L21455-L21456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21455-L21456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21455-L21456) · [Before (L21455-L21456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21455-L21456)

```diff
-                         return [new RegExp(`\\bsetTimeout\\s*\\(${sw}${xw}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${sw}${xw}`), new RegExp(`(?:^|[^\\w$.])${xw}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
-                       }(ww.name, ww.usedIn)) && ((0, Xo.u)(ww.name).some((ww => ZA.has(ww))) || XA.test(ww.usedIn))
+                         return [new RegExp(`\\bsetTimeout\\s*\\(${dm}${Um}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${dm}${Um}`), new RegExp(`(?:^|[^\\w$.])${Um}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|now)\\s*- … [truncated]
+                       }(mm.name, mm.usedIn)) && ((0, EA.C)(mm.name).some((mm => Eo.has(mm))) || Vo.test(mm.usedIn))
```

#### 1991. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21464` → after: `L21464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21464) · [Before (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21464)

```diff
-                       const Kw = Math.min((0, Xo.P)(ww, dw), xw);
+                       const xm = Math.min((0, EA.W)(mm, Hm), Um);
```

#### 1992. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21468` → after: `L21468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21468) · [Before (L21468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21468)

```diff
-                         Ww = (0, Xo.P)(Ow, 0),
+                         Pm = (0, EA.W)(Bm, 0),
```

#### 1993. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21471` → after: `L21471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21471) · [Before (L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21471)

```diff
-                           return (0, Xo.u)(ww.name).filter((ww => ZA.has(ww) || "cooldown" === ww || "delay" === ww))
+                           return (0, EA.C)(mm.name).filter((mm => Eo.has(mm) || "cooldown" === mm || "delay" === mm))
```

#### 1994. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21473-L21474` → after: `L21473-L21474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21473-L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21473-L21474) · [Before (L21473-L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21473-L21474)

```diff
-                         Hw = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Sw) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Sw) && Cw.some((ww => new RegExp(`\\b${ww}`, "i").test(Sw)));
-                       return "" !== Ow.trim() && Hw && (ow = `${ow} ${Sw}`, vw = Kw + Ww), {
+                         hm = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Lm) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Lm) && Fm.some((mm => new RegExp(`\\b${mm}`, "i").test(Lm)));
+                       return "" !== Bm.trim() && hm && (Am = `${Am} ${Lm}`, Dm = xm + Pm), {
```

#### 1995. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21485` → after: `L21485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21485) · [Before (L21485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21485)

```diff
-                         const vw = null !== (Kw = null === (ow = xw[sw + 1]) || void 0 === ow ? void 0 : ow.start) && void 0 !== Kw ? Kw : ww.length,
+                         const Dm = null !== (xm = null === (Am = Um[dm + 1]) || void 0 === Am ? void 0 : Am.start) && void 0 !== xm ? xm : mm.length,
```

#### 1996. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21509-L21510` → after: `L21509-L21510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21509-L21510) · [Before (L21509-L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21509-L21510)

```diff
-                       const dw = `\`${ww.event}\``;
-                       return ww.clusterShare >= 90 ? `where your ${dw} events happen` : ww.clusterShare >= 50 ? `where most of your ${dw} events happen` : `where the most ${dw} events happen`
+                       const Hm = `\`${mm.event}\``;
+                       return mm.clusterShare >= 90 ? `where your ${Hm} events happen` : mm.clusterShare >= 50 ? `where most of your ${Hm} events happen` : `where the most ${Hm} events happen`
```

#### 1997. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21519-L21520` → after: `L21519-L21520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21519-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21519-L21520) · [Before (L21519-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21519-L21520)

```diff
-                       const vw = (null !== (sw = null === (Kw = ww.match(/`/g)) || void 0 === Kw ? void 0 : Kw.length) && void 0 !== sw ? sw : 0) % 2 === 1,
-                         Ow = !Oj.test(ww) || /\/\/|\/\*/.test(ww) || vw ? null : null !== (ow = (0, Bo.h)(ww, vj, (0, Bo.n)("\\w."))[0]) && void 0 !== ow ? ow : null;
+                       const Dm = (null !== (dm = null === (xm = mm.match(/`/g)) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0) % 2 === 1,
+                         Bm = !dz.test(mm) || /\/\/|\/\*/.test(mm) || Dm ? null : null !== (Am = (0, VA.g)(mm, Uz, (0, VA.l)("\\w."))[0]) && void 0 !== Am ? Am : null;
```

#### 1998. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21528` → after: `L21528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21528) · [Before (L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21528)

```diff
-                           return 1 !== sw.length ? null : `your ${"spawn"===sw[0].place?"spawn point":"lobby"} from ${sw[0].from}`
+                           return 1 !== dm.length ? null : `your ${"spawn"===dm[0].place?"spawn point":"lobby"} from ${dm[0].from}`
```

#### 1999. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21530` → after: `L21530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21530) · [Before (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21530)

```diff
-                       return null === Sw ? ww : (xw.add(Ww), `${ww.trimEnd()} // ${Sw}`)
+                       return null === Lm ? mm : (Um.add(Pm), `${mm.trimEnd()} // ${Lm}`)
```

#### 2000. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21534-L21535` → after: `L21534-L21535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21534-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21534-L21535) · [Before (L21534-L21535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21534-L21535)

```diff
-                       const [xw, sw] = ww.event.split(": "), Kw = (0, Xo.A)(xw).every((ww => "death" === gt(ww))) ? void 0 === sw || "" === sw ? "deaths" : "fall" === gt(sw) ? "falls" : `${sw} deaths` : `\`${ww.event}\` events`;
-                       return dw || "" === ww.category ? Kw : `${Kw} in ${ww.category}`
+                       const [Um, dm] = mm.event.split(": "), xm = (0, EA.J)(Um).every((mm => "death" === Wl(mm))) ? void 0 === dm || "" === dm ? "deaths" : "fall" === Wl(dm) ? "falls" : `${dm} deaths` : `\`${mm.event}\` events`;
+                       return Hm || "" === mm.category ? xm : `${xm} in ${mm.category}`
```

#### 2001. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21562` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21562) · [Before (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21562)

```diff
-                         const vw = ww.markdown.split("\n").map((ww => cW.test(ww) ? (xw = !xw, ww) : xw ? Dj(ww, dw, sw) : /^\s*#/.test(ww) ? ww : function(ww, dw, xw) {
+                         const Dm = mm.markdown.split("\n").map((mm => bP.test(mm) ? (Um = !Um, mm) : Um ? Fz(mm, Hm, dm) : /^\s*#/.test(mm) ? mm : function(mm, Hm, Um) {
```

#### 2002. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21574` → after: `L21574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21574) · [Before (L21574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21574)

```diff
-                                   Ow = !/[\w$]/.test(null !== (xw = ww[ow]) && void 0 !== xw ? xw : "") && !(/^[\w$]/.test(dw) && /[\w$]/.test(null !== (sw = ww[Kw - 1]) && void 0 !== sw ? sw : "")),
+                                   Bm = !/[\w$]/.test(null !== (Um = mm[Am]) && void 0 !== Um ? Um : "") && !(/^[\w$]/.test(Hm) && /[\w$]/.test(null !== (dm = mm[xm - 1]) && void 0 !== dm ? dm : "")),
```

#### 2003. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21589` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21589) · [Before (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21589)

```diff
-                               text: ` (${Ww.note})`
+                               text: ` (${Pm.note})`
```

#### 2004. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21609` → after: `L21609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21609) · [Before (L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21609)

```diff
-                                 text: ` (the spot with the most ${Yj(Hw,xw.isOneCategory)})`
+                                 text: ` (the spot with the most ${hz(hm,Um.isOneCategory)})`
```

#### 2005. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21621` → after: `L21621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21621) · [Before (L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21621)

```diff
-                         return ow ||= vw !== ww.markdown, vw === ww.markdown ? ww : {
+                         return Am ||= Dm !== mm.markdown, Dm === mm.markdown ? mm : {
```

#### 2006. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21635-L21636` → after: `L21635-L21636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21635-L21636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21635-L21636) · [Before (L21635-L21636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21635-L21636)

```diff
-                       Nj = new RegExp(String.raw`^\s*,?\s*${Ij}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                       Pj = new RegExp(String.raw`\b${Ij}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                       Nz = new RegExp(String.raw`^\s*,?\s*${Iz}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                       sz = new RegExp(String.raw`\b${Iz}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2007. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21639-L21640` → after: `L21639-L21640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21639-L21640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21639-L21640) · [Before (L21639-L21640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21639-L21640)

```diff
-                       fj = new RegExp(String.raw`${Ej}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                       Jj = new RegExp(String.raw`${Ej}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                       Kz = new RegExp(String.raw`${Mz}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                       Qz = new RegExp(String.raw`${Mz}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2008. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21645-L21646` → after: `L21645-L21646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21645-L21646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21645-L21646) · [Before (L21645-L21646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21645-L21646)

```diff
-                         [new RegExp(String.raw`(${Tj})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                         [new RegExp(String.raw`(${Tj}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                         [new RegExp(String.raw`(${cz})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                         [new RegExp(String.raw`(${cz}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2009. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21663` → after: `L21663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21663) · [Before (L21663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21663)

```diff
-                       if (1 !== new Set(Kw.map((ww => `${ww.category}\n${aj(ww.event)}`))).size) return null;
+                       if (1 !== new Set(xm.map((mm => `${mm.category}\n${tz(mm.event)}`))).size) return null;
```

#### 2010. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21665` → after: `L21665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21665) · [Before (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21665)

```diff
-                         vw = (0, Xo.A)(ow).map(gt).includes(sw),
+                         Dm = (0, EA.J)(Am).map(Wl).includes(dm),
```

#### 2011. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21678-L21679` → after: `L21678-L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21678-L21679) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21678-L21679)

```diff
-                               xw = `${ww.x},${ww.z}`,
-                               Cw = null !== (ow = sw.get(xw)) && void 0 !== ow ? ow : {
+                               Um = `${mm.x},${mm.z}`,
+                               Fm = null !== (Am = dm.get(Um)) && void 0 !== Am ? Am : {
```

#### 2012. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21685` → after: `L21685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21685) · [Before (L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21685)

```diff
-                                 y: null !== (vw = ww.y) && void 0 !== vw ? vw : 0,
+                                 y: null !== (Dm = mm.y) && void 0 !== Dm ? Dm : 0,
```

#### 2013. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21689` → after: `L21689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21689) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21689)

```diff
-                             if (Cw.count += dw, Cw.sumX += (null !== (Ow = ww.centreX) && void 0 !== Ow ? Ow : ww.x + Kw) * dw, Cw.sumZ += (null !== (Ww = ww.centreZ) && void 0 !== Ww ? Ww : ww.z + Kw) * dw, dw > Cw.yCount) Cw.y = null !== (Sw = ww.y) && void 0 !== Sw ? Sw : 0, C … [truncated]
+                             if (Fm.count += Hm, Fm.sumX += (null !== (Bm = mm.centreX) && void 0 !== Bm ? Bm : mm.x + xm) * Hm, Fm.sumZ += (null !== (Pm = mm.centreZ) && void 0 !== Pm ? Pm : mm.z + xm) * Hm, Hm > Fm.yCount) Fm.y = null !== (Lm = mm.y) && void 0 !== Lm ? Lm : 0, F … [truncated]
```

#### 2014. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21729` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21729) · [Before (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21729)

```diff
-                         return dw ? Dc(ww) : `x ${Math.round(ww.centreX)}, z ${Math.round(ww.centreZ)}`
+                         return Hm ? PI(mm) : `x ${Math.round(mm.centreX)}, z ${Math.round(mm.centreZ)}`
```

#### 2015. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21734` → after: `L21734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21734) · [Before (L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21734)

```diff
-                         return dw === xw ? `${dw}` : `${dw} to ${xw}`
+                         return Hm === Um ? `${Hm}` : `${Hm} to ${Um}`
```

#### 2016. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21736` → after: `L21736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21736) · [Before (L21736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21736)

```diff
-                       return `x ${sw(xw.map((ww=>Math.round(ww.centreX))))}, z ${sw(xw.map((ww=>Math.round(ww.centreZ))))}`
+                       return `x ${dm(Um.map((mm=>Math.round(mm.centreX))))}, z ${dm(Um.map((mm=>Math.round(mm.centreZ))))}`
```

#### 2017. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21745` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21745) · [Before (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21745)

```diff
-                       }, ow = dw.reduce(((ww, dw) => Kw(dw) < Kw(ww) ? dw : ww));
+                       }, Am = Hm.reduce(((mm, Hm) => xm(Hm) < xm(mm) ? Hm : mm));
```

#### 2018. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21757` → after: `L21757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21757) · [Before (L21757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21757)

```diff
-                           for (const sw of dw) null !== sw.event && sw.words.includes(ww) && xw.set(`${sw.category}\n${aj(sw.event)}`, ww)
+                           for (const dm of Hm) null !== dm.event && dm.words.includes(mm) && Um.set(`${dm.category}\n${tz(dm.event)}`, mm)
```

#### 2019. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21797` → after: `L21797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21797) · [Before (L21797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21797)

```diff
-                         const Cw = 0 === dw.length ? Ww : function(ww, dw, xw, sw) {
+                         const Fm = 0 === Hm.length ? Pm : function(mm, Hm, Um, dm) {
```

#### 2020. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21837` → after: `L21837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21837) · [Before (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21837)

```diff
-                                       Ow = ww.slice(0, Vw) + yw.slice(null !== (mw = null === vw || void 0 === vw ? void 0 : vw[0].length) && void 0 !== mw ? mw : 0);
+                                       Bm = mm.slice(0, sm) + Qm.slice(null !== (am = null === Dm || void 0 === Dm ? void 0 : Dm[0].length) && void 0 !== am ? am : 0);
```

#### 2021. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21842` → after: `L21842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21842) · [Before (L21842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21842)

```diff
-                                         Ww = null === vw || xw ? "" : Kw ? null !== (Dw = vw[1]) && void 0 !== Dw ? Dw : "" : `${null!==(Yw=vw[1])&&void 0!==Yw?Yw:""}, where ${dw.clusterShare}% of \`${dw.event}\` events happen`;
+                                         Pm = null === Dm || Um ? "" : xm ? null !== (km = Dm[1]) && void 0 !== km ? km : "" : `${null!==(Rm=Dm[1])&&void 0!==Rm?Rm:""}, where ${Hm.clusterShare}% of \`${Hm.event}\` events happen`;
```

#### 2022. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21854-L21855` → after: `L21854-L21855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21854-L21855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21854-L21855) · [Before (L21854-L21855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21854-L21855)

```diff
-                                     fw = null !== (Ow = null === Ew || void 0 === Ew ? void 0 : Ew[1]) && void 0 !== Ow ? Ow : null === (Ww = Pj.exec(Pw)) || void 0 === Ww ? void 0 : Ww[1],
-                                     Jw = null !== (Sw = null === (Cw = rj.exec(yw.slice(null !== (Hw = null === Ew || void 0 === Ew ? void 0 : Ew[0].length) && void 0 !== Hw ? Hw : 0))) || void 0 === Cw ? void 0 : Cw[1]) && void 0 !== Sw ? Sw : "",
+                                     cm = null !== (Bm = null === qm || void 0 === qm ? void 0 : qm[1]) && void 0 !== Bm ? Bm : null === (Pm = sz.exec(Km)) || void 0 === Pm ? void 0 : Pm[1],
+                                     Xm = null !== (Lm = null === (Fm = zz.exec(Qm.slice(null !== (hm = null === qm || void 0 === qm ? void 0 : qm[0].length) && void 0 !== hm ? hm : 0))) || void 0 === Fm ? void 0 : Fm[1]) && void 0 !== Lm ? Lm : "",
```

#### 2023. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21860` → after: `L21860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21860) · [Before (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21860)

```diff
-                                       return kj(ww, Vw, Iw + (null !== (dw = null === Ew || void 0 === Ew ? void 0 : Ew[0].length) && void 0 !== dw ? dw : 0), pw, sw)
+                                       return uz(mm, sm, pm + (null !== (Hm = null === qm || void 0 === qm ? void 0 : qm[0].length) && void 0 !== Hm ? Hm : 0), tm, dm)
```

#### 2024. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21894` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21894) · [Before (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21894)

```diff
-                                     to: ` at ${hj(vw,!1)}`,
+                                     to: ` at ${Cz(Dm,!1)}`,
```

#### 2025. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21970` → after: `L21970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21970) · [Before (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21970)

```diff
-                             return null === dw ? null : "-" === ww.text ? -dw : dw
+                             return null === Hm ? null : "-" === mm.text ? -Hm : Hm
```

#### 2026. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21986` → after: `L21986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21986) · [Before (L21986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21986)

```diff
-                             ww = dw ? ww / ow : ww * ow
+                             mm = Hm ? mm / Am : mm * Am
```

#### 2027. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L21997` → after: `L21997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R21997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L21997) · [Before (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L21997)

```diff
-                             ww = dw ? ww - Kw : ww + Kw
+                             mm = Hm ? mm - xm : mm + xm
```

#### 2028. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22002` → after: `L22002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22002) · [Before (L22002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22002)

```diff
-                       return null !== Ow && xw === dw.length && Number.isFinite(Ow) ? Ow : null
+                       return null !== Bm && Um === Hm.length && Number.isFinite(Bm) ? Bm : null
```

#### 2029. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22008` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22008) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22008)

```diff
-                     const ej = `\\b(${YS})\\b`,
+                     const rz = `\\b(${FL})\\b`,
```

#### 2030. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22010-L22011` → after: `L22010-L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22010-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22010-L22011) · [Before (L22010-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22010-L22011)

```diff
-                       Fj = new RegExp(`${ej}${`((?:(?!\\b(?:${YS})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Gj}\\s+to\\s+|${Gj}\\s*(?:\u2192|->)\\s*)${Gj}`, "gi"),
-                       Zj = new RegExp(`${ej}[*_]*\\s+${Gj}\\s+to\\s+${Gj}`, "gi"),
+                       yz = new RegExp(`${rz}${`((?:(?!\\b(?:${FL})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${gz}\\s+to\\s+|${gz}\\s*(?:\u2192|->)\\s*)${gz}`, "gi"),
+                       Ez = new RegExp(`${rz}[*_]*\\s+${gz}\\s+to\\s+${gz}`, "gi"),
```

#### 2031. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22028` → after: `L22028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22028) · [Before (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22028)

```diff
-                         if ((null !== (dw = ww.slice(0, Ww).match(/`/g)) && void 0 !== dw ? dw : []).length % 2 === 1) return Ow;
+                         if ((null !== (Hm = mm.slice(0, Pm).match(/`/g)) && void 0 !== Hm ? Hm : []).length % 2 === 1) return Bm;
```

#### 2032. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22030` → after: `L22030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22030) · [Before (L22030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22030)

```diff
-                         return null === Cw || Cw === Ow ? Ow : (sw++, Cw)
+                         return null === Fm || Fm === Bm ? Bm : (dm++, Fm)
```

#### 2033. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22051` → after: `L22051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22051) · [Before (L22051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22051)

```diff
-                         for (const sw of null !== (xw = null === ww || void 0 === ww ? void 0 : ww.constants) && void 0 !== xw ? xw : []) {
+                         for (const dm of null !== (Um = null === mm || void 0 === mm ? void 0 : mm.constants) && void 0 !== Um ? Um : []) {
```

#### 2034. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22064` → after: `L22064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22064) · [Before (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22064)

```diff
-                             const [xw, sw, Kw, ow, vw, Ow] = ww, Ww = null !== ow && void 0 !== ow ? ow : vw;
+                             const [Um, dm, xm, Am, Dm, Bm] = mm, Pm = null !== Am && void 0 !== Am ? Am : Dm;
```

#### 2035. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22076` → after: `L22076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22076) · [Before (L22076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22076)

```diff
-                               Sw = Bj.test(Ww) ? null !== (sw = xw.get(Ww)) && void 0 !== sw ? sw : null : Rj(vw),
+                               Lm = Wz.test(Pm) ? null !== (dm = Um.get(Pm)) && void 0 !== dm ? dm : null : ez(Dm),
```

#### 2036. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22083` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22083) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22083)

```diff
-                         markdown: 0 === Kw ? ww : ow.join("\n"),
+                         markdown: 0 === xm ? mm : Am.join("\n"),
```

#### 2037. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22099` → after: `L22099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22099) · [Before (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22099)

```diff
-                         return vh(ww) && (null !== (dw = ww.match(/\p{L}/gu)) && void 0 !== dw ? dw : []).length >= 4
+                         return UJ(mm) && (null !== (Hm = mm.match(/\p{L}/gu)) && void 0 !== Hm ? Hm : []).length >= 4
```

#### 2038. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22105` → after: `L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22105) · [Before (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22105)

```diff
-                           return ww.length < Kh ? null : `${ww.replace(/\.+$/,"")}\u2026`
+                           return mm.length < mJ ? null : `${mm.replace(/\.+$/,"")}\u2026`
```

#### 2039. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22110` → after: `L22110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22110) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22110)

```diff
-                         return `${(Kw>xh/2?sw.slice(0,Kw):sw).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                         return `${(xm>Yz/2?dm.slice(0,xm):dm).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2040. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22113` → after: `L22113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22113) · [Before (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22113)

```diff
-                         words: `"${dw}"`,
+                         words: `"${Hm}"`,
```

#### 2041. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22131` → after: `L22131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22131) · [Before (L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22131)

```diff
-                           return null !== (dw = ww.messages) && void 0 !== dw ? dw : ww.playerText.map((ww => ({
+                           return null !== (Hm = mm.messages) && void 0 !== Hm ? Hm : mm.playerText.map((mm => ({
```

#### 2042. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22155` → after: `L22155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22155) · [Before (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22155)

```diff
-                       const Kw = Wh(null !== (dw = ww.messages) && void 0 !== dw ? dw : [], (ww => {
+                       const xm = xJ(null !== (Hm = mm.messages) && void 0 !== Hm ? Hm : [], (mm => {
```

#### 2043. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22159` → after: `L22159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22159) · [Before (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22159)

```diff
-                         return "onPlayerJoin" === (0, lH.j)(dw)
+                         return "onPlayerJoin" === (0, zh.i)(Hm)
```

#### 2044. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22166` → after: `L22166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22166) · [Before (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22166)

```diff
-                       const xw = Wh(null !== (dw = ww.messages) && void 0 !== dw ? dw : [], (ww => {
+                       const Um = xJ(null !== (Hm = mm.messages) && void 0 !== Hm ? Hm : [], (mm => {
```

#### 2045. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22171` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22171) · [Before (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22171)

```diff
-                         return "onPlayerJoin" !== (0, lH.j)(xw) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(dw)
+                         return "onPlayerJoin" !== (0, zh.i)(Um) && /\b(?:you win|won(?!['\u2019]t)|wins|winner|victory|you finished|beat|escaped|survived)\b/i.test(Hm)
```

#### 2046. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22179` → after: `L22179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22179) · [Before (L22179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22179)

```diff
-                       const xw = Wh(null !== (dw = ww.messages) && void 0 !== dw ? dw : [], (ww => {
+                       const Um = xJ(null !== (Hm = mm.messages) && void 0 !== Hm ? Hm : [], (mm => {
```

#### 2047. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22184` → after: `L22184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22184) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22184)

```diff
-                         return Hh.test((0, lH.j)(xw)) || /\b(?:got you|you died|eliminated)\b/i.test(dw)
+                         return BJ.test((0, zh.i)(Um)) || /\b(?:got you|you died|eliminated)\b/i.test(Hm)
```

#### 2048. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22196` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22196) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22196)

```diff
-                             values: (null !== (dw = ww[2]) && void 0 !== dw ? dw : "").split(/,\s*/).filter((ww => "" !== ww.trim()))
+                             values: (null !== (Hm = mm[2]) && void 0 !== Hm ? Hm : "").split(/,\s*/).filter((mm => "" !== mm.trim()))
```

#### 2049. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22200` → after: `L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22200) · [Before (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22200)

```diff
-                       return xw.length > 0 ? xw : ww.events
+                       return Um.length > 0 ? Um : mm.events
```

#### 2050. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22219` → after: `L22219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22219) · [Before (L22219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22219)

```diff
-                           return 0 === xw.length ? null : xw.length < ww.length ? `${xw.join(", ")}, \u2026` : xw.join(", ")
+                           return 0 === Um.length ? null : Um.length < mm.length ? `${Um.join(", ")}, \u2026` : Um.join(", ")
```

#### 2051. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22222` → after: `L22222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22222) · [Before (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22222)

```diff
-                         words: `(${sw})`,
+                         words: `(${dm})`,
```

#### 2052. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22249` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22249) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22249)

```diff
-                         words: `${sw.replace(/(^|\s)([a-z])/g,((ww,dw,xw)=>dw+xw.toUpperCase()))}${/\bboss$/.test(sw)?"":" boss"}`,
+                         words: `${dm.replace(/(^|\s)([a-z])/g,((mm,Hm,Um)=>Hm+Um.toUpperCase()))}${/\bboss$/.test(dm)?"":" boss"}`,
```

#### 2053. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22258` → after: `L22258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22258) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22258)

```diff
-                       Ih = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Vh}?|(?:ROUND|MATCH|GAME)${Vh}|TIME_?LIMIT${Vh}?)$`),
+                       IJ = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${lJ}?|(?:ROUND|MATCH|GAME)${lJ}|TIME_?LIMIT${lJ}?)$`),
```

#### 2054. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22267` → after: `L22267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22267) · [Before (L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22267)

```diff
-                         ow = /MS\b|MILLI/.test(Kw) || /\*\s*1000\b/.test(dw) ? sw / 1e3 : /SEC/.test(Kw) ? sw : /MIN/.test(Kw) ? 60 * sw : null;
+                         Am = /MS\b|MILLI/.test(xm) || /\*\s*1000\b/.test(Hm) ? dm / 1e3 : /SEC/.test(xm) ? dm : /MIN/.test(xm) ? 60 * dm : null;
```

#### 2055. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22269` → after: `L22269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22269) · [Before (L22269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22269)

```diff
-                       if (ow < 60) return `${ow} second${1===ow?"":"s"}`;
+                       if (Am < 60) return `${Am} second${1===Am?"":"s"}`;
```

#### 2056. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22271` → after: `L22271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22271) · [Before (L22271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22271)

```diff
-                       return Number.isInteger(2 * vw) ? `${vw} minute${1===vw?"":"s"}` : null
+                       return Number.isInteger(2 * Dm) ? `${Dm} minute${1===Dm?"":"s"}` : null
```

#### 2057. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22289` → after: `L22289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22289) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22289)

```diff
-                         words: `\`${sw} = ${Kw}\``,
+                         words: `\`${dm} = ${xm}\``,
```

#### 2058. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22333-L22334` → after: `L22333-L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22333-L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22333-L22334) · [Before (L22333-L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22333-L22334)

```diff
-                           bw = `${Hw?"Your":"your"} ${Sw} ${xw.words}`
-                         } else if ("boss" === dw) bw = `${Ww} ${Sw}${xw.words}`;
+                           bm = `${hm?"Your":"your"} ${Lm} ${Um.words}`
+                         } else if ("boss" === Hm) bm = `${Pm} ${Lm}${Um.words}`;
```

#### 2059. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22337` → after: `L22337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22337) · [Before (L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22337)

```diff
-                           const dw = null !== (Kw = xw.length) && void 0 !== Kw ? Kw : null,
+                           const Hm = null !== (xm = Um.length) && void 0 !== xm ? xm : null,
```

#### 2060. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22339-L22342` → after: `L22339-L22342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22339-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22339-L22342) · [Before (L22339-L22342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22339-L22342)

```diff
-                             ow = null !== sw && (0, Bo.h)(ww, new RegExp(`${sw.replace(".","\\.")}(?![\\d.])`), (0, Bo.n)("\\d.")).length > 0;
-                           bw = `${Ww} ${Sw} (${null===dw||ow?xw.words:`${xw.words.slice(0,-1)} // ${dw}\``})`
-                         } else bw = `${Hw?"Your":"your"} ${Sw} (${xw.words})`;
-                         return `${ww.slice(0,vw)}${bw}${ww.slice(Ow)}`
+                             Am = null !== dm && (0, VA.g)(mm, new RegExp(`${dm.replace(".","\\.")}(?![\\d.])`), (0, VA.l)("\\d.")).length > 0;
+                           bm = `${Pm} ${Lm} (${null===Hm||Am?Um.words:`${Um.words.slice(0,-1)} // ${Hm}\``})`
+                         } else bm = `${hm?"Your":"your"} ${Lm} (${Um.words})`;
+                         return `${mm.slice(0,Dm)}${bm}${mm.slice(Bm)}`
```

#### 2061. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22414` → after: `L22414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22414) · [Before (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22414)

```diff
-                       return ww.length > ah ? `${(0,Xo.l)(ww,ah-1).trimEnd()}\u2026` : ww
+                       return mm.length > tJ ? `${(0,EA.q)(mm,tJ-1).trimEnd()}\u2026` : mm
```

#### 2062. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22419-L22420` → after: `L22419-L22420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22419-L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22419-L22420) · [Before (L22419-L22420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22419-L22420)

```diff
-                       const ow = null !== (xw = ww.messages) && void 0 !== xw ? xw : [],
-                         vw = ow.find((ww => "onPlayerJoin" === (0, lH.j)(ww.where))),
+                       const Am = null !== (Um = mm.messages) && void 0 !== Um ? Um : [],
+                         Dm = Am.find((mm => "onPlayerJoin" === (0, zh.i)(mm.where))),
```

#### 2063. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22423` → after: `L22423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22423) · [Before (L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22423)

```diff
-                           return void 0 === ww ? null : null !== (dw = null === (xw = /\bapi\.(\w+)/.exec(ww)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : null
+                           return void 0 === mm ? null : null !== (Hm = null === (Um = /\bapi\.(\w+)/.exec(mm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
```

#### 2064. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22425` → after: `L22425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22425) · [Before (L22425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22425)

```diff
-                       return null !== (sw = null !== (Kw = Ow.find((ww => /\bwelcome\b/i.test(ww.text)))) && void 0 !== Kw ? Kw : Ow[0]) && void 0 !== sw ? sw : null
+                       return null !== (dm = null !== (xm = Bm.find((mm => /\bwelcome\b/i.test(mm.text)))) && void 0 !== xm ? xm : Bm[0]) && void 0 !== dm ? dm : null
```

#### 2065. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22453` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22453) · [Before (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22453)

```diff
-                           Ow = null === vw ? dw : dw.slice(vw[0].length);
+                           Bm = null === Dm ? Hm : Hm.slice(Dm[0].length);
```

#### 2066. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22455` → after: `L22455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22455) · [Before (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22455)

```diff
-                           eh.test(Ow) || !sw.isAddStep(Ow) ? ow.push(dw) : Kw || (ow.push(`${vw[1]}${sw.change}`), Kw = !0);
+                           rJ.test(Bm) || !dm.isAddStep(Bm) ? Am.push(Hm) : xm || (Am.push(`${Dm[1]}${dm.change}`), xm = !0);
```

#### 2067. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22458` → after: `L22458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22458) · [Before (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22458)

```diff
-                         const Ww = (0, Bo.F)(Ow, /\s+(?=[A-Z`"])/g, (0, Bo.z)(".!?")).flatMap((ww => !sw.isAddSentence(ww) || eh.test(ww) ? [ww] : Kw ? [] : (Kw = !0, [sw.change])));
+                         const Pm = (0, VA.x)(Bm, /\s+(?=[A-Z`"])/g, (0, VA.r)(".!?")).flatMap((mm => !dm.isAddSentence(mm) || rJ.test(mm) ? [mm] : xm ? [] : (xm = !0, [dm.change])));
```

#### 2068. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22470` → after: `L22470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22470) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22470)

```diff
-                       ow[Sw] = `${Ot.exec(ow[Sw])[1]}replace the line \`${sw.replacedLine}\``;
+                       Am[Lm] = `${Ul.exec(Am[Lm])[1]}replace the line \`${dm.replacedLine}\``;
```

#### 2069. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22480-L22481` → after: `L22480-L22481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22480-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22480-L22481) · [Before (L22480-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22480-L22481)

```diff
-                           const Ow = (null !== (xw = Cw.get(Kw)) && void 0 !== xw ? xw : 0) + 1;
-                           return Cw.set(Kw, Ow), `${sw[1]}${Ow}${sw[3]}${ww.slice(sw[0].length)}`
+                           const Bm = (null !== (Um = Fm.get(xm)) && void 0 !== Um ? Um : 0) + 1;
+                           return Fm.set(xm, Bm), `${dm[1]}${Bm}${dm[3]}${mm.slice(dm[0].length)}`
```

#### 2070. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22505-L22507` → after: `L22505-L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22505-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22505-L22507) · [Before (L22505-L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22505-L22507)

```diff
-                       wq = new RegExp(`^,?\\s*(?:that|which)\\s+(${gh})(?:s|es)?\\b\\s*`, "i"),
-                       dq = new RegExp(`^,?\\s*(${gh.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                       xq = new RegExp(`^,?\\s*to\\s+(${gh})\\b\\s*`, "i");
+                       GJ = new RegExp(`^,?\\s*(?:that|which)\\s+(${fJ})(?:s|es)?\\b\\s*`, "i"),
+                       wJ = new RegExp(`^,?\\s*(${fJ.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                       YJ = new RegExp(`^,?\\s*to\\s+(${fJ})\\b\\s*`, "i");
```

#### 2071. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22521` → after: `L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22521) · [Before (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22521)

```diff
-                           Kw = null !== (xw = Lh[sw]) && void 0 !== xw ? xw : Lh[`${sw}e`];
+                           xm = null !== (Um = OJ[dm]) && void 0 !== Um ? Um : OJ[`${dm}e`];
```

#### 2072. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22554` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22554) · [Before (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22554)

```diff
-                         Ow = null !== (dw = null === (xw = Ah.exec(vw)) || void 0 === xw ? void 0 : xw[0]) && void 0 !== dw ? dw : "",
+                         Bm = null !== (Hm = null === (Um = jJ.exec(Dm)) || void 0 === Um ? void 0 : Um[0]) && void 0 !== Hm ? Hm : "",
```

#### 2073. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22556` → after: `L22556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22556) · [Before (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22556)

```diff
-                         Sw = null !== (sw = null === (Kw = jh.exec(Ww)) || void 0 === Kw ? void 0 : Kw[0]) && void 0 !== sw ? sw : "";
+                         Lm = null !== (dm = null === (xm = ZJ.exec(Pm)) || void 0 === xm ? void 0 : xm[0]) && void 0 !== dm ? dm : "";
```

#### 2074. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22558` → after: `L22558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22558) · [Before (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22558)

```diff
-                         head: `${ow[0]}${Ow}`,
+                         head: `${Am[0]}${Bm}`,
```

#### 2075. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22569` → after: `L22569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22569) · [Before (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22569)

```diff
-                       if (null === ow || Xh.test(null !== (xw = ow[1]) && void 0 !== xw ? xw : "")) return null;
+                       if (null === Am || VJ.test(null !== (Um = Am[1]) && void 0 !== Um ? Um : "")) return null;
```

#### 2076. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22573` → after: `L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22573) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22573)

```diff
-                       vw = vw.slice(null !== (sw = null === Ow || void 0 === Ow ? void 0 : Ow[0].length) && void 0 !== sw ? sw : 0);
+                       Dm = Dm.slice(null !== (dm = null === Bm || void 0 === Bm ? void 0 : Bm[0].length) && void 0 !== dm ? dm : 0);
```

#### 2077. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22576-L22579` → after: `L22576-L22579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22576-L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22576-L22579) · [Before (L22576-L22579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22576-L22579)

```diff
-                       if (null === Ww) return /\bwelcome\b/i.test(null !== (Sw = ow[1]) && void 0 !== Sw ? Sw : "") ? "drop" : null;
-                       const Cw = "onPlayerJoin" === (0, lH.j)(dw.where) ? Kw.joinStep : "",
-                         Hw = `change your welcome message ("${uh(dw.text)}") so it also ${Ww.verb} ${Ww.after}`;
-                       return `${Kw.head}${Cw}${""===Cw&&/^[A-Z]/.test(Kw.text)?`C${Hw.slice(1)}`:Hw}`
+                       if (null === Pm) return /\bwelcome\b/i.test(null !== (Lm = Am[1]) && void 0 !== Lm ? Lm : "") ? "drop" : null;
+                       const Fm = "onPlayerJoin" === (0, zh.i)(Hm.where) ? xm.joinStep : "",
+                         hm = `change your welcome message ("${oJ(Hm.text)}") so it also ${Pm.verb} ${Pm.after}`;
+                       return `${xm.head}${Fm}${""===Fm&&/^[A-Z]/.test(xm.text)?`C${hm.slice(1)}`:hm}`
```

#### 2078. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22596` → after: `L22596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22596) · [Before (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22596)

```diff
-                       const Ww = (null !== (sw = null !== (Kw = null !== (ow = Ow[1]) && void 0 !== ow ? ow : Ow[2]) && void 0 !== Kw ? Kw : Ow[3]) && void 0 !== sw ? sw : Ow[4]).trim(),
+                       const Pm = (null !== (dm = null !== (xm = null !== (Am = Bm[1]) && void 0 !== Am ? Am : Bm[2]) && void 0 !== xm ? xm : Bm[3]) && void 0 !== dm ? dm : Bm[4]).trim(),
```

#### 2079. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22607` → after: `L22607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22607) · [Before (L22607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22607)

```diff
-                       return null === Hw ? "drop" : `${vw.head}Your shop already has "${Ww}": make it ${Cq[Hw[1].toLowerCase()]}${Cw.slice(Hw[0].length)}`
+                       return null === hm ? "drop" : `${Dm.head}Your shop already has "${Pm}": make it ${Du[hm[1].toLowerCase()]}${Fm.slice(hm[0].length)}`
```

#### 2080. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22618-L22619` → after: `L22618-L22619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22618-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22618-L22619) · [Before (L22618-L22619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22618-L22619)

```diff
-                       const Ww = hh(null !== (xw = null !== (sw = null !== (Kw = Ow[1]) && void 0 !== Kw ? Kw : Ow[2]) && void 0 !== sw ? sw : Ow[3]) && void 0 !== xw ? xw : Ow[4]),
-                         Sw = (null !== (ow = dw.calls) && void 0 !== ow ? ow : []).flatMap((ww => {
+                       const Pm = CJ(null !== (Um = null !== (dm = null !== (xm = Bm[1]) && void 0 !== xm ? xm : Bm[2]) && void 0 !== dm ? dm : Bm[3]) && void 0 !== Um ? Um : Bm[4]),
+                         Lm = (null !== (Am = Hm.calls) && void 0 !== Am ? Am : []).flatMap((mm => {
```

#### 2081. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22621` → after: `L22621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22621) · [Before (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22621)

```diff
-                           return "giveItem" === ww.name && hh(null !== (dw = ww.strings[0]) && void 0 !== dw ? dw : "") === Ww ? [(0, lH.j)(ww.where)] : []
+                           return "giveItem" === mm.name && CJ(null !== (Hm = mm.strings[0]) && void 0 !== Hm ? Hm : "") === Pm ? [(0, zh.i)(mm.where)] : []
```

#### 2082. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22628` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22628) · [Before (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22628)

```diff
-                       return Sw.length > 0 && (0 === Cw.size ? !Hw : [...Cw].every((ww => Sw.includes(ww))))
+                       return Lm.length > 0 && (0 === Fm.size ? !hm : [...Fm].every((mm => Lm.includes(mm))))
```

#### 2083. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22637` → after: `L22637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22637) · [Before (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22637)

```diff
-                       const Ow = (null !== (xw = dw.calls) && void 0 !== xw ? xw : []).filter((ww => ww.strings.some((ww => /leaderboard/i.test(ww)))));
+                       const Bm = (null !== (Um = Hm.calls) && void 0 !== Um ? Um : []).filter((mm => mm.strings.some((mm => /leaderboard/i.test(mm)))));
```

#### 2084. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22641-L22642` → after: `L22641-L22642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22641-L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22641-L22642) · [Before (L22641-L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22641-L22642)

```diff
-                         return /\bkills?\s*:/i.test(null !== (dw = ww.line) && void 0 !== dw ? dw : "")
-                       })) || (null !== (Ww = dw.messages) && void 0 !== Ww ? Ww : []).some((ww => {
+                         return /\bkills?\s*:/i.test(null !== (Hm = mm.line) && void 0 !== Hm ? Hm : "")
+                       })) || (null !== (Pm = Hm.messages) && void 0 !== Pm ? Pm : []).some((mm => {
```

#### 2085. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22651` → after: `L22651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22651) · [Before (L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22651)

```diff
-                         return (null !== (dw = ww.line) && void 0 !== dw ? dw : "").toLowerCase().includes(Sw)
+                         return (null !== (Hm = mm.line) && void 0 !== Hm ? Hm : "").toLowerCase().includes(Lm)
```

#### 2086. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22658` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22658) · [Before (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22658)

```diff
-                       if (null === dw || void 0 === dw || ww.length > Xo.q) return {
+                       if (null === Hm || void 0 === Hm || mm.length > EA.y) return {
```

#### 2087. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22677-L22678` → after: `L22677-L22678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22677-L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22677-L22678) · [Before (L22677-L22678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22677-L22678)

```diff
-                           const Cw = (0, PI.n)(Ow[0], Ww[0].length),
-                             Hw = null === Cw ? null : (0, PI.k)(Ow[0], Ww[0].length),
+                           const Fm = (0, NM.u)(Bm[0], Pm[0].length),
+                             hm = null === Fm ? null : (0, NM.s)(Bm[0], Pm[0].length),
```

#### 2088. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22680` → after: `L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22680) · [Before (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22680)

```diff
-                             mw = null !== Cw && /^\s*;?\s*(?:\/\/.*)?$/.test(bw) ? (0, PI.d)(Cw[Sw], new Map) : null,
+                             am = null !== Fm && /^\s*;?\s*(?:\/\/.*)?$/.test(bm) ? (0, NM.f)(Fm[Lm], new Map) : null,
```

#### 2089. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22684` → after: `L22684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22684) · [Before (L22684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22684)

```diff
-                           if ((0, PI.b)(Dw, Yw.text)) return null;
+                           if ((0, NM.c)(km, Rm.text)) return null;
```

#### 2090. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22688` → after: `L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22688) · [Before (L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22688)

```diff
-                             Vw = Qh.test(`${tw}\n${Mw}`) || "" !== nw && nw === zh(Yw.text),
+                             sm = TJ.test(`${lm}\n${Im}`) || "" !== Nm && Nm === SJ(Rm.text),
```

#### 2091. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22691-L22692` → after: `L22691-L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22691-L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22691-L22692) · [Before (L22691-L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22691-L22692)

```diff
-                           const Nw = Vw ? Dw.trim() : /[.!?]$/.test(Yw.text.trim()) ? `${Yw.text.trim()} ${Iw}` : `${Yw.text.trim()}. ${Iw}`,
-                             Pw = "onPlayerJoin" === (0, lH.j)(Yw.where),
+                           const Mm = sm ? km.trim() : /[.!?]$/.test(Rm.text.trim()) ? `${Rm.text.trim()} ${pm}` : `${Rm.text.trim()}. ${pm}`,
+                             Km = "onPlayerJoin" === (0, zh.i)(Rm.where),
```

#### 2092. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22695-L22696` → after: `L22695-L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22695-L22696) · [Before (L22695-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22695-L22696)

```diff
-                             fw = `${Yw.line.slice(0,yw.start)}${(0,Xo.S)(Nw,yw.quote)}${Yw.line.slice(yw.end)}`,
-                             Jw = `Change your welcome message ("${uh(Yw.text)}") to "${Nw}".`,
+                             cm = `${Rm.line.slice(0,Qm.start)}${(0,EA._)(Mm,Qm.quote)}${Rm.line.slice(Qm.end)}`,
+                             Xm = `Change your welcome message ("${oJ(Rm.text)}") to "${Mm}".`,
```

#### 2093. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22704` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22704) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22704)

```diff
-                             newCode: [`${Ew}${fw}`],
+                             newCode: [`${qm}${cm}`],
```

#### 2094. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22727` → after: `L22727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22727) · [Before (L22727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22727)

```diff
-                         if (cW.test(ww) && (bw = !bw), !bw && /^##\s/.test(ww) && (Cw = nw, Hw = /track|measure/i.test(ww)), null !== Ow && nw === Ow.start) Sw.set(Cw, (null !== (Yw = Sw.get(Cw)) && void 0 !== Yw ? Yw : 0) + 1);
+                         if (bP.test(mm) && (bm = !bm), !bm && /^##\s/.test(mm) && (Fm = Nm, hm = /track|measure/i.test(mm)), null !== Bm && Nm === Bm.start) Lm.set(Fm, (null !== (Rm = Lm.get(Fm)) && void 0 !== Rm ? Rm : 0) + 1);
```

#### 2095. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22733` → after: `L22733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22733) · [Before (L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22733)

```diff
-                         if (Sw.set(Cw, (null !== (mw = Sw.get(Cw)) && void 0 !== mw ? mw : 0) + 1), null !== Ow && nw > Ow.start && nw < Ow.end && /^\s*\d+[.)]/.test(ww)) {
+                         if (Lm.set(Fm, (null !== (am = Lm.get(Fm)) && void 0 !== am ? am : 0) + 1), null !== Bm && Nm > Bm.start && Nm < Bm.end && /^\s*\d+[.)]/.test(mm)) {
```

#### 2096. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22740-L22741` → after: `L22740-L22741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22740-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22740-L22741) · [Before (L22740-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22740-L22741)

```diff
-                           Vw = null !== (Dw = null !== ow && void 0 !== ow ? ow : tw) && void 0 !== Dw ? Dw : null === Mw ? null : "drop",
-                           Iw = null !== ow ? "drop" === ow ? "welcomeDropped" : "welcomeIdea" : null !== tw ? "drop" === tw ? "shopDropped" : "shopItem" : null !== Mw && void 0 !== Mw ? Mw : "givenDropped";
+                           sm = null !== (km = null !== Am && void 0 !== Am ? Am : lm) && void 0 !== km ? km : null === Im ? null : "drop",
+                           pm = null !== Am ? "drop" === Am ? "welcomeDropped" : "welcomeIdea" : null !== lm ? "drop" === lm ? "shopDropped" : "shopItem" : null !== Im && void 0 !== Im ? Im : "givenDropped";
```

#### 2097. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22753` → after: `L22753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22753) · [Before (L22753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22753)

```diff
-                         if ("drop" === nw.to) tw.set(nw.section, (null !== (Mw = tw.get(nw.section)) && void 0 !== Mw ? Mw : 0) + 1)
+                         if ("drop" === Nm.to) lm.set(Nm.section, (null !== (Im = lm.get(Nm.section)) && void 0 !== Im ? Im : 0) + 1)
```

#### 2098. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22805-L22806` → after: `L22805-L22806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22805-L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22805-L22806) · [Before (L22805-L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22805-L22806)

```diff
-                       const xw = (0, Xo.h)(dw);
-                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${xw}(?![\\p{L}\\p{N}])`, "iu").test(ww)
+                       const Um = (0, EA.j)(Hm);
+                       return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Um}(?![\\p{L}\\p{N}])`, "iu").test(mm)
```

#### 2099. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22819-L22820` → after: `L22819-L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22819-L22820) · [Before (L22819-L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22819-L22820)

```diff
-                           for (const [vw] of(0, Bo.h)(ww, /\/[a-z][\w-]*/gi, (0, Bo.n)("\\w/"))) sw.push(vw);
-                         const Kw = (null !== (xw = dw.calls) && void 0 !== xw ? xw : []).flatMap((ww => /^createShopItem/.test(ww.name) && void 0 !== ww.strings[0] ? [ww.strings[0]] : [])),
+                           for (const [Dm] of(0, VA.g)(mm, /\/[a-z][\w-]*/gi, (0, VA.l)("\\w/"))) dm.push(Dm);
+                         const xm = (null !== (Um = Hm.calls) && void 0 !== Um ? Um : []).flatMap((mm => /^createShopItem/.test(mm.name) && void 0 !== mm.strings[0] ? [mm.strings[0]] : [])),
```

#### 2100. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22834` → after: `L22834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22834) · [Before (L22834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22834)

```diff
-                       return ww.length > Nq ? `${ww.slice(0,Nq-1).trimEnd()}\u2026` : ww
+                       return mm.length > Nu ? `${mm.slice(0,Nu-1).trimEnd()}\u2026` : mm
```

#### 2101. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22838` → after: `L22838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22838) · [Before (L22838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22838)

```diff
-                       return /[.!?]$/.test(ww.trim()) ? ww.trim() : `${ww.trim()}.`
+                       return /[.!?]$/.test(mm.trim()) ? mm.trim() : `${mm.trim()}.`
```

#### 2102. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22851-L22853` → after: `L22851-L22853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22851-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22851-L22853) · [Before (L22851-L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22851-L22853)

```diff
-                             vw = ow[1][0] === ow[1][0].toUpperCase() ? `${sw[0].toUpperCase()}${sw.slice(1)}` : sw,
-                             Ow = `${null!==(xw=ow[2])&&void 0!==xw?xw:""}${ow[3]}`;
-                           return `${ww.slice(0,ow.index)}${vw} "${dw}" to your ${Ow}${ww.slice(ow.index+ow[0].length)}`
+                             Dm = Am[1][0] === Am[1][0].toUpperCase() ? `${dm[0].toUpperCase()}${dm.slice(1)}` : dm,
+                             Bm = `${null!==(Um=Am[2])&&void 0!==Um?Um:""}${Am[3]}`;
+                           return `${mm.slice(0,Am.index)}${Dm} "${Hm}" to your ${Bm}${mm.slice(Am.index+Am[0].length)}`
```

#### 2103. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22872-L22873` → after: `L22872-L22873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22872-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22872-L22873) · [Before (L22872-L22873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22872-L22873)

```diff
-                       const Cw = (0, PI.n)(Ow[0], Ww[0].length),
-                         Hw = null === Cw ? null : (0, PI.k)(Ow[0], Ww[0].length),
+                       const Fm = (0, NM.u)(Bm[0], Pm[0].length),
+                         hm = null === Fm ? null : (0, NM.s)(Bm[0], Pm[0].length),
```

#### 2104. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22875` → after: `L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22875) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22875)

```diff
-                         mw = null !== Cw && /^\s*;?\s*(?:\/\/.*)?$/.test(bw) ? (0, PI.d)(Cw[Sw], new Map) : null,
+                         am = null !== Fm && /^\s*;?\s*(?:\/\/.*)?$/.test(bm) ? (0, NM.f)(Fm[Lm], new Map) : null,
```

#### 2105. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22880` → after: `L22880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22880) · [Before (L22880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22880)

```diff
-                         const Ow = (null !== (sw = dw.messages) && void 0 !== sw ? sw : []).filter((ww => void 0 !== ww.line && null !== Uq(ww.line, ww.text) && !ww.text.includes("\u2026"))),
+                         const Bm = (null !== (dm = Hm.messages) && void 0 !== dm ? dm : []).filter((mm => void 0 !== mm.line && null !== vu(mm.line, mm.text) && !mm.text.includes("\u2026"))),
```

#### 2106. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22885` → after: `L22885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22885) · [Before (L22885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22885)

```diff
-                           return null !== (Sw = Ow.find((dw => dw.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ww))) && void 0 !== Sw ? Sw : null
+                           return null !== (Lm = Bm.find((Hm => Hm.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === mm))) && void 0 !== Lm ? Lm : null
```

#### 2107. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22889` → after: `L22889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22889) · [Before (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22889)

```diff
-                         const Hw = Ow.filter((ww => (0, lH.j)(ww.where) === Cw && new RegExp(`\\bapi\\.${xw}\\s*\\(`).test(ww.line))),
+                         const hm = Bm.filter((mm => (0, zh.i)(mm.where) === Fm && new RegExp(`\\bapi\\.${Um}\\s*\\(`).test(mm.line))),
```

#### 2108. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22897` → after: `L22897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22897) · [Before (L22897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22897)

```diff
-                       if (0 === Vw.length || !yq.test(`${Mw}\n${nw}`)) return null;
+                       if (0 === sm.length || !pu.test(`${Im}\n${Nm}`)) return null;
```

#### 2109. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22899` → after: `L22899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22899) · [Before (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22899)

```diff
-                       if ("" === Iw || (0, PI.b)(Iw, tw.text)) return null;
+                       if ("" === pm || (0, NM.c)(pm, lm.text)) return null;
```

#### 2110. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22902` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22902) · [Before (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22902)

```diff
-                           if (null === xw) return `${jq(ww)} ${jq(dw)}`;
+                           if (null === Um) return `${Zu(mm)} ${Zu(Hm)}`;
```

#### 2111. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22904` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22904) · [Before (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22904)

```diff
-                           return "" === sw ? `${xw[1]} ${jq(dw)}` : `${xw[1]} ${jq(dw)} ${sw}`
+                           return "" === dm ? `${Um[1]} ${Zu(Hm)}` : `${Um[1]} ${Zu(Hm)} ${dm}`
```

#### 2112. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22908-L22909` → after: `L22908-L22909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22908-L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22908-L22909) · [Before (L22908-L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22908-L22909)

```diff
-                         Ew = `${tw.line.slice(0,Pw.start)}${(0,Xo.S)(Nw,Pw.quote)}${tw.line.slice(Pw.end)}`,
-                         fw = `Change your ${/\bwelcome\b/i.test(tw.text)?`welcome message ("${Aq(tw.text)}")`:`"${Aq(tw.text)}" message in ${(0,lH.j)(tw.where)}`} so it also says "${Iw}".`,
+                         qm = `${lm.line.slice(0,Km.start)}${(0,EA._)(Mm,Km.quote)}${lm.line.slice(Km.end)}`,
+                         cm = `Change your ${/\bwelcome\b/i.test(lm.text)?`welcome message ("${ju(lm.text)}")`:`"${ju(lm.text)}" message in ${(0,zh.i)(lm.where)}`} so it also says "${pm}".`,
```

#### 2113. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22918` → after: `L22918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22918) · [Before (L22918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22918)

```diff
-                         newCode: [`${yw}${Ew}`],
+                         newCode: [`${Qm}${qm}`],
```

#### 2114. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22926` → after: `L22926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22926) · [Before (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22926)

```diff
-                         null !== dw && null !== sw && (ww[Tw] = `${dw[0]}${sw[1]}${fw}`)
+                         null !== Hm && null !== dm && (mm[jm] = `${Hm[0]}${dm[1]}${cm}`)
```

#### 2115. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22944` → after: `L22944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22944) · [Before (L22944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22944)

```diff
-                       const [, Kw, ow, vw, Ow, Ww] = sw, Sw = (null !== (xw = dw.messages) && void 0 !== xw ? xw : []).find((ww => Tq(ww.text) === Tq(Ow)));
+                       const [, xm, Am, Dm, Bm, Pm] = dm, Lm = (null !== (Um = Hm.messages) && void 0 !== Um ? Um : []).find((mm => cu(mm.text) === cu(Bm)));
```

#### 2116. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22947` → after: `L22947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22947) · [Before (L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22947)

```diff
-                       if (0 === Cw.length || (0, PI.b)(vw, Sw.text)) return null;
+                       if (0 === Fm.length || (0, NM.c)(Dm, Lm.text)) return null;
```

#### 2117. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22949` → after: `L22949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22949) · [Before (L22949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22949)

```diff
-                         to: `${Kw}${ow}hange your "${Ow}" message in ${(0,lH.j)(Sw.where)} so it also says "${vw}"${Ww}`,
+                         to: `${xm}${Am}hange your "${Bm}" message in ${(0,zh.i)(Lm.where)} so it also says "${Dm}"${Pm}`,
```

#### 2118. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22955` → after: `L22955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22955) · [Before (L22955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22955)

```diff
-                       Qq = new RegExp(`\\b(?:the|your)\\s+(${[...lq,...kq].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                       Tu = new RegExp(`\\b(?:the|your)\\s+(${[...Ju,...uu].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L22984` → after: `L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R22984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L22984) · [Before (L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L22984)

```diff
-                       const sw = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.messageOrders) && void 0 !== xw ? xw : [];
+                       const dm = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.messageOrders) && void 0 !== Um ? Um : [];
```

#### 2120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23052` → after: `L23052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23052) · [Before (L23052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23052)

```diff
-                       return `(?:\\b${ww}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ww}s?\\b)`
+                       return `(?:\\b${mm}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${mm}s?\\b)`
```

#### 2121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23074` → after: `L23074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23074) · [Before (L23074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23074)

```diff
-                         for (const dw of (0, Bo.h)(ww[Kw], xw, sw)) {
+                         for (const Hm of (0, VA.g)(mm[xm], Um, dm)) {
```

#### 2122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23090` → after: `L23090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23090) · [Before (L23090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23090)

```diff
-                       return "final" === ww ? "final\\s+wave" : (0, Xo.h)(ww)
+                       return "final" === mm ? "final\\s+wave" : (0, EA.j)(mm)
```

#### 2123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23097-L23100` → after: `L23097-L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23097-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23097-L23100) · [Before (L23097-L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23097-L23100)

```diff
-                         vw = `[\\w'\u2019-]+${ow}`,
-                         Ow = `(?:['\u2019]s)?${ow}(?:${vw}){0,${wu}}?`,
-                         Ww = new RegExp(`(?:^|[^\\w-])${sw}(?![\\w-])${Ow}${Kw}|${Kw}${Ow}(?:${vw})?${sw}(?![\\w-])`, "i");
-                       return (0, Xo.n)(ww).some((ww => Ww.test(ww)))
+                         Dm = `[\\w'\u2019-]+${Am}`,
+                         Bm = `(?:['\u2019]s)?${Am}(?:${Dm}){0,${Gu}}?`,
+                         Pm = new RegExp(`(?:^|[^\\w-])${dm}(?![\\w-])${Bm}${xm}|${xm}${Bm}(?:${Dm})?${dm}(?![\\w-])`, "i");
+                       return (0, EA.u)(mm).some((mm => Pm.test(mm)))
```

#### 2124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23104-L23105` → after: `L23104-L23105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23104-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23104-L23105) · [Before (L23104-L23105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23104-L23105)

```diff
-                       const xw = new RegExp(`\\b(${dw})\\s+\\d+`, "i").exec(ww);
-                       return null === xw ? dw : xw[1]
+                       const Um = new RegExp(`\\b(${Hm})\\s+\\d+`, "i").exec(mm);
+                       return null === Um ? Hm : Um[1]
```

#### 2125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23110` → after: `L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23110) · [Before (L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23110)

```diff
-                       return (null !== (dw = null === ww || void 0 === ww ? void 0 : ww.ordinals) && void 0 !== dw ? dw : []).filter((ww => /^[a-z]{3,20}$/.test(ww.thing)))
+                       return (null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.ordinals) && void 0 !== Hm ? Hm : []).filter((mm => /^[a-z]{3,20}$/.test(mm.thing)))
```

#### 2126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23128` → after: `L23128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23128) · [Before (L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23128)

```diff
-                         const dw = `${Ww.unit}\n${Ww.n}`;
+                         const Hm = `${Pm.unit}\n${Pm.n}`;
```

#### 2127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23131-L23133` → after: `L23131-L23133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23131-L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23131-L23133) · [Before (L23131-L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23131-L23133)

```diff
-                           Sw = new RegExp(`(?:^|[^\\w-])${Lq}\\s+(?:the|your)\\s+${Bq}$`, "i"),
-                           Cw = new RegExp(`${sw}(?![\\w-])`, "gi"),
-                           Hw = "final" === Ww.thing ? ` (${Ou(ww,Ww.unit)} ${Ww.n})` : ` ${"round"===Ww.unit?"in":"on"} ${Ou(ww,Ww.unit)} ${Ww.n}`,
+                           Lm = new RegExp(`(?:^|[^\\w-])${Ou}\\s+(?:the|your)\\s+${Wu}$`, "i"),
+                           Fm = new RegExp(`${dm}(?![\\w-])`, "gi"),
+                           hm = "final" === Pm.thing ? ` (${dT(mm,Pm.unit)} ${Pm.n})` : ` ${"round"===Pm.unit?"in":"on"} ${dT(mm,Pm.unit)} ${Pm.n}`,
```

#### 2128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23135-L23136` → after: `L23135-L23136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23135-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23135-L23136) · [Before (L23135-L23136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23135-L23136)

```diff
-                           mw = new RegExp(`(?:^|[^\\d.,])${Ww.n}(?!\\d|[.,]\\d)`),
-                           Dw = Ku(Kw, ow, Cw, (0, Bo.n)("\\w-"));
+                           am = new RegExp(`(?:^|[^\\d.,])${Pm.n}(?!\\d|[.,]\\d)`),
+                           km = mT(xm, Am, Fm, (0, VA.l)("\\w-"));
```

#### 2129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23143` → after: `L23143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23143) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23143)

```diff
-                         xw.has(Yw) || !Sw.test(nw.slice(0, tw)) || /^(?:['\u2019]s\b|-)/.test(nw.slice(Vw)) || mw.test(nw.slice(Iw, Nw)) || bw.test(nw.slice(Vw, Nw)) || !gq.test(nw.slice(Vw)) || (Kw[Yw] = `${nw.slice(0,Vw)}${Hw}${nw.slice(Vw)}`, vw.push({
+                         Um.has(Rm) || !Lm.test(Nm.slice(0, lm)) || /^(?:['\u2019]s\b|-)/.test(Nm.slice(sm)) || am.test(Nm.slice(pm, Mm)) || bm.test(Nm.slice(sm, Mm)) || !fu.test(Nm.slice(sm)) || (xm[Rm] = `${Nm.slice(0,sm)}${hm}${Nm.slice(sm)}`, Dm.push({
```

#### 2130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23145` → after: `L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23145) · [Before (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23145)

```diff
-                           text: `${nw.slice(tw,Vw)}${Hw}`
+                           text: `${Nm.slice(lm,sm)}${hm}`
```

#### 2131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23149` → after: `L23149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23149) · [Before (L23149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23149)

```diff
-                         markdown: 0 === vw.length ? ww : Kw.join("\n"),
+                         markdown: 0 === Dm.length ? mm : xm.join("\n"),
```

#### 2132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23188` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23188) · [Before (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23188)

```diff
-                         sections: ww.sections.map(((ww, dw) => Cw[dw + 1] === ww.markdown ? ww : {
+                         sections: mm.sections.map(((mm, Hm) => Fm[Hm + 1] === mm.markdown ? mm : {
```

#### 2133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23198` → after: `L23198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23198) · [Before (L23198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23198)

```diff
-                         Kw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.ordinals) && void 0 !== xw ? xw : [],
+                         xm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.ordinals) && void 0 !== Um ? Um : [],
```

#### 2134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23204` → after: `L23204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23204) · [Before (L23204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23204)

```diff
-                           return `${dw}\n${xw}`
+                           return `${Hm}\n${Um}`
```

#### 2135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23218` → after: `L23218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23218) · [Before (L23218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23218)

```diff
-                         })).filter((ww => "final" !== ww)), Cw = Sw.includes("boss") ? "boss" : null !== (vw = Sw[0]) && void 0 !== vw ? vw : null;
+                         })).filter((mm => "final" !== mm)), Fm = Lm.includes("boss") ? "boss" : null !== (Dm = Lm[0]) && void 0 !== Dm ? Dm : null;
```

#### 2136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23227` → after: `L23227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23227) · [Before (L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23227)

```diff
-                           const xw = Ww ? `${dw("your last")} ${ww}, ${dw("with the")} ${Cw}` : `${dw("your")} ${Cw} ${ww}`;
+                           const Um = Pm ? `${Hm("your last")} ${mm}, ${Hm("with the")} ${Fm}` : `${Hm("your")} ${Fm} ${mm}`;
```

#### 2137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23233-L23234` → after: `L23233-L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23233-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23233-L23234) · [Before (L23233-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23233-L23234)

```diff
-                           paren: `${dw("your last")} ${ww}`,
-                           inline: `${dw("your last")} ${ww}`
+                           paren: `${Hm("your last")} ${mm}`,
+                           inline: `${Hm("your last")} ${mm}`
```

#### 2138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23242-L23243` → after: `L23242-L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23242-L23243) · [Before (L23242-L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23242-L23243)

```diff
-                       return 0 === dw.size ? [...ww] : ww.map((ww => "string" !== typeof ww ? ww : ww.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ww, sw, Kw, ow) => {
-                         const vw = `${sw.toLowerCase()}\n${Kw}`,
+                       return 0 === Hm.size ? [...mm] : mm.map((mm => "string" !== typeof mm ? mm : mm.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((mm, dm, xm, Am) => {
+                         const Dm = `${dm.toLowerCase()}\n${xm}`,
```

#### 2139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23245` → after: `L23245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23245) · [Before (L23245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23245)

```diff
-                         return void 0 === Ow || xw.has(vw) || null !== ow && void 0 !== ow && ow.includes("\u2192") ? ww : (xw.add(vw), void 0 === ow ? `${sw} ${Kw} (${Ow.paren})` : `${sw} ${Kw}, ${Ow.inline}${ow}`)
+                         return void 0 === Bm || Um.has(Dm) || null !== Am && void 0 !== Am && Am.includes("\u2192") ? mm : (Um.add(Dm), void 0 === Am ? `${dm} ${xm} (${Bm.paren})` : `${dm} ${xm}, ${Bm.inline}${Am}`)
```

#### 2140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23280` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23280) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23280)

```diff
-                         keep: (0, Bo.j)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                         keep: (0, VA.k)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23340-L23341` → after: `L23340-L23341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23340-L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23340-L23341) · [Before (L23340-L23341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23340-L23341)

```diff
-                       const xw = (0, Xo.h)(dw);
-                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${xw}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${xw}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ww.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                       const Um = (0, EA.j)(Hm);
+                       return new RegExp(`\\b(?:from|is|currently|now)\\s+${Um}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Um}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(mm.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23346` → after: `L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23346) · [Before (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23346)

```diff
-                       return new RegExp(`(?:^|\\W)${(0,Xo.h)(dw)}(?![\\w])`).test(ww)
+                       return new RegExp(`(?:^|\\W)${(0,EA.j)(Hm)}(?![\\w])`).test(mm)
```

#### 2143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23382` → after: `L23382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23382) · [Before (L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23382)

```diff
-                         } = Sw[0], bw = Cw.split(".").pop(), mw = /(?:ms|millis?)$/i.test(bw) || /\*\s*1000$/.test(Hw) ? Ph(/ms$/i.test(bw) ? bw : `${bw}_MS`, Hw.trim()) : null, Dw = null === mw ? null : /^[\d.]+/.exec(mw)[0];
+                         } = Lm[0], bm = Fm.split(".").pop(), am = /(?:ms|millis?)$/i.test(bm) || /\*\s*1000$/.test(hm) ? sJ(/ms$/i.test(bm) ? bm : `${bm}_MS`, hm.trim()) : null, km = null === am ? null : /^[\d.]+/.exec(am)[0];
```

#### 2144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23393` → after: `L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23393) · [Before (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23393)

```diff
-                             return `${ww} (\`${Cw}${ow?"":` = ${Hw.trim()}${null===mw?"":` // ${mw}`}`}\`)`
+                             return `${mm} (\`${Fm}${Am?"":` = ${hm.trim()}${null===am?"":` // ${am}`}`}\`)`
```

#### 2145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23404` → after: `L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23404) · [Before (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23404)

```diff
-                         const sw = null !== (xw = ww.calls) && void 0 !== xw ? xw : null;
+                         const dm = null !== (Um = mm.calls) && void 0 !== Um ? Um : null;
```

#### 2146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23476` → after: `L23476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23476) · [Before (L23476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23476)

```diff
-                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ww}\\b(?!\\s*-)`, "i"),
+                           phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${mm}\\b(?!\\s*-)`, "i"),
```

#### 2147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23486` → after: `L23486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23486) · [Before (L23486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23486)

```diff
-                             return [/^[A-Z]/.test(sw) ? `${Sw[0].toUpperCase()}${Sw.slice(1)}` : Sw, ...Kw, ow].join(" ")
+                             return [/^[A-Z]/.test(dm) ? `${Lm[0].toUpperCase()}${Lm.slice(1)}` : Lm, ...xm, Am].join(" ")
```

#### 2148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23508` → after: `L23508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23508) · [Before (L23508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23508)

```diff
-                           return [`\`${dw}\``, `${dw}:`, `"${dw}"`, `${dw} event`]
+                           return [`\`${Hm}\``, `${Hm}:`, `"${Hm}"`, `${Hm} event`]
```

#### 2149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23516` → after: `L23516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23516) · [Before (L23516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23516)

```diff
-                         rewrite: ww => `${ww} (logged as \`${vw}\`)`
+                         rewrite: mm => `${mm} (logged as \`${Dm}\`)`
```

#### 2150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23524` → after: `L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23524) · [Before (L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23524)

```diff
-                         rewrite: ww => `${ww} (logged as \`${Ow}\`)`
+                         rewrite: mm => `${mm} (logged as \`${Bm}\`)`
```

#### 2151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23544` → after: `L23544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23544) · [Before (L23544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23544)

```diff
-                             return dw.includes(sw) ? `${xw} (logged as \`${ww}: ${sw}\`)` : null
+                             return Hm.includes(dm) ? `${Um} (logged as \`${mm}: ${dm}\`)` : null
```

#### 2152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23553` → after: `L23553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23553) · [Before (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23553)

```diff
-                       for (const sw of (0, Bo.h)(ww, new RegExp(dw.phrase.source, "gi"), dw.keep)) {
+                       for (const dm of (0, VA.g)(mm, new RegExp(Hm.phrase.source, "gi"), Hm.keep)) {
```

#### 2153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23562` → after: `L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23562) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23562)

```diff
-                         if (null !== Ow && Ow !== sw[0]) return `${ww.slice(0,Kw)}${Ow}${ww.slice(ow)}`
+                         if (null !== Bm && Bm !== dm[0]) return `${mm.slice(0,xm)}${Bm}${mm.slice(Am)}`
```

#### 2154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23613-L23617` → after: `L23613-L23617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23613-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23613-L23617) · [Before (L23613-L23617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23613-L23617)

```diff
-                       iu = new RegExp(String.raw`(${Uu})\s*,\s*(${Uu})\s*,\s*(${Uu})(?![\w.])`, "g"),
-                       au = (0, Bo.n)("\\w."),
-                       Au = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Uu}|x)(\s*,\s*)(${Uu}|y)(\s*,\s*)(${Uu}|z)(\s*\]?\s*\))`, "g"),
-                       ju = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Uu}|x)(\s*,\s*)(${Uu}|y)(\s*,\s*)(${Uu}|z)(\s*\]?\s*,)`, "g"),
-                       hu = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Uu})\s*,\s*(${Uu})\s*,\s*(${Uu})\s*\]`),
+                       XT = new RegExp(String.raw`(${vT})\s*,\s*(${vT})\s*,\s*(${vT})(?![\w.])`, "g"),
+                       tT = (0, VA.l)("\\w."),
+                       jT = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${vT}|x)(\s*,\s*)(${vT}|y)(\s*,\s*)(${vT}|z)(\s*\]?\s*\))`, "g"),
+                       ZT = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${vT}|x)(\s*,\s*)(${vT}|y)(\s*,\s*)(${vT}|z)(\s*\]?\s*,)`, "g"),
+                       CT = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${vT})\s*,\s*(${vT})\s*,\s*(${vT})\s*\]`),
```

#### 2155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23649` → after: `L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23649) · [Before (L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23649)

```diff
-                             const ow = null !== (Kw = xw.get(ww)) && void 0 !== Kw ? Kw : new Map;
+                             const Am = null !== (xm = Um.get(mm)) && void 0 !== xm ? xm : new Map;
```

#### 2156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23664` → after: `L23664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23664) · [Before (L23664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23664)

```diff
-                           for (const ow of [...ww.callbacks, ...null !== (xw = ww.functions) && void 0 !== xw ? xw : []]) {
+                           for (const Am of [...mm.callbacks, ...null !== (Um = mm.functions) && void 0 !== Um ? Um : []]) {
```

#### 2157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23687` → after: `L23687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23687) · [Before (L23687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23687)

```diff
-                             of [...null !== (sw = ww.messages) && void 0 !== sw ? sw : [], ...null !== (Kw = ww.calls) && void 0 !== Kw ? Kw : []]) {
+                             of [...null !== (dm = mm.messages) && void 0 !== dm ? dm : [], ...null !== (xm = mm.calls) && void 0 !== xm ? xm : []]) {
```

#### 2158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23696` → after: `L23696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23696) · [Before (L23696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23696)

```diff
-                             text: `${ow.name} = ${ow.value}`,
+                             text: `${Am.name} = ${Am.value}`,
```

#### 2159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23706` → after: `L23706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23706) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23706)

```diff
-                         for (const sw of (0, Bo.h)(Kw, iu, au)) dw.add(Fu([sw[1], sw[2], sw[3]]));
+                         for (const dm of (0, VA.g)(xm, XT, tT)) Hm.add(yT([dm[1], dm[2], dm[3]]));
```

#### 2160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23712` → after: `L23712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23712) · [Before (L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23712)

```diff
-                             test: `${null!==vw&&void 0!==vw?vw:""} ${Kw.slice(0,ww.index)}`,
+                             test: `${null!==Dm&&void 0!==Dm?Dm:""} ${xm.slice(0,mm.index)}`,
```

#### 2161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23716` → after: `L23716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23716) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23716)

```diff
-                             test: `${null!==vw&&void 0!==vw?vw:""} ${xw[1]}`,
+                             test: `${null!==Dm&&void 0!==Dm?Dm:""} ${Um[1]}`,
```

#### 2162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23722` → after: `L23722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23722) · [Before (L23722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23722)

```diff
-                         sw(Sw ? Gu(Ww.test, !1) : null !== Cw && void 0 !== Cw ? Cw : Gu(ow, !1), Ww.position, ow)
+                         dm(Lm ? gT(Pm.test, !1) : null !== Fm && void 0 !== Fm ? Fm : gT(Am, !1), Pm.position, Am)
```

#### 2163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23740-L23742` → after: `L23740-L23742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23740-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23740-L23742) · [Before (L23740-L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23740-L23742)

```diff
-                             if (null === ww || "" === ww[1] || !new RegExp(`^${Uu}$`).test(vw)) continue;
-                             const Ow = null !== (sw = dw.get(ww[1])) && void 0 !== sw ? sw : {};
-                             Ow[ww[2].toLowerCase()] = vw, dw.set(ww[1], Ow), xw.set(ww[1], [...null !== (Kw = xw.get(ww[1])) && void 0 !== Kw ? Kw : [], ow])
+                             if (null === mm || "" === mm[1] || !new RegExp(`^${vT}$`).test(Dm)) continue;
+                             const Bm = null !== (dm = Hm.get(mm[1])) && void 0 !== dm ? dm : {};
+                             Bm[mm[2].toLowerCase()] = Dm, Hm.set(mm[1], Bm), Um.set(mm[1], [...null !== (xm = Um.get(mm[1])) && void 0 !== xm ? xm : [], Am])
```

#### 2164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23775-L23777` → after: `L23775-L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23775-L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23775-L23777) · [Before (L23775-L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23775-L23777)

```diff
-                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ww}\b|\{[^}]*\b${ww}\b|${ww}\b)|\(([^()]*\b)?${ww}\b[^()]*\)\s*=>`).test(dw)) return !0;
-                       const Ww = new Set(null !== (Kw = xw.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Kw ? Kw : []),
-                         Sw = [...null !== (ow = sw.messages) && void 0 !== ow ? ow : [], ...null !== (vw = sw.calls) && void 0 !== vw ? vw : []].flatMap((ww => {
+                       if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${mm}\b|\{[^}]*\b${mm}\b|${mm}\b)|\(([^()]*\b)?${mm}\b[^()]*\)\s*=>`).test(Hm)) return !0;
+                       const Pm = new Set(null !== (xm = Um.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== xm ? xm : []),
+                         Lm = [...null !== (Am = dm.messages) && void 0 !== Am ? Am : [], ...null !== (Dm = dm.calls) && void 0 !== Dm ? Dm : []].flatMap((mm => {
```

#### 2165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23784` → after: `L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23784) · [Before (L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23784)

```diff
-                       return [...sw.callbacks, ...null !== (Ow = sw.functions) && void 0 !== Ow ? Ow : []].some((dw => {
+                       return [...dm.callbacks, ...null !== (Bm = dm.functions) && void 0 !== Bm ? Bm : []].some((Hm => {
```

#### 2166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23786` → after: `L23786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23786) · [Before (L23786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23786)

```diff
-                         return (Ww.has(dw.name) || Sw.includes(dw.name)) && ((null !== (xw = dw.params) && void 0 !== xw ? xw : []).includes(ww) || (null !== (sw = null === (Kw = dw.body) || void 0 === Kw ? void 0 : Kw.locals) && void 0 !== sw ? sw : []).includes(ww))
+                         return (Pm.has(Hm.name) || Lm.includes(Hm.name)) && ((null !== (Um = Hm.params) && void 0 !== Um ? Um : []).includes(mm) || (null !== (dm = null === (xm = Hm.body) || void 0 === xm ? void 0 : xm.locals) && void 0 !== dm ? dm : []).includes(mm))
```

#### 2167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23814` → after: `L23814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23814) · [Before (L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23814)

```diff
-                         const xw = [...ww.matchAll(new RegExp(String.raw`\b${Ij}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ww => {
+                         const Um = [...mm.matchAll(new RegExp(String.raw`\b${Iz}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((mm => {
```

#### 2168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23842)

```diff
-                       for (const Mw of null !== (Dw = null === Kw || void 0 === Kw ? void 0 : Kw.codeLines) && void 0 !== Dw ? Dw : []) {
+                       for (const Im of null !== (km = null === xm || void 0 === xm ? void 0 : xm.codeLines) && void 0 !== km ? km : []) {
```

#### 2169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23844` → after: `L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23844) · [Before (L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23844)

```diff
-                         for (const ww of (0, Bo.h)(Mw, iu, au)) Ow.add(Fu([ww[1], ww[2], ww[3]]))
+                         for (const mm of (0, VA.g)(Im, XT, tT)) Bm.add(yT([mm[1], mm[2], mm[3]]))
```

#### 2170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23863-L23866` → after: `L23863-L23866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23863-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23863-L23866) · [Before (L23863-L23866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23863-L23866)

```diff
-                       const Kw = new RegExp(String.raw`\bthe\s+(?:${sw.join("|")})\b`, "gi");
-                       return ww.replace(dw ? eu : zu, (ww => ww.replace(Kw, (ww => {
-                         const dw = `the ${xw}`;
-                         return ww === ww.toUpperCase() ? dw.toUpperCase() : /^The/.test(ww) ? `T${dw.slice(1)}` : dw
+                       const xm = new RegExp(String.raw`\bthe\s+(?:${dm.join("|")})\b`, "gi");
+                       return mm.replace(Hm ? rT : ST, (mm => mm.replace(xm, (mm => {
+                         const Hm = `the ${Um}`;
+                         return mm === mm.toUpperCase() ? Hm.toUpperCase() : /^The/.test(mm) ? `T${Hm.slice(1)}` : Hm
```

#### 2171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23900` → after: `L23900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23900) · [Before (L23900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23900)

```diff
-                         Yw = gu(bw.code, null !== (Kw = bw.where) && void 0 !== Kw ? Kw : "", mw, dw, xw, sw, ow);
+                         Rm = fT(bm.code, null !== (xm = bm.where) && void 0 !== xm ? xm : "", am, Hm, Um, dm, Am);
```

#### 2172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23906` → after: `L23906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23906) · [Before (L23906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23906)

```diff
-                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(dw=arguments.length<=2?void 0:arguments[2])&&void 0!==dw?dw:""}${xw}${arguments.length<=4?void 0:arguments[4]}${sw}${arguments.length<=6?void 0:arguments[6]}${Kw}${arguments.length<=8?void 0:arg … [truncated]
+                           return `${arguments.length<=1?void 0:arguments[1]}${null!==(Hm=arguments.length<=2?void 0:arguments[2])&&void 0!==Hm?Hm:""}${Um}${arguments.length<=4?void 0:arguments[4]}${dm}${arguments.length<=6?void 0:arguments[6]}${xm}${arguments.length<=8?void 0:arg … [truncated]
```

#### 2173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23927` → after: `L23927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23927) · [Before (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23927)

```diff
-                         const ww = [...dw.playerText, ...(null !== (Mw = dw.messages) && void 0 !== Mw ? Mw : []).map((ww => {
+                         const mm = [...Hm.playerText, ...(null !== (Im = Hm.messages) && void 0 !== Im ? Im : []).map((mm => {
```

#### 2174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23932-L23933` → after: `L23932-L23933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23932-L23933) · [Before (L23932-L23933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23932-L23933)

```diff
-                           })), null !== (nw = null === xw || void 0 === xw ? void 0 : xw.gameText) && void 0 !== nw ? nw : ""].join("\n"),
-                           sw = ["exit", "finish line", "finish"].filter((dw => !new RegExp(`\\b${dw.split(" ")[0]}`, "i").test(ww)));
+                           })), null !== (Nm = null === Um || void 0 === Um ? void 0 : Um.gameText) && void 0 !== Nm ? Nm : ""].join("\n"),
+                           dm = ["exit", "finish line", "finish"].filter((Hm => !new RegExp(`\\b${Hm.split(" ")[0]}`, "i").test(mm)));
```

#### 2175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23943` → after: `L23943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23943) · [Before (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23943)

```diff
-                       return 0 === Dw.length ? vw : {
+                       return 0 === km.length ? Dm : {
```

#### 2176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23948` → after: `L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23948) · [Before (L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23948)

```diff
-                     const xr = (0, Bo.n)("\\w");
+                     const YT = (0, VA.l)("\\w");
```

#### 2177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23964-L23968` → after: `L23964-L23968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23964-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23964-L23968) · [Before (L23964-L23968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23964-L23968)

```diff
-                         Ow = null !== vw && vw.length >= 3 && !/^-?\d+$/.test(vw) ? vw : null,
-                         Ww = [...new Set([ww, Kw, ...null === Ow ? [] : [Ow, Ow.replace(/_/g, " ")]])].sort(((ww, dw) => dw.length - ww.length)).map(Xo.h),
-                         Sw = null !== (dw = null === (xw = /(?:^|\s|:)(-?\d+)$/.exec(ww)) || void 0 === xw ? void 0 : xw[1]) && void 0 !== dw ? dw : null,
-                         Cw = null === Sw ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,Xo.h)(Sw)}(?![\\w]|\\.\\d)`,
-                         Hw = `(${Ww.join("|")})(?![\\w])${Cw}`,
+                         Bm = null !== Dm && Dm.length >= 3 && !/^-?\d+$/.test(Dm) ? Dm : null,
+                         Pm = [...new Set([mm, xm, ...null === Bm ? [] : [Bm, Bm.replace(/_/g, " ")]])].sort(((mm, Hm) => Hm.length - mm.length)).map(EA.j),
+                         Lm = null !== (Hm = null === (Um = /(?:^|\s|:)(-?\d+)$/.exec(mm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null,
+                         Fm = null === Lm ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,EA.j)(Lm)}(?![\\w]|\\.\\d)`,
+                         hm = `(${Pm.join("|")})(?![\\w])${Fm}`,
```

#### 2178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L23973-L23975` → after: `L23973-L23975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R23973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L23973-L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L23973-L23975) · [Before (L23973-L23975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L23973-L23975)

```diff
-                           parts: (0, Xo.A)(ww),
-                           atStart: new RegExp(`^(?:${Hw})`, "i"),
-                           anywhere: new RegExp(`(?:${Hw})`, "gi")
+                           parts: (0, EA.J)(mm),
+                           atStart: new RegExp(`^(?:${hm})`, "i"),
+                           anywhere: new RegExp(`(?:${hm})`, "gi")
```

#### 2179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24008` → after: `L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24008) · [Before (L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24008)

```diff
-                       for (const xw of (0, Bo.h)(ww, dw.anywhere, xr)) {
+                       for (const Um of (0, VA.g)(mm, Hm.anywhere, YT)) {
```

#### 2180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24029` → after: `L24029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24029) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24029)

```diff
-                       return [ww, ...dw.flowSteps].some((dw => dw.from === ww.from && (0, Xo.A)(dw.to).some((ww => or.test(ww)))))
+                       return [mm, ...Hm.flowSteps].some((Hm => Hm.from === mm.from && (0, EA.J)(Hm.to).some((mm => He.test(mm)))))
```

#### 2181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24038` → after: `L24038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24038) · [Before (L24038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24038)

```diff
-                       for (const xw of (0, Bo.h)(ww, Dr, (0, Bo.n)("\\w.,"))) {
+                       for (const Um of (0, VA.g)(mm, Fe, (0, VA.l)("\\w.,"))) {
```

#### 2182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24075` → after: `L24075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24075) · [Before (L24075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24075)

```diff
-                       }(dw, ww)))))) && void 0 !== Kw ? Kw : null : 1 === xw.length && Ir.test(dw) ? xw[0] : null
+                       }(Hm, mm)))))) && void 0 !== xm ? xm : null : 1 === Um.length && Ie.test(Hm) ? Um[0] : null
```

#### 2183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24108` → after: `L24108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24108) · [Before (L24108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24108)

```diff
-                       return null !== dw.word && null !== ww.number && Wr(dw.word, ww) ? `${dw.word} ${ww.number}` : dw.isValue && null !== ww.value ? ww.value : ww.plain
+                       return null !== Hm.word && null !== mm.number && xe(Hm.word, mm) ? `${Hm.word} ${mm.number}` : Hm.isValue && null !== mm.value ? mm.value : mm.plain
```

#### 2184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24121` → after: `L24121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24121) · [Before (L24121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24121)

```diff
-                       const vw = null === dw.to.number ? null : new RegExp(`^${(0,Xo.h)(dw.to.number)}(?![\\w]|\\.\\d)`).exec(Kw);
+                       const Dm = null === Hm.to.number ? null : new RegExp(`^${(0,EA.j)(Hm.to.number)}(?![\\w]|\\.\\d)`).exec(xm);
```

#### 2185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24175` → after: `L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24175) · [Before (L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24175)

```diff
-                           aw = null !== (Ww = null !== (Sw = Nr(iw, Iw, Uw)) && void 0 !== Sw ? Sw : Nr(iw, Iw, qr(Uw, Jw))) && void 0 !== Ww ? Ww : pw && 1 === Uw.length && 0 === Mr(iw).length ? Uw[0] : null;
+                           nm = null !== (Pm = null !== (Lm = Ne(Cm, pm, Zm)) && void 0 !== Lm ? Lm : Ne(Cm, pm, ne(Zm, Xm))) && void 0 !== Pm ? Pm : tm && 1 === Zm.length && 0 === ke(Cm).length ? Zm[0] : null;
```

#### 2186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24185-L24186` → after: `L24185-L24186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24185-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24185-L24186) · [Before (L24185-L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24185-L24186)

```diff
-                         })), hw = ar(ir(null === Dw || void 0 === Dw ? void 0 : Dw.toLowerCase(), Yw, tw), sw), qw = nw + mw.indexOf(tw) - (null !== (Cw = null === Pw || void 0 === Pw || null === (Hw = Pw[1]) || void 0 === Hw ? void 0 : Hw.length) && void 0 !== Cw ? Cw : 0);
-                         let uw = `${hw} `,
+                         })), Jm = te(Xe(null === km || void 0 === km ? void 0 : km.toLowerCase(), Rm, lm), dm), um = Nm + am.indexOf(lm) - (null !== (Fm = null === Km || void 0 === Km || null === (hm = Km[1]) || void 0 === hm ? void 0 : hm.length) && void 0 !== Fm ? Fm : 0);
+                         let Tm = `${Jm} `,
```

#### 2187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24189` → after: `L24189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24189) · [Before (L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24189)

```diff
-                         if (null !== jw) uw = `${hw} ${jw.text} after ${fw.slice(0,Aw.length)}`, rw = Vw + Ew.length + Aw.length + jw.length, lw = rw;
+                         if (null !== zm) Tm = `${Jm} ${zm.text} after ${cm.slice(0,om.length)}`, em = sm + qm.length + om.length + zm.length, Sm = em;
```

#### 2188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24196)

```diff
-                             uw = `${hw} ${dw.slice(xw[0].length,xw[0].length+sw.length)} after ${ww}`, rw = Vw + ww.length + xw[0].length + sw.length, lw = rw
+                             Tm = `${Jm} ${Hm.slice(Um[0].length,Um[0].length+dm.length)} after ${mm}`, em = sm + mm.length + Um[0].length + dm.length, Sm = em
```

#### 2189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24199` → after: `L24199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24199) · [Before (L24199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24199)

```diff
-                             uw = `${hw} ${/^[a-z][a-z_]*$/.test(ww)&&new RegExp(`\\bthe\\s+${(0,Xo.h)(ww)}\\b`,"i").test(iw)?"the ":""}${ww} after `, rw = Vw
+                             Tm = `${Jm} ${/^[a-z][a-z_]*$/.test(mm)&&new RegExp(`\\bthe\\s+${(0,EA.j)(mm)}\\b`,"i").test(Cm)?"the ":""}${mm} after `, em = sm
```

#### 2190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24225` → after: `L24225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24225) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24225)

```diff
-                             Pw = null === Vw ? Nr(tw, nw, Iw) : null !== (Ww = dw.find((ww => Nw.some((dw => Vr(dw, ww)))))) && void 0 !== Ww ? Ww : null;
+                             Km = null === sm ? Ne(lm, Nm, pm) : null !== (Pm = Hm.find((mm => Mm.some((Hm => le(Hm, mm)))))) && void 0 !== Pm ? Pm : null;
```

#### 2191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24228-L24230` → after: `L24228-L24230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24228-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24228-L24230) · [Before (L24228-L24230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24228-L24230)

```diff
-                             Ew = /[_:]/.test(Pw.to.plain) ? `\`${Pw.step.to}\`` : Pw.to.plain,
-                             fw = `${ar(ir(void 0,void 0,mw),sw)} ${null===yw?Ew:Ar(Pw.to,yw)}`,
-                             Jw = Dw - (null !== (Sw = null === Vw || void 0 === Vw || null === (Cw = Vw[1]) || void 0 === Cw ? void 0 : Cw.length) && void 0 !== Sw ? Sw : 0);
+                             qm = /[_:]/.test(Km.to.plain) ? `\`${Km.step.to}\`` : Km.to.plain,
+                             cm = `${te(Xe(void 0,void 0,am),dm)} ${null===Qm?qm:je(Km.to,Qm)}`,
+                             Xm = km - (null !== (Lm = null === sm || void 0 === sm || null === (Fm = sm[1]) || void 0 === Fm ? void 0 : Fm.length) && void 0 !== Lm ? Lm : 0);
```

#### 2192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24242` → after: `L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24242) · [Before (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24242)

```diff
-                         const xw = (0, Bo.h)(ww, dw.from.anywhere, xr).at(-1);
+                         const Um = (0, VA.g)(mm, Hm.from.anywhere, YT).at(-1);
```

#### 2193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24267` → after: `L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24267) · [Before (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24267)

```diff
-                             Hw = kr.test((0, Bo.B)((0, Bo.B)(Ww, Kw.to.anywhere, xr, sr), Kw.from.anywhere, xr, sr));
+                             hm = ue.test((0, VA.t)((0, VA.t)(Pm, xm.to.anywhere, YT, iT), xm.from.anywhere, YT, iT));
```

#### 2194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24292` → after: `L24292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24292) · [Before (L24292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24292)

```diff
-                       const dw = (0, Xo.l)(ww, er - 1),
+                       const Hm = (0, EA.q)(mm, re - 1),
```

#### 2195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24294` → after: `L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24294) · [Before (L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24294)

```diff
-                       return `${(xw>er/2?dw.slice(0,xw):dw).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                       return `${(Um>re/2?Hm.slice(0,Um):Hm).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24318` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24318) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24318)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Zr}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Ee}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wa … [truncated]
```

#### 2197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24330` → after: `L24330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24330) · [Before (L24330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24330)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Fr}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Zr}(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${ye}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Ee}(?!\w)\s*`, "i"),
```

#### 2198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24342` → after: `L24342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24342) · [Before (L24342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24342)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fr}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Fr}dies?)(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ye}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${ye}dies?)(?!\w)\s*`, "i"),
```

#### 2199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24355` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24355) · [Before (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24355)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Fr}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${ye}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24367` → after: `L24367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24367) · [Before (L24367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24367)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fr}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ye}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24379` → after: `L24379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24379) · [Before (L24379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24379)

```diff
-                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fr}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                       ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ye}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24388-L24389` → after: `L24388-L24389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24388-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24388-L24389) · [Before (L24388-L24389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24388-L24389)

```diff
-                       const dw = (0, lH.n)(ww);
-                       return /[|&?=<>!,]/.test(dw) ? `(${dw})` : dw
+                       const Hm = (0, zh.o)(mm);
+                       return /[|&?=<>!,]/.test(Hm) ? `(${Hm})` : Hm
```

#### 2203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24394-L24395` → after: `L24394-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24394-L24395) · [Before (L24394-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24394-L24395)

```diff
-                       const ow = (0, lH.n)(ww);
-                       return null !== (dw = null !== (xw = null === (sw = /^(.+)\.toString\(\)$/.exec(ow)) || void 0 === sw ? void 0 : sw[1]) && void 0 !== xw ? xw : null === (Kw = /^String\((.+)\)$/.exec(ow)) || void 0 === Kw ? void 0 : Kw[1]) && void 0 !== dw ? dw : ww
+                       const Am = (0, zh.o)(mm);
+                       return null !== (Hm = null !== (Um = null === (dm = /^(.+)\.toString\(\)$/.exec(Am)) || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : null === (xm = /^String\((.+)\)$/.exec(Am)) || void 0 === xm ? void 0 : xm[1]) && void 0 !== Hm ? Hm : mm
```

#### 2204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24399` → after: `L24399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24399) · [Before (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24399)

```diff
-                       return (0, lH.n)(ww).replace(/\s+/g, "")
+                       return (0, zh.o)(mm).replace(/\s+/g, "")
```

#### 2205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24405` → after: `L24405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24405) · [Before (L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24405)

```diff
-                         return "literal" in xw && new RegExp(String.raw`\b${dw}\s*[:#]?\s*$`, "i").test(xw.literal) && void 0 !== Kw && "code" in Kw
+                         return "literal" in Um && new RegExp(String.raw`\b${Hm}\s*[:#]?\s*$`, "i").test(Um.literal) && void 0 !== xm && "code" in xm
```

#### 2206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24430` → after: `L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24430) · [Before (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24430)

```diff
-                       if (vh(Kw) && /\p{L}{2}/u.test(Kw)) return `"${Xr(Kw)}"`;
+                       if (UJ(xm) && /\p{L}{2}/u.test(xm)) return `"${Ve(xm)}"`;
```

#### 2207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24434` → after: `L24434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24434) · [Before (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24434)

```diff
-                       }(ow) ? `\`${ow}\`` : null
+                       }(Am) ? `\`${Am}\`` : null
```

#### 2208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24439` → after: `L24439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24439) · [Before (L24439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24439)

```diff
-                       const Kw = (null !== (sw = ww.messages) && void 0 !== sw ? sw : []).filter((ww => dw.isMessage(ww) && (null === xw || Br(ww.where).includes(xw)))),
+                       const xm = (null !== (dm = mm.messages) && void 0 !== dm ? dm : []).filter((mm => Hm.isMessage(mm) && (null === Um || We(mm.where).includes(Um)))),
```

#### 2209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24444` → after: `L24444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24444) · [Before (L24444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24444)

```diff
-                             ow = null === Kw ? null : (0, PI.n)(sw, Kw[0].length);
+                             Am = null === xm ? null : (0, NM.u)(dm, xm[0].length);
```

#### 2210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24461` → after: `L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24461) · [Before (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24461)

```diff
-                                       '"' === vw || "'" === vw ? sw = vw : "([{".includes(vw) ? xw++ : ")]}".includes(vw) ? xw-- : "+" === vw && 0 === xw && (dw.push(ww.slice(Kw, ow).trim()), Kw = ow + 1)
+                                       '"' === Dm || "'" === Dm ? dm = Dm : "([{".includes(Dm) ? Um++ : ")]}".includes(Dm) ? Um-- : "+" === Dm && 0 === Um && (Hm.push(mm.slice(xm, Am).trim()), xm = Am + 1)
```

#### 2211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24464` → after: `L24464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24464) · [Before (L24464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24464)

```diff
-                                   return dw.push(ww.slice(Kw).trim()), dw.every((ww => "" !== ww)) ? dw : null
+                                   return Hm.push(mm.slice(xm).trim()), Hm.every((mm => "" !== mm)) ? Hm : null
```

#### 2212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24472-L24473` → after: `L24472-L24473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24472-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24472-L24473) · [Before (L24472-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24472-L24473)

```diff
-                                 }))) && void 0 !== dw ? dw : null
-                               }(null !== (xw = null === sw || void 0 === sw ? void 0 : sw[1]) && void 0 !== xw ? xw : dw);
+                                 }))) && void 0 !== Hm ? Hm : null
+                               }(null !== (Um = null === dm || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : Hm);
```

#### 2213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24485` → after: `L24485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24485) · [Before (L24485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24485)

```diff
-                           } = vw[0], Cw = sw.indexOf(Ow, Kw[0].length), Hw = null !== (dw = null === (xw = /["']/.exec(Ow)) || void 0 === xw ? void 0 : xw[0]) && void 0 !== dw ? dw : '"';
+                           } = Dm[0], Fm = dm.indexOf(Bm, xm[0].length), hm = null !== (Hm = null === (Um = /["']/.exec(Bm)) || void 0 === Um ? void 0 : Um[0]) && void 0 !== Hm ? Hm : '"';
```

#### 2214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24504` → after: `L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24504) · [Before (L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24504)

```diff
-                       return new Set([...ww.callbacks, ...null !== (dw = ww.functions) && void 0 !== dw ? dw : []].map((ww => {
+                       return new Set([...mm.callbacks, ...null !== (Hm = mm.functions) && void 0 !== Hm ? Hm : []].map((mm => {
```

#### 2215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24519` → after: `L24519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24519) · [Before (L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24519)

```diff
-                       if (null === sw || null === Kw || Xh.test(null !== (xw = Kw[1]) && void 0 !== xw ? xw : "") || Cl.test(sw.text)) return null;
+                       if (null === dm || null === xm || VJ.test(null !== (Um = xm[1]) && void 0 !== Um ? Um : "") || DS.test(dm.text)) return null;
```

#### 2216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24534` → after: `L24534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24534) · [Before (L24534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24534)

```diff
-                           const Kw = null !== (dw = null === (xw = ww.ideaPlace) || void 0 === xw ? void 0 : xw.exec(vw)) && void 0 !== dw ? dw : null;
+                           const xm = null !== (Hm = null === (Um = mm.ideaPlace) || void 0 === Um ? void 0 : Um.exec(Dm)) && void 0 !== Hm ? Hm : null;
```

#### 2217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24537` → after: `L24537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24537) · [Before (L24537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24537)

```diff
-                             number: null !== (sw = Kw[1]) && void 0 !== sw ? sw : null,
+                             number: null !== (dm = xm[1]) && void 0 !== dm ? dm : null,
```

#### 2218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24555-L24557` → after: `L24555-L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24555-L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24555-L24557) · [Before (L24555-L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24555-L24557)

```diff
-                       const Yw = null === bw ? "" : `at ${Hw.numberWord} ${bw} `,
-                         tw = `hange your ${Hw.noun} message (${Dw}) so ${Yw}it also ${Sw.verb} ${Sw.after}`;
-                       return `${sw.head}${/^[A-Z]/.test(sw.text)?"C":"c"}${tw}`
+                       const Rm = null === bm ? "" : `at ${hm.numberWord} ${bm} `,
+                         lm = `hange your ${hm.noun} message (${km}) so ${Rm}it also ${Lm.verb} ${Lm.after}`;
+                       return `${dm.head}${/^[A-Z]/.test(dm.text)?"C":"c"}${lm}`
```

#### 2219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24592` → after: `L24592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24592) · [Before (L24592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24592)

```diff
-                             vw = null === ow ? null : (0, PI.n)(Kw, ow[0].length),
+                             Dm = null === Am ? null : (0, NM.u)(xm, Am[0].length),
```

#### 2220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24610` → after: `L24610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24610) · [Before (L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24610)

```diff
-                             Sw = (0, PI.d)(vw[bl[ow[3]]], new Map),
+                             Lm = (0, NM.f)(Dm[PS[Am[3]]], new Map),
```

#### 2221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24617` → after: `L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24617) · [Before (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24617)

```diff
-                             player: "broadcastMessage" === ow[3] ? null : null !== (dw = vw[0]) && void 0 !== dw ? dw : null,
+                             player: "broadcastMessage" === Am[3] ? null : null !== (Hm = Dm[0]) && void 0 !== Hm ? Hm : null,
```

#### 2222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24619` → after: `L24619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24619) · [Before (L24619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24619)

```diff
-                             condition: null !== (xw = ow[2]) && void 0 !== xw ? xw : null,
+                             condition: null !== (Um = Am[2]) && void 0 !== Um ? Um : null,
```

#### 2223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24628-L24629` → after: `L24628-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24628-L24629) · [Before (L24628-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24628-L24629)

```diff
-                           const sw = null === ww.mention ? "join" === ww.kind && "onPlayerJoin" === Yw : ww.mention.test(tw),
-                             Kw = (null !== (xw = dw.messages) && void 0 !== xw ? xw : []).filter((dw => ww.isMessage(dw) && Br(dw.where).includes(Yw)));
+                           const dm = null === mm.mention ? "join" === mm.kind && "onPlayerJoin" === Rm : mm.mention.test(lm),
+                             xm = (null !== (Um = Hm.messages) && void 0 !== Um ? Um : []).filter((Hm => mm.isMessage(Hm) && We(Hm.where).includes(Rm)));
```

#### 2224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24647-L24648` → after: `L24647-L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24647-L24648) · [Before (L24647-L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24647-L24648)

```diff
-                           return void 0 === ow || "broadcastMessage" === ow === (null === ww.player) && (null === ww.player || (0, PI.m)(ww.player, dw.line, xw, sw))
-                         }(Dw, Iw.read, Br(Iw.message.where)[0], dw) || (0, PI.b)(Dw.words, Iw.message.text)) return null;
+                           return void 0 === Am || "broadcastMessage" === Am === (null === mm.player) && (null === mm.player || (0, NM.t)(mm.player, Hm.line, Um, dm))
+                         }(km, pm.read, We(pm.message.where)[0], Hm) || (0, NM.c)(km.words, pm.message.text)) return null;
```

#### 2225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24653-L24654` → after: `L24653-L24654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24653-L24654) · [Before (L24653-L24654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24653-L24654)

```diff
-                         fw = null !== Vw.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Vw.numberWord}s?\b`, "i").test(tw),
-                         Jw = null === Vw.numberWord || fw ? new Set : new Set((0, Xo.n)(tw).filter((ww => !/\d\s*%/.test(ww))).flatMap((ww => [...ww.matchAll(new RegExp(String.raw`\b${Vw.numberWord}\s*:?\s*(\d{1,3})\b${Zr}`, "gi"))].map((ww => ww[1])))));
+                         cm = null !== sm.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${sm.numberWord}s?\b`, "i").test(lm),
+                         Xm = null === sm.numberWord || cm ? new Set : new Set((0, EA.u)(lm).filter((mm => !/\d\s*%/.test(mm))).flatMap((mm => [...mm.matchAll(new RegExp(String.raw`\b${sm.numberWord}\s*:?\s*(\d{1,3})\b${Ee}`, "gi"))].map((mm => mm[1])))));
```

#### 2226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24656` → after: `L24656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24656) · [Before (L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24656)

```diff
-                       const pw = null !== (xw = null === Ew || void 0 === Ew ? void 0 : Ew[2]) && void 0 !== xw ? xw : 1 === Jw.size ? [...Jw][0] : null;
+                       const tm = null !== (Um = null === qm || void 0 === qm ? void 0 : qm[2]) && void 0 !== Um ? Um : 1 === Xm.size ? [...Xm][0] : null;
```

#### 2227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24665` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24665) · [Before (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24665)

```diff
-                       })) && Yl.test(ww), Aw = null !== (sw = Vw.mention) && void 0 !== sw ? sw : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                       })) && hS.test(mm), om = null !== (dm = sm.mention) && void 0 !== dm ? dm : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24669-L24671` → after: `L24669-L24671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24669-L24671) · [Before (L24669-L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24669-L24671)

```diff
-                             xw = null === dw ? ww : ww.slice(dw[0].length),
-                             sw = (null === dw ? (0, Bo.F)(xw, /\s+(?=[A-Z`"])/g, (0, Bo.z)(".!?")) : [xw]).some((ww => {
-                               const dw = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ww) ? `${jw} ${ww}` : ww;
+                             Um = null === Hm ? mm : mm.slice(Hm[0].length),
+                             dm = (null === Hm ? (0, VA.x)(Um, /\s+(?=[A-Z`"])/g, (0, VA.r)(".!?")) : [Um]).some((mm => {
+                               const Hm = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(mm) ? `${zm} ${mm}` : mm;
```

#### 2229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24685` → after: `L24685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24685) · [Before (L24685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24685)

```diff
-                               literal: `${sw}${/[.!?]$/.test(sw)||""===sw?" ":". "}${dw}`
+                               literal: `${dm}${/[.!?]$/.test(dm)||""===dm?" ":". "}${Hm}`
```

#### 2230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24689` → after: `L24689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24689) · [Before (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24689)

```diff
-                             literal: `. ${dw}`
+                             literal: `. ${Hm}`
```

#### 2231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24700` → after: `L24700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24700) · [Before (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24700)

```diff
-                           return xw.map((ww => "literal" in ww ? (0, Xo.S)(ww.literal, dw) : ww.code)).join(" + ")
+                           return Um.map((mm => "literal" in mm ? (0, EA._)(mm.literal, Hm) : mm.code)).join(" + ")
```

#### 2232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24702-L24703` → after: `L24702-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24702-L24703) · [Before (L24702-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24702-L24703)

```diff
-                         lw = `${Uw.line.slice(0,Uw.start)}${Uw.isList?`[${rw}]`:rw}${Uw.line.slice(Uw.end)}`,
-                         kw = null === pw ? mw.map((ww => ww === Dw.line ? `${Dw.indent}${lw}` : ww)) : [`${Dw.indent}if (${null!==(Kw=null===(ow=Dw.condition)||void 0===ow?void 0:ow.trim())&&void 0!==Kw?Kw:`${wl(dl(yw))} === ${pw}`}) ${lw}`, `${Dw.indent}else ${Uw.line}`],
+                         Sm = `${Zm.line.slice(0,Zm.start)}${Zm.isList?`[${em}]`:em}${Zm.line.slice(Zm.end)}`,
+                         rm = null === tm ? am.map((mm => mm === km.line ? `${km.indent}${Sm}` : mm)) : [`${km.indent}if (${null!==(xm=null===(Am=km.condition)||void 0===Am?void 0:Am.trim())&&void 0!==xm?xm:`${Ge(we(Qm))} === ${tm}`}) ${Sm}`, `${km.indent}else ${Zm.line}`],
```

#### 2233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24705` → after: `L24705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24705) · [Before (L24705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24705)

```diff
-                         Rw = hw ? `Change your ${Vw.noun} message (${Tw}) to "${Dw.words}"${Qw}` : `Change your ${Vw.noun} message (${Tw}) so ${null===pw?"":`at ${Vw.numberWord} ${pw} `}it also says "${Dw.words}"${Qw}`,
+                         ym = Jm ? `Change your ${sm.noun} message (${jm}) to "${km.words}"${gm}` : `Change your ${sm.noun} message (${jm}) so ${null===tm?"":`at ${sm.numberWord} ${tm} `}it also says "${km.words}"${gm}`,
```

#### 2234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24724` → after: `L24724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24724) · [Before (L24724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24724)

```diff
-                       const sw = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.messages) && void 0 !== xw ? xw : [];
+                       const dm = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.messages) && void 0 !== Um ? Um : [];
```

#### 2235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24749)

```diff
-                         return Il(null !== Kw && void 0 !== Kw ? Kw : ow, void 0 === vw ? Ww ? "players coming back" : "keeping players" : Ww ? "how many players come back" : "how many players stay")
+                         return IS(null !== xm && void 0 !== xm ? xm : Am, void 0 === Dm ? Pm ? "players coming back" : "keeping players" : Pm ? "how many players come back" : "how many players stay")
```

#### 2236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24763-L24764` → after: `L24763-L24764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24763-L24764) · [Before (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24763-L24764)

```diff
-                           const Kw = null !== (xw = ww.match(El)) && void 0 !== xw ? xw : [],
-                             ow = null !== (sw = dw.match(El)) && void 0 !== sw ? sw : [],
+                           const xm = null !== (Um = mm.match(MS)) && void 0 !== Um ? Um : [],
+                             Am = null !== (dm = Hm.match(MS)) && void 0 !== dm ? dm : [],
```

#### 2237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24777` → after: `L24777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24777) · [Before (L24777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24777)

```diff
-                           return "" === Ww ? Ow : [...Ow, Ww]
+                           return "" === Pm ? Bm : [...Bm, Pm]
```

#### 2238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24798` → after: `L24798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24798) · [Before (L24798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24798)

```diff
-                           sw = (0, TS.d)(ww.constants),
+                           dm = (0, qL.b)(mm.constants),
```

#### 2239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24802` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24802) · [Before (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24802)

```diff
-                           Kw.set(Cw.name, (null !== (ow = Kw.get(Cw.name)) && void 0 !== ow ? ow : 0) + 1)
+                           xm.set(Fm.name, (null !== (Am = xm.get(Fm.name)) && void 0 !== Am ? Am : 0) + 1)
```

#### 2240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24807` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24807) · [Before (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24807)

```diff
-                           const ww = (0, TS.v)(Cw.value),
+                           const mm = (0, qL.t)(Fm.value),
```

#### 2241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24809-L24811` → after: `L24809-L24811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24809-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24809-L24811) · [Before (L24809-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24809-L24811)

```diff
-                             Hw = (0, Xo.u)(Cw.name),
-                             bw = null !== (vw = Cw.usedIn) && void 0 !== vw ? vw : "",
-                             mw = void 0 === ow ? null : null !== (Ow = vC(ow)) && void 0 !== Ow ? Ow : null;
+                             hm = (0, EA.C)(Fm.name),
+                             bm = null !== (Dm = Fm.usedIn) && void 0 !== Dm ? Dm : "",
+                             am = void 0 === Am ? null : null !== (Bm = HF(Am)) && void 0 !== Bm ? Bm : null;
```

#### 2242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24818)

```diff
-                             value: null !== (Ww = null === ow || void 0 === ow ? void 0 : ow.value) && void 0 !== Ww ? Ww : ww,
+                             value: null !== (Pm = null === Am || void 0 === Am ? void 0 : Am.value) && void 0 !== Pm ? Pm : mm,
```

#### 2243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24820` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24820) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24820)

```diff
-                             codeKind: null === Yw ? mw : null,
+                             codeKind: null === Rm ? am : null,
```

#### 2244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24822` → after: `L24822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24822) · [Before (L24822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24822)

```diff
-                             hazard: null !== (Sw = null === Yw || void 0 === Yw ? void 0 : Yw.hazard) && void 0 !== Sw ? Sw : null,
+                             hazard: null !== (Lm = null === Rm || void 0 === Rm ? void 0 : Rm.hazard) && void 0 !== Lm ? Lm : null,
```

#### 2245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24826` → after: `L24826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24826) · [Before (L24826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24826)

```diff
-                           const Mw = (0, TS.B)(Cw.name, sw);
+                           const Im = (0, qL.y)(Fm.name, dm);
```

#### 2246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24830` → after: `L24830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24830) · [Before (L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24830)

```diff
-                       }(ow), Yw), nw = qC(EE(ow), Yw), Vw = null !== (xw = null === vw || void 0 === vw ? void 0 : vw.places) && void 0 !== xw ? xw : yl, Iw = null !== (sw = null === Ww || void 0 === Ww ? void 0 : Ww.grounds) && void 0 !== sw ? sw : null, Nw = (() => {
+                       }(Am), Rm), Nm = CF(pc(Am), Rm), sm = null !== (Um = null === Dm || void 0 === Dm ? void 0 : Dm.places) && void 0 !== Um ? Um : pS, pm = null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.grounds) && void 0 !== dm ? dm : null, Mm = (() => {
```

#### 2247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24851` → after: `L24851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24851) · [Before (L24851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24851)

```diff
-                                 const dw = (null !== (Kw = sw.get(ww.name)) && void 0 !== Kw ? Kw : []).filter((ww => JSON.stringify(ww.selection) !== JSON.stringify(tw.selection)));
+                                 const Hm = (null !== (xm = dm.get(mm.name)) && void 0 !== xm ? xm : []).filter((mm => JSON.stringify(mm.selection) !== JSON.stringify(lm.selection)));
```

#### 2248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24863` → after: `L24863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24863) · [Before (L24863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24863)

```diff
-                             const [vw, [Ow]] = ow[0], Ww = new RegExp(`${(0,Xo.h)(vw)}(?![\\w$])`);
+                             const [Dm, [Bm]] = Am[0], Pm = new RegExp(`${(0,EA.j)(Dm)}(?![\\w$])`);
```

#### 2249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24877` → after: `L24877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24877) · [Before (L24877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24877)

```diff
-                               if (Sw || !Cw || /^\s*[#|]/.test(Mw) || Ot.test(Mw) || 0 === (0, Bo.h)(Mw.replace(/\[\[[^\]\n]+\]\]/g, " "), Ww, Bo.r).length) continue;
+                               if (Lm || !Fm || /^\s*[#|]/.test(Im) || Ul.test(Im) || 0 === (0, VA.g)(Im.replace(/\[\[[^\]\n]+\]\]/g, " "), Pm, VA.n).length) continue;
```

#### 2250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24882` → after: `L24882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24882) · [Before (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24882)

```diff
-                               const dw = null !== (bw = null === (mw = vt.exec(Mw)) || void 0 === mw ? void 0 : mw[0].length) && void 0 !== bw ? bw : 0,
+                               const Hm = null !== (bm = null === (am = Hl.exec(Im)) || void 0 === am ? void 0 : am[0].length) && void 0 !== bm ? bm : 0,
```

#### 2251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24890` → after: `L24890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24890) · [Before (L24890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24890)

```diff
-                                 ow = Kw + (null !== (Dw = null === (Yw = Qy.exec(Mw.slice(Kw))) || void 0 === Yw ? void 0 : Yw[0].length) && void 0 !== Dw ? Dw : 0),
+                                 Am = xm + (null !== (km = null === (Rm = uq.exec(Im.slice(xm))) || void 0 === Rm ? void 0 : Rm[0].length) && void 0 !== km ? km : 0),
```

#### 2252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24892-L24893` → after: `L24892-L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24892-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24892-L24893) · [Before (L24892-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24892-L24893)

```diff
-                                 nw = `${Ry(Ow)} [[Heatmap]].`;
-                               return Hw[tw] = `${Mw.slice(0,ow)}${vw} ${nw}${Mw.slice(ow)}`, {
+                                 Nm = `${Tq(Bm)} [[Heatmap]].`;
+                               return hm[lm] = `${Im.slice(0,Am)}${Dm} ${Nm}${Im.slice(Am)}`, {
```

#### 2253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24909` → after: `L24909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24909) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24909)

```diff
-                           }(Ww.markdown, [...null !== bw && void 0 !== bw ? bw : [], ...null !== mw && void 0 !== mw ? mw : []], ow);
+                           }(Pm.markdown, [...null !== bm && void 0 !== bm ? bm : [], ...null !== am && void 0 !== am ? am : []], Am);
```

#### 2254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24917-L24919` → after: `L24917-L24919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24917-L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24917-L24919) · [Before (L24917-L24919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24917-L24919)

```diff
-                         const ww = [...(null !== Hw && void 0 !== Hw ? Hw : []).flatMap((ww => [ww.reason, ww.typical])), ...Nw.repairs.map((ww => ww.to))];
-                         return EY(Sw, null === Cw ? ww : [Cw.change, ...ww])
-                       })(), yw = new Set((null !== Hw && void 0 !== Hw ? Hw : []).flatMap((ww => "good" === ww.verdict ? [ww.key] : []))), Ew = oD(Ow), fw = function(ww, dw) {
+                         const mm = [...(null !== hm && void 0 !== hm ? hm : []).flatMap((mm => [mm.reason, mm.typical])), ...Mm.repairs.map((mm => mm.to))];
+                         return pR(Lm, null === Fm ? mm : [Fm.change, ...mm])
+                       })(), Qm = new Set((null !== hm && void 0 !== hm ? hm : []).flatMap((mm => "good" === mm.verdict ? [mm.key] : []))), qm = ia(Bm), cm = function(mm, Hm) {
```

#### 2255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24927-L24928` → after: `L24927-L24928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24927-L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24927-L24928) · [Before (L24927-L24928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24927-L24928)

```diff
-                             return `${dw} ${xw}`
-                           })), ...(null !== (xw = dw.calls) && void 0 !== xw ? xw : []).flatMap((ww => {
+                             return `${Hm} ${Um}`
+                           })), ...(null !== (Um = Hm.calls) && void 0 !== Um ? Um : []).flatMap((mm => {
```

#### 2256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24933` → after: `L24933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24933) · [Before (L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24933)

```diff
-                           })), ...(null !== (sw = dw.messages) && void 0 !== sw ? sw : []).map((ww => {
+                           })), ...(null !== (dm = Hm.messages) && void 0 !== dm ? dm : []).map((mm => {
```

#### 2257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24944-L24945` → after: `L24944-L24945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24944-L24945) · [Before (L24944-L24945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24944-L24945)

```diff
-                             return [dw, ...xw, null !== sw && void 0 !== sw ? sw : ""]
-                           })), ...(null !== (Kw = dw.functions) && void 0 !== Kw ? Kw : []).map((ww => {
+                             return [Hm, ...Um, null !== dm && void 0 !== dm ? dm : ""]
+                           })), ...(null !== (xm = Hm.functions) && void 0 !== xm ? xm : []).map((mm => {
```

#### 2258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24953` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24953) · [Before (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24953)

```diff
-                           text: `${ww.gameText}\n${ow.toLowerCase()}${vw===ow?"":`\n${vw.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                           text: `${mm.gameText}\n${Am.toLowerCase()}${Dm===Am?"":`\n${Dm.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24956` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24956) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24956)

```diff
-                       }(Iw, ow), Jw = Nw.markdown, pw = null === Ww ? Jw : ga(Jw, Ww, yw, "young" === Ow, Pw).markdown, Tw = Ew ? my(pw, (Uw = vw, null === Uw ? [] : [...Uw.flowSteps, ...Uw.progressSteps].flatMap((ww => {
+                       }(pm, Am), Xm = Mm.markdown, tm = null === Pm ? Xm : Vn(Xm, Pm, Qm, "young" === Bm, Km).markdown, jm = qm ? Pq(tm, (Zm = Dm, null === Zm ? [] : [...Zm.flowSteps, ...Zm.progressSteps].flatMap((mm => {
```

#### 2260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L24975` → after: `L24975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R24975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L24975) · [Before (L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L24975)

```diff
-                             markdown: 0 === Kw.length ? ww : ow,
+                             markdown: 0 === xm.length ? mm : Am,
```

#### 2261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25004` → after: `L25004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25004) · [Before (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25004)

```diff
-                             return `${ww.slice(0,Kw.end)}${vw}${ww.slice(ow)}`
+                             return `${mm.slice(0,xm.end)}${Dm}${mm.slice(Am)}`
```

#### 2262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25042` → after: `L25042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25042) · [Before (L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25042)

```diff
-                             markdown: 0 === dw.length ? ww : xw,
+                             markdown: 0 === Hm.length ? mm : Um,
```

#### 2263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25059)

```diff
-                               const dw = `the ${ww}`;
+                               const Hm = `the ${mm}`;
```

#### 2264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25070` → after: `L25070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25070) · [Before (L25070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25070)

```diff
-                             of xw) Kw = (0, Bo.B)(Kw, new RegExp(`(${(0,Xo.h)(ow)})(?![\\w-])`, "gi"), (0, Bo.n)("\\w-"), (ww => {
+                             of Um) xm = (0, VA.t)(xm, new RegExp(`(${(0,EA.j)(Am)})(?![\\w-])`, "gi"), (0, VA.l)("\\w-"), (mm => {
```

#### 2265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25072` → after: `L25072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25072) · [Before (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25072)

```diff
-                             return /^T/.test(dw) ? `T${vw.slice(1)}` : vw
+                             return /^T/.test(Hm) ? `T${Dm.slice(1)}` : Dm
```

#### 2266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25079` → after: `L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25079) · [Before (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25079)

```diff
-                         qw = [...null !== bw && void 0 !== bw ? bw : [], ...null !== mw && void 0 !== mw ? mw : []].flatMap((ww => "deaths" === ww.kind ? [ww.square] : [])),
+                         um = [...null !== bm && void 0 !== bm ? bm : [], ...null !== am && void 0 !== am ? am : []].flatMap((mm => "deaths" === mm.kind ? [mm.square] : [])),
```

#### 2267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25082` → after: `L25082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25082) · [Before (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25082)

```diff
-                           if (null === dw || void 0 === dw || ww.length > Xo.q) return {
+                           if (null === Hm || void 0 === Hm || mm.length > EA.y) return {
```

#### 2268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25084` → after: `L25084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25084) · [Before (L25084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25084)

```diff
-                             Vb: []
+                             Gh: []
```

#### 2269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25110` → after: `L25110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25110) · [Before (L25110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25110)

```diff
-                             Vb: []
+                             Gh: []
```

#### 2270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25113` → after: `L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25113) · [Before (L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25113)

```diff
-                             Vb: sw
+                             Gh: dm
```

#### 2271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25126` → after: `L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25126) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25126)

```diff
-                           if (null === dw || void 0 === dw || ww.length > Xo.q) return {
+                           if (null === Hm || void 0 === Hm || mm.length > EA.y) return {
```

#### 2272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25137` → after: `L25137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25137) · [Before (L25137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25137)

```diff
-                             Ow = `${null!==xw&&void 0!==xw?xw:""}\n${vw}\n${vw.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                             Bm = `${null!==Um&&void 0!==Um?Um:""}\n${Dm}\n${Dm.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25146` → after: `L25146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25146) · [Before (L25146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25146)

```diff
-                         }(rw, ow, null !== (Kw = null === fw || void 0 === fw ? void 0 : fw.text) && void 0 !== Kw ? Kw : null, lw).markdown,
+                         }(em, Am, null !== (xm = null === cm || void 0 === cm ? void 0 : cm.text) && void 0 !== xm ? xm : null, Sm).markdown,
```

#### 2274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25150` → after: `L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25150) · [Before (L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25150)

```diff
-                               if (null === dw || void 0 === dw || ww.length > Xo.q || 0 === (null !== (xw = dw.messages) && void 0 !== xw ? xw : []).length) return {
+                               if (null === Hm || void 0 === Hm || mm.length > EA.y || 0 === (null !== (Um = Hm.messages) && void 0 !== Um ? Um : []).length) return {
```

#### 2275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25200` → after: `L25200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25200) · [Before (L25200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25200)

```diff
-                                 if (null !== ww && HW(ww.text)) Kw = null !== (Ww = xw.get("fixFirst")) && void 0 !== Ww ? Ww : [], xw.set("fixFirst", Kw), Kw.push(Hw);
+                                 if (null !== mm && DP(mm.text)) xm = null !== (Pm = Um.get("fixFirst")) && void 0 !== Pm ? Pm : [], Um.set("fixFirst", xm), xm.push(hm);
```

#### 2276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25203` → after: `L25203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25203) · [Before (L25203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25203)

```diff
-                                   ow ??= ww.style, nW(ww.text) === bW(mw, !0).toLowerCase() && sw.add(mw), Kw = null !== (Sw = xw.get(mw)) && void 0 !== Sw ? Sw : [], xw.set(mw, Kw), Kw.length > 0 && Kw.push(NW)
+                                   Am ??= mm.style, kP(mm.text) === BP(am, !0).toLowerCase() && dm.add(am), xm = null !== (Lm = Um.get(am)) && void 0 !== Lm ? Lm : [], Um.set(am, xm), xm.length > 0 && xm.push(IP)
```

#### 2277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25222` → after: `L25222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25222) · [Before (L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25222)

```diff
-                             Kw = null === sw || null === ow ? sw : {
+                             xm = null === dm || null === Am ? dm : {
```

#### 2278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25285` → after: `L25285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25285) · [Before (L25285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25285)

```diff
-                               return null === ww || 0 === xw.length ? ww : {
+                               return null === mm || 0 === Um.length ? mm : {
```

#### 2279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25289` → after: `L25289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25289) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25289)

```diff
-                             }(null !== (ww = null === Ww || void 0 === Ww ? void 0 : Ww.grounds) && void 0 !== ww ? ww : null, Nw.repairs),
+                             }(null !== (mm = null === Pm || void 0 === Pm ? void 0 : Pm.grounds) && void 0 !== mm ? mm : null, Mm.repairs),
```

#### 2280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25323` → after: `L25323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25323) · [Before (L25323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25323)

```diff
-                                 xw = null === vw ? dw : et(dw, vw, Pw).markdown;
+                                 Um = null === Dm ? Hm : el(Hm, Dm, Km).markdown;
```

#### 2281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25380` → after: `L25380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25380) · [Before (L25380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25380)

```diff
-                                 markdown: 0 === sw.length ? ww : Kw.join("\n"),
+                                 markdown: 0 === dm.length ? mm : xm.join("\n"),
```

#### 2282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25390` → after: `L25390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25390) · [Before (L25390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25390)

```diff
-                             layout: 0 === dw ? Qw : {
+                             layout: 0 === Hm ? gm : {
```

#### 2283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25425` → after: `L25425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25425) · [Before (L25425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25425)

```diff
-                         gw = null === Pw || null === Gw || null === Bw || Bw === Gw ? Pw : EY(Pw, fl(Gw, Bw));
+                         im = null === Km || null === Wm || null === wm || wm === Wm ? Km : pR(Km, KS(Wm, wm));
```

#### 2284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25469` → after: `L25469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25469) · [Before (L25469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25469)

```diff
-                       return new RegExp(`(?:^|[^\\w$])${(0,Xo.h)(dw)}(?![\\w$])`, "i").test(ww)
+                       return new RegExp(`(?:^|[^\\w$])${(0,EA.j)(Hm)}(?![\\w$])`, "i").test(mm)
```

#### 2285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25477` → after: `L25477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25477) · [Before (L25477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25477)

```diff
-                       return (0, Bo.h)(ww, /[A-Za-z_$][\w$]*(?![\w$])/g, Bo.r).map((ww => {
+                       return (0, VA.g)(mm, /[A-Za-z_$][\w$]*(?![\w$])/g, VA.n).map((mm => {
```

#### 2286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25486` → after: `L25486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25486) · [Before (L25486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25486)

```diff
-                         sw = null !== (dw = new RegExp(String.raw`^\s*${xw}\s*===?\s*(-?\d+)\s*$`).exec(ww)) && void 0 !== dw ? dw : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${xw}\s*$`).exec(ww);
+                         dm = null !== (Hm = new RegExp(String.raw`^\s*${Um}\s*===?\s*(-?\d+)\s*$`).exec(mm)) && void 0 !== Hm ? Hm : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Um}\s*$`).exec(mm);
```

#### 2287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25497` → after: `L25497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25497) · [Before (L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25497)

```diff
-                       const sw = new Set([...dw.callbacks, ...null !== (xw = dw.functions) && void 0 !== xw ? xw : []].map((ww => {
+                       const dm = new Set([...Hm.callbacks, ...null !== (Um = Hm.functions) && void 0 !== Um ? Um : []].map((mm => {
```

#### 2288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25515` → after: `L25515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25515) · [Before (L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25515)

```diff
-                             const ow = new RegExp(`^${(0,Xo.h)(dw)} (\\d{1,4})$`).exec(ww);
+                             const Am = new RegExp(`^${(0,EA.j)(Hm)} (\\d{1,4})$`).exec(mm);
```

#### 2289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25522` → after: `L25522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25522) · [Before (L25522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25522)

```diff
-                             else if (ww.startsWith(`${dw}: `) && ww.length > dw.length + 2) {
+                             else if (mm.startsWith(`${Hm}: `) && mm.length > Hm.length + 2) {
```

#### 2290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25552` → after: `L25552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25552) · [Before (L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25552)

```diff
-                       if (null === ww || null === dw || null === sw || void 0 === sw || ww.length > Xo.t || "" === ww.trim()) return null;
+                       if (null === mm || null === Hm || null === dm || void 0 === dm || mm.length > EA.z || "" === mm.trim()) return null;
```

#### 2291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25554` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25554) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25554)

```diff
-                       const vw = Bl(Kw, `${xw}\n${dw}`, sw)[0],
+                       const Dm = WS(xm, `${Um}\n${Hm}`, dm)[0],
```

#### 2292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25562` → after: `L25562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25562) · [Before (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25562)

```diff
-                           const sw = [...dw.callbacks, ...null !== (xw = dw.functions) && void 0 !== xw ? xw : []].filter((dw => dw.name === ww));
+                           const dm = [...Hm.callbacks, ...null !== (Um = Hm.functions) && void 0 !== Um ? Um : []].filter((Hm => Hm.name === mm));
```

#### 2293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25590` → after: `L25590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25590) · [Before (L25590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25590)

```diff
-                           const Sw = null !== (sw = null === (Kw = ww.valueExpression) || void 0 === Kw ? void 0 : Kw.trim()) && void 0 !== sw ? sw : null;
+                           const Lm = null !== (dm = null === (xm = mm.valueExpression) || void 0 === xm ? void 0 : xm.trim()) && void 0 !== dm ? dm : null;
```

#### 2294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L25595-L25596` → after: `L25595-L25596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L25595-L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/119.js#L25595-L25596) · [Before (L25595-L25596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/119.js#L25595-L25596)

```diff
-                                 sw = null === xw ? null : (0, lH.n)(xw),
-                                 Kw = tw === hl[0] || tw === hl[3] || sw !== xw || /^[A-Za-z_$][\w$.]*$/.test(null !== xw && void 0 !== xw ? xw : "");
+                                 dm = null === Um ? null : (0, zh.o)(Um),
+                                 xm = lm === CS[0] || lm === CS[3] || dm !== Um || /^[A-Za-z_$][\w$.]*$/.test(null !== Um && void 0 !== Um ? Um : "");
```
