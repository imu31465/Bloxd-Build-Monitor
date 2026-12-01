# Changed — Bundle Modifications Report (Part 012 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `12 / 134` (**371** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (2840 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1969. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21297-L21299` → after: `L21297-L21299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21297-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21297-L21299) · [Before (L21297-L21299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21297-L21299)

```diff
-                             }, function(ee, Me) {
-                               return sl(ee, Me.facts.eventTimes, QV(ee)).map((ee => ({
-                                 ...ee,
+                             }, function(rr, Lr) {
+                               return QD(rr, Lr.facts.eventTimes, CJ(rr)).map((rr => ({
+                                 ...rr,
```

#### 1970. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21302` → after: `L21302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21302) · [Before (L21302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21302)

```diff
-                             }, function(ee, Me) {
+                             }, function(rr, Lr) {
```

#### 1971. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21304-L21325` → after: `L21304-L21325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21304-L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21304-L21325) · [Before (L21304-L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21304-L21325)

```diff
-                                 checked: Pe,
-                                 facts: Be
-                               } = Me;
-                               if (null === Pe) return [];
-                               const fe = QV(ee);
-                               return iu(ee, Pe).flatMap((Me => {
-                                 var Pe;
-                                 const Ee = Me.index + Me.raw.length;
-                                 if (Me.isChecked || !FV(Me.index, Ee, fe)) return [];
-                                 if (SV.test(ee.slice(Math.max(0, Me.index - 20), Me.index)) || rV.test(ee.slice(Ee)) || qX(ee, Me.index, Ee)) return [];
-                                 const Ne = Me.raw.endsWith("%"),
-                                   Qe = Ne ? Number(Me.raw.slice(0, -1)) : kV(Me.raw);
-                                 if (null === Qe || !Ne && (Qe < 1e3 || /k$/i.test(Me.raw))) return [];
-                                 const Fe = (Ne ? [...Be.shares.keys()] : [...Be.periods.counts]).filter((ee => Ne ? Math.abs(ee - Qe) <= 2 : Math.abs(ee - Qe) <= .03 * ee)),
-                                   ge = Ne && [...Be.shares.keys()].some((ee => Math.abs(100 - ee - Qe) < .5));
-                                 if (1 !== Fe.length || ge) return [];
- ... (6 more removed lines; see GitHub link above)
+                                 checked: tr,
+                                 facts: pr
+                               } = Lr;
+                               if (null === tr) return [];
+                               const sr = CJ(rr);
+                               return Rv(rr, tr).flatMap((Lr => {
+                                 var tr;
+                                 const Kr = Lr.index + Lr.raw.length;
+                                 if (Lr.isChecked || !bJ(Lr.index, Kr, sr)) return [];
+                                 if (wJ.test(rr.slice(Math.max(0, Lr.index - 20), Lr.index)) || xJ.test(rr.slice(Kr)) || Xn(rr, Lr.index, Kr)) return [];
+                                 const Cr = Lr.raw.endsWith("%"),
+                                   br = Cr ? Number(Lr.raw.slice(0, -1)) : NJ(Lr.raw);
+                                 if (null === br || !Cr && (br < 1e3 || /k$/i.test(Lr.raw))) return [];
+                                 const kr = (Cr ? [...pr.shares.keys()] : [...pr.periods.counts]).filter((rr => Cr ? Math.abs(rr - br) <= 2 : Math.abs(rr - br) <= .03 * rr)),
+                                   Sr = Cr && [...pr.shares.keys()].some((rr => Math.abs(100 - rr - br) < .5));
+                                 if (1 !== kr.length || Sr) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 1972. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21329` → after: `L21329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21329) · [Before (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21329)

```diff
-                             }, function(ee, Me) {
+                             }, function(rr, Lr) {
```

#### 1973. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21331-L21342` → after: `L21331-L21342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21331-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21331-L21342) · [Before (L21331-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21331-L21342)

```diff
-                                 allTimeCounts: Pe,
-                                 weeklyCounts: Be
-                               } = Me.facts.periods;
-                               if (0 === Pe.size) return [];
-                               const fe = QV(ee),
-                                 Ee = iu(ee, new Set).flatMap((ee => {
-                                   const Me = kV(ee.raw),
-                                     Pe = ee.index + ee.raw.length;
-                                   return null !== Me && FV(ee.index, Pe, fe) ? [{
-                                     ...ee,
-                                     value: Me,
-                                     end: Pe
+                                 allTimeCounts: tr,
+                                 weeklyCounts: pr
+                               } = Lr.facts.periods;
+                               if (0 === tr.size) return [];
+                               const sr = CJ(rr),
+                                 Kr = Rv(rr, new Set).flatMap((rr => {
+                                   const Lr = NJ(rr.raw),
+                                     tr = rr.index + rr.raw.length;
+                                   return null !== Lr && bJ(rr.index, tr, sr) ? [{
+                                     ...rr,
+                                     value: Lr,
+                                     end: tr
```

#### 1974. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21345-L21353` → after: `L21345-L21353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21345-L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21345-L21353) · [Before (L21345-L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21345-L21353)

```diff
-                                 Ne = [],
-                                 Qe = new Set;
-                               for (const Fe of Ee) {
-                                 const [Me, fe] = jE(ee, Fe.index), ge = ee.slice(Me, fe), Ue = Me + Math.max(0, ...[...ee.slice(Me, Fe.index).matchAll(/[,;:]\s/g)].map((ee => ee.index + 2))), Ke = /[,;:]\s/.exec(ee.slice(Fe.end, fe)), ke = ee.slice(Ue, null === Ke ? fe : Fe.end + … [truncated]
-                                 if (Pe.has(Fe.value) && !ie && !de && !/^\s*\(?\s*all[- ]time/i.test(ee.slice(Fe.end)) && (Ne.push(ZV(ee, Fe.end, "all time")), !Qe.has(Me) && !dV.test(ge))) {
-                                   Qe.add(Me);
-                                   for (const Pe of Ee) {
-                                     const Ee = Pe.value >= 100 && !OV.test(ee.slice(Pe.end));
-                                     Pe.index >= Me && Pe.end <= fe && Be.has(Pe.value) && Ee && Ne.push(ZV(ee, Pe.end, "this week"))
+                                 Cr = [],
+                                 br = new Set;
+                               for (const kr of Kr) {
+                                 const [Lr, sr] = zK(rr, kr.index), Sr = rr.slice(Lr, sr), Rr = Lr + Math.max(0, ...[...rr.slice(Lr, kr.index).matchAll(/[,;:]\s/g)].map((rr => rr.index + 2))), Nr = /[,;:]\s/.exec(rr.slice(kr.end, sr)), yr = rr.slice(Rr, null === Nr ? sr : kr.end + … [truncated]
+                                 if (tr.has(kr.value) && !qr && !Br && !/^\s*\(?\s*all[- ]time/i.test(rr.slice(kr.end)) && (Cr.push(vJ(rr, kr.end, "all time")), !br.has(Lr) && !qJ.test(Sr))) {
+                                   br.add(Lr);
+                                   for (const tr of Kr) {
+                                     const Kr = tr.value >= 100 && !aJ.test(rr.slice(tr.end));
+                                     tr.index >= Lr && tr.end <= sr && pr.has(tr.value) && Kr && Cr.push(vJ(rr, tr.end, "this week"))
```

#### 1975. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21357-L21358` → after: `L21357-L21358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21357-L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21357-L21358) · [Before (L21357-L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21357-L21358)

```diff
-                               return Ne
-                             }, function(ee, Me) {
+                               return Cr
+                             }, function(rr, Lr) {
```

#### 1976. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21360-L21376` → after: `L21360-L21376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21360-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21360-L21376) · [Before (L21360-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21360-L21376)

```diff
-                                 playsPerPlayer: Pe,
-                                 playsPerPlayerShares: Be
-                               } = Me.facts.periods;
-                               if (0 === Pe.size) return [];
-                               const fe = QV(ee);
-                               return (0, YE.c)(ee, /(\d+(?:\.\d+)?)(%?)/g, YE.k).flatMap((Me => {
-                                 var Ee, Ne, Qe;
-                                 const Fe = Number(Me[1]),
-                                   ge = Me.index + Me[0].length;
-                                 if (!FV(Me.index, ge, fe)) return [];
-                                 const Ue = ee.slice(ge);
-                                 if ("%" === Me[2]) {
-                                   const ee = Be.has(Fe) ? nV.exec(Ue) : null;
-                                   return null === ee ? [] : [{
-                                     start: ge,
-                                     end: ge + ee[0].length,
- ... (1 more removed lines; see GitHub link above)
+                                 playsPerPlayer: tr,
+                                 playsPerPlayerShares: pr
+                               } = Lr.facts.periods;
+                               if (0 === tr.size) return [];
+                               const sr = CJ(rr);
+                               return (0, IK.e)(rr, /(\d+(?:\.\d+)?)(%?)/g, IK.q).flatMap((Lr => {
+                                 var Kr, Cr, br;
+                                 const kr = Number(Lr[1]),
+                                   Sr = Lr.index + Lr[0].length;
+                                 if (!bJ(Lr.index, Sr, sr)) return [];
+                                 const Rr = rr.slice(Sr);
+                                 if ("%" === Lr[2]) {
+                                   const rr = pr.has(kr) ? fJ.exec(Rr) : null;
+                                   return null === rr ? [] : [{
+                                     start: Sr,
+                                     end: Sr + rr[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1977. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21380-L21386` → after: `L21380-L21386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21380-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21380-L21386) · [Before (L21380-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21380-L21386)

```diff
-                                 const Ke = 10 ** (null !== (Ee = null === (Ne = Me[1].split(".")[1]) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Ee ? Ee : 0);
-                                 if (![...Pe].some((ee => Math.round(ee * Ke) === Math.round(Fe * Ke)))) return [];
-                                 const ke = vV.exec(Ue);
-                                 if (null !== ke) return [{
-                                   start: ge,
-                                   end: ge + ke[0].length,
-                                   text: `${ke[1]}plays`,
+                                 const Nr = 10 ** (null !== (Kr = null === (Cr = Lr[1].split(".")[1]) || void 0 === Cr ? void 0 : Cr.length) && void 0 !== Kr ? Kr : 0);
+                                 if (![...tr].some((rr => Math.round(rr * Nr) === Math.round(kr * Nr)))) return [];
+                                 const yr = lJ.exec(Rr);
+                                 if (null !== yr) return [{
+                                   start: Sr,
+                                   end: Sr + yr[0].length,
+                                   text: `${yr[1]}plays`,
```

#### 1978. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21389-L21391` → after: `L21389-L21391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21389-L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21389-L21391) · [Before (L21389-L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21389-L21391)

```diff
-                                 const ie = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Ue) ? bV.exec(ee.slice(0, Me.index)) : null;
-                                 if (null === ie) return [];
-                                 const de = DV[ie[1].toLowerCase().replace(/\s+/g, " ")];
+                                 const qr = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Rr) ? cJ.exec(rr.slice(0, Lr.index)) : null;
+                                 if (null === qr) return [];
+                                 const Br = gJ[qr[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1979. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21393-L21395` → after: `L21393-L21395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21393-L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21393-L21395) · [Before (L21393-L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21393-L21395)

```diff
-                                   start: Me.index - ie[0].length,
-                                   end: Me.index,
-                                   text: `${gV(de,ie[1])} ${null!==(Qe=ie[2])&&void 0!==Qe?Qe:""}`,
+                                   start: Lr.index - qr[0].length,
+                                   end: Lr.index,
+                                   text: `${kJ(Br,qr[1])} ${null!==(br=qr[2])&&void 0!==br?br:""}`,
```

#### 1980. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21401-L21404` → after: `L21401-L21404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21401-L21404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21401-L21404) · [Before (L21401-L21404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21401-L21404)

```diff
-                             function aV(ee, Me) {
-                               const Pe = ee.split("\n");
-                               let Be = !1;
-                               return Pe.map(((ee, fe) => bF.test(ee) ? (Be = !Be && vF(Pe, fe, Pe.length), ee) : Be ? ee : Me(ee))).join("\n")
+                             function HJ(rr, Lr) {
+                               const tr = rr.split("\n");
+                               let pr = !1;
+                               return tr.map(((rr, sr) => uk.test(rr) ? (pr = !pr && Hk(tr, sr, tr.length), rr) : pr ? rr : Lr(rr))).join("\n")
```

#### 1981. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21407-L21412` → after: `L21407-L21412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21407-L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21407-L21412) · [Before (L21407-L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21407-L21412)

```diff
-                             function oV(ee, Me, Pe) {
-                               const Be = [],
-                                 fe = {
-                                   facts: Me,
-                                   goodStages: Pe,
-                                   markdown: ee,
+                             function EJ(rr, Lr, tr) {
+                               const pr = [],
+                                 sr = {
+                                   facts: Lr,
+                                   goodStages: tr,
+                                   markdown: rr,
```

#### 1982. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21416-L21427` → after: `L21416-L21427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21416-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21416-L21427) · [Before (L21416-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21416-L21427)

```diff
-                                 Ee = aV(ee, (ee => AV.reduce(((ee, Me) => function(ee, Me, Pe) {
-                                   const Be = QV(ee);
-                                   let fe = "",
-                                     Ee = 0;
-                                   for (const Ne of [...Me].sort(((ee, Me) => ee.start - Me.start))) {
-                                     if (Ne.start < Ee || !FV(Ne.start, Ne.end, Be)) continue;
-                                     const Me = ee.slice(Ne.start, Ne.end);
-                                     Me !== Ne.text && (Pe.push({
-                                       kind: Ne.kind,
-                                       from: Me.trim(),
-                                       to: Ne.text.trim()
-                                     }), fe += ee.slice(Ee, Ne.start) + Ne.text, Ee = Ne.end)
+                                 Kr = HJ(rr, (rr => uJ.reduce(((rr, Lr) => function(rr, Lr, tr) {
+                                   const pr = CJ(rr);
+                                   let sr = "",
+                                     Kr = 0;
+                                   for (const Cr of [...Lr].sort(((rr, Lr) => rr.start - Lr.start))) {
+                                     if (Cr.start < Kr || !bJ(Cr.start, Cr.end, pr)) continue;
+                                     const Lr = rr.slice(Cr.start, Cr.end);
+                                     Lr !== Cr.text && (tr.push({
+                                       kind: Cr.kind,
+                                       from: Lr.trim(),
+                                       to: Cr.text.trim()
+                                     }), sr += rr.slice(Kr, Cr.start) + Cr.text, Kr = Cr.end)
```

#### 1983. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21429-L21430` → after: `L21429-L21430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21429-L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21429-L21430) · [Before (L21429-L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21429-L21430)

```diff
-                                   return fe + ee.slice(Ee)
-                                 }(ee, Me(ee, fe), Be)), ee)));
+                                   return sr + rr.slice(Kr)
+                                 }(rr, Lr(rr, sr), pr)), rr)));
```

#### 1984. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21432-L21448` → after: `L21432-L21448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21432-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21432-L21448) · [Before (L21432-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21432-L21448)

```diff
-                                 markdown: Ee,
-                                 repairs: Be
-                               }
-                             }
-                             const wV = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                               JV = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                             function XV(ee, Me) {
-                               const Pe = [];
-                               return aV(ee, (ee => {
-                                 const Be = ee.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                                 for (const fe of iu(Be, Me)) {
-                                   const ee = Be.slice(fe.index + fe.raw.length, fe.index + fe.raw.length + 40),
-                                     Me = fe.raw.endsWith("%") && !JV.test(ee);
-                                   Pe.push({
-                                     isChecked: fe.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                                 markdown: Kr,
+                                 repairs: pr
+                               }
+                             }
+                             const YJ = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                               FJ = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                             function iJ(rr, Lr) {
+                               const tr = [];
+                               return HJ(rr, (rr => {
+                                 const pr = rr.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                                 for (const sr of Rv(pr, Lr)) {
+                                   const rr = pr.slice(sr.index + sr.raw.length, sr.index + sr.raw.length + 40),
+                                     Lr = sr.raw.endsWith("%") && !FJ.test(rr);
+                                   tr.push({
+                                     isChecked: sr.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1985. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21451-L21477` → after: `L21451-L21477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21451-L21477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21451-L21477) · [Before (L21451-L21477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21451-L21477)

```diff
-                                 return ee
-                               })), Pe
-                             }
-                             const lV = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                               GV = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                             function VV(ee) {
-                               const Me = lV.exec(ee);
-                               if (null === Me) return null;
-                               const Pe = ee.slice(Me[0].length);
-                               return `${Me[1]}${Pe.charAt(0).toUpperCase()}${Pe.slice(1)}`
-                             }
- 
-                             function yV(ee) {
-                               let Me = 0;
-                               const Pe = [],
- ... (11 more removed lines; see GitHub link above)
+                                 return rr
+                               })), tr
+                             }
+                             const nJ = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                               DJ = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                             function TJ(rr) {
+                               const Lr = nJ.exec(rr);
+                               if (null === Lr) return null;
+                               const tr = rr.slice(Lr[0].length);
+                               return `${Lr[1]}${tr.charAt(0).toUpperCase()}${tr.slice(1)}`
+                             }
+ 
+                             function JJ(rr) {
+                               let Lr = 0;
+                               const tr = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1986. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21480-L21486` → after: `L21480-L21486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21480-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21480-L21486) · [Before (L21480-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21480-L21486)

```diff
-                                     }(ee.markdown),
-                                     fe = [];
-                                   for (let Ee = 0; Ee < Be.length; Ee++) {
-                                     const Ne = Be[Ee],
-                                       Qe = Ne.isCode ? null : VV(Ne.text);
-                                     if (null === Qe) fe.push(Ne.text);
-                                     else if ("tryNext" === ee.key) fe.push(Qe), Me++;
+                                     }(rr.markdown),
+                                     sr = [];
+                                   for (let Kr = 0; Kr < pr.length; Kr++) {
+                                     const Cr = pr[Kr],
+                                       br = Cr.isCode ? null : TJ(Cr.text);
+                                     if (null === br) sr.push(Cr.text);
+                                     else if ("tryNext" === rr.key) sr.push(br), Lr++;
```

#### 1987. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21488-L21490` → after: `L21488-L21490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21488-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21488-L21490) · [Before (L21488-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21488-L21490)

```diff
-                                       const ee = [Qe.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                                       for (; Ee + 1 < Be.length && "" !== Be[Ee + 1].text.trim() && !GV.test(Be[Ee + 1].text);) Ee++, ee.push(Be[Ee].text.trim());
-                                       Pe.push(`- ${ee.join(" ")}`), Me++
+                                       const rr = [br.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                                       for (; Kr + 1 < pr.length && "" !== pr[Kr + 1].text.trim() && !DJ.test(pr[Kr + 1].text);) Kr++, rr.push(pr[Kr].text.trim());
+                                       tr.push(`- ${rr.join(" ")}`), Lr++
```

#### 1988. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21494-L21495` → after: `L21494-L21495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21494-L21495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21494-L21495) · [Before (L21494-L21495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21494-L21495)

```diff
-                                     ...ee,
-                                     markdown: fe.join("\n").trim()
+                                     ...rr,
+                                     markdown: sr.join("\n").trim()
```

#### 1989. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21498-L21501` → after: `L21498-L21501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21498-L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21498-L21501) · [Before (L21498-L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21498-L21501)

```diff
-                               if (0 === Pe.length) return {
-                                 layout: 0 === Me ? ee : {
-                                   ...ee,
-                                   sections: Be
+                               if (0 === tr.length) return {
+                                 layout: 0 === Lr ? rr : {
+                                   ...rr,
+                                   sections: pr
```

#### 1990. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21504` → after: `L21504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21504) · [Before (L21504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21504)

```diff
-                                 unlabelled: Me
+                                 unlabelled: Lr
```

#### 1991. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21506-L21512` → after: `L21506-L21512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21506-L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21506-L21512) · [Before (L21506-L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21506-L21512)

```diff
-                               const fe = Be.findIndex((ee => "tryNext" === ee.key));
-                               if (-1 !== fe) {
-                                 const ee = Be[fe],
-                                   Me = /^\s*[-*+]\s/.test(ee.markdown) || "" === ee.markdown ? "\n" : "\n\n";
-                                 Be[fe] = {
-                                   ...ee,
-                                   markdown: `${Pe.join("\n")}${Me}${ee.markdown}`.trim()
+                               const sr = pr.findIndex((rr => "tryNext" === rr.key));
+                               if (-1 !== sr) {
+                                 const rr = pr[sr],
+                                   Lr = /^\s*[-*+]\s/.test(rr.markdown) || "" === rr.markdown ? "\n" : "\n\n";
+                                 pr[sr] = {
+                                   ...rr,
+                                   markdown: `${tr.join("\n")}${Lr}${rr.markdown}`.trim()
```

#### 1992. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21515-L21516` → after: `L21515-L21516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21515-L21516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21515-L21516) · [Before (L21515-L21516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21515-L21516)

```diff
-                                 const ee = Be.findIndex((ee => "fixFirst" === ee.key));
-                                 Be.splice(ee + 1, 0, {
+                                 const rr = pr.findIndex((rr => "fixFirst" === rr.key));
+                                 pr.splice(rr + 1, 0, {
```

#### 1993. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21518-L21519` → after: `L21518-L21519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21518-L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21518-L21519) · [Before (L21518-L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21518-L21519)

```diff
-                                   heading: ZF("tryNext", !1),
-                                   markdown: Pe.join("\n")
+                                   heading: jk("tryNext", !1),
+                                   markdown: tr.join("\n")
```

#### 1994. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21524-L21525` → after: `L21524-L21525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21524-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21524-L21525) · [Before (L21524-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21524-L21525)

```diff
-                                   ...ee,
-                                   sections: Be.filter((ee => "" !== ee.markdown))
+                                   ...rr,
+                                   sections: pr.filter((rr => "" !== rr.markdown))
```

#### 1995. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21527-L21528` → after: `L21527-L21528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21527-L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21527-L21528) · [Before (L21527-L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21527-L21528)

```diff
-                                 moved: Pe.length,
-                                 unlabelled: Me
+                                 moved: tr.length,
+                                 unlabelled: Lr
```

#### 1996. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21531-L21532` → after: `L21531-L21532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21531-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21531-L21532) · [Before (L21531-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21531-L21532)

```diff
-                             const LV = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                               CV = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                             const WJ = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                               PJ = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1997. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21566` → after: `L21566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21566) · [Before (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21566)

```diff
-                                       if (!Pe.startsWith(`${Me}: `)) continue;
+                                       if (!tr.startsWith(`${Lr}: `)) continue;
```

#### 1998. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21575` → after: `L21575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21575) · [Before (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21575)

```diff
-                                   }(null !== (fe = null !== (Ee = Ne[1]) && void 0 !== Ee ? Ee : Ne[2]) && void 0 !== fe ? fe : Ne[3], Me) : null;
+                                   }(null !== (sr = null !== (Kr = Cr[1]) && void 0 !== Kr ? Kr : Cr[2]) && void 0 !== sr ? sr : Cr[3], Lr) : null;
```

#### 1999. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21580` → after: `L21580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21580) · [Before (L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21580)

```diff
-                                         return ee.isLiteralType && (Be === Me || Be.startsWith(`${Me}: `))
+                                         return rr.isLiteralType && (pr === Lr || pr.startsWith(`${Lr}: `))
```

#### 2000. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21583-L21584` → after: `L21583-L21584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21583-L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21583-L21584) · [Before (L21583-L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21583-L21584)

```diff
-                                     const Ee = (0, YE.c)(Me, xV, (0, YE.e)("\\w$")).map((ee => ee[1]));
-                                     return Ee.length > 0 && !Ee.some((ee => fe.some((Me => new RegExp(`(?:^|[^\\w$])${qE(ee)}(?![\\w$])`).test(Me.where)))))
+                                     const Kr = (0, IK.e)(Lr, dJ, (0, IK.l)("\\w$")).map((rr => rr[1]));
+                                     return Kr.length > 0 && !Kr.some((rr => sr.some((Lr => new RegExp(`(?:^|[^\\w$])${mK(rr)}(?![\\w$])`).test(Lr.where)))))
```

#### 2001. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21590-L21591` → after: `L21590-L21591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21590-L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21590-L21591) · [Before (L21590-L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21590-L21591)

```diff
-                                 const ee = (null !== (Qe = null !== (Fe = null !== (ge = Ne[1]) && void 0 !== ge ? ge : Ne[2]) && void 0 !== Fe ? Fe : Ne[3]) && void 0 !== Qe ? Qe : Ne[4]).trim(),
-                                   Pe = (null !== (Ue = Me.calls) && void 0 !== Ue ? Ue : []).find((Me => {
+                                 const rr = (null !== (br = null !== (kr = null !== (Sr = Cr[1]) && void 0 !== Sr ? Sr : Cr[2]) && void 0 !== kr ? kr : Cr[3]) && void 0 !== br ? br : Cr[4]).trim(),
+                                   tr = (null !== (Rr = Lr.calls) && void 0 !== Rr ? Rr : []).find((Lr => {
```

#### 2002. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21593` → after: `L21593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21593) · [Before (L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21593)

```diff
-                                     return "giveItem" === Me.name && "onPlayerJoin" === Me.where.split(" > ")[0] && cV(null !== (Pe = Me.strings[0]) && void 0 !== Pe ? Pe : "") === cV(ee)
+                                     return "giveItem" === Lr.name && "onPlayerJoin" === Lr.where.split(" > ")[0] && mJ(null !== (tr = Lr.strings[0]) && void 0 !== tr ? tr : "") === mJ(rr)
```

#### 2003. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21627` → after: `L21627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21627) · [Before (L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21627)

```diff
-                                     const Me = Be.indexOf(`\`${ee}\``);
+                                     const Lr = pr.indexOf(`\`${rr}\``);
```

#### 2004. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21630` → after: `L21630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21630) · [Before (L21630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21630)

```diff
-                                   const Me = (0, YE.c)(Be, new RegExp(`${HE(ee)}(?![\\w$])`), YE.i)[0];
+                                   const Lr = (0, IK.e)(pr, new RegExp(`${hK(rr)}(?![\\w$])`), IK.o)[0];
```

#### 2005. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21689` → after: `L21689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21689) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21689)

```diff
-                                 return (null !== (Me = ee.messages) && void 0 !== Me ? Me : []).some((ee => {
+                                 return (null !== (Lr = rr.messages) && void 0 !== Lr ? Lr : []).some((rr => {
```

#### 2006. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21719-L21720` → after: `L21719-L21720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21719-L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21719-L21720) · [Before (L21719-L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21719-L21720)

```diff
-                               Oy = new RegExp(String.raw`\b(${my})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                               Ry = new RegExp(String.raw`\b(${my})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                               aW = new RegExp(String.raw`\b(${BW})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                               eW = new RegExp(String.raw`\b(${BW})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2007. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21730` → after: `L21730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21730) · [Before (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21730)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Pe}(?![\\p{L}\\p{N}])`, "u").test(function(ee) {
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${tr}(?![\\p{L}\\p{N}])`, "u").test(function(rr) {
```

#### 2008. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21738` → after: `L21738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21738) · [Before (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21738)

```diff
-                               for (let fe = Me.start + 1; fe < Me.end; fe++) bF.test(ee[fe]) ? Be = !Be : Be && Pe.push(fe);
+                               for (let sr = Lr.start + 1; sr < Lr.end; sr++) uk.test(rr[sr]) ? pr = !pr : pr && tr.push(sr);
```

#### 2009. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21749` → after: `L21749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21749) · [Before (L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21749)

```diff
-                                     return void 0 === Qe || ry(Pe, `${fe} Potion`) ? ee : `api.applyEffect(${Me}, ${Be}${Qe}${Be}, ${Fy}, { inbuiltLevel: ${Ee&&Uy.has(Ne)?2:1} })`
+                                     return void 0 === br || xW(tr, `${sr} Potion`) ? rr : `api.applyEffect(${Lr}, ${pr}${br}${pr}, ${bW}, { inbuiltLevel: ${Kr&&SW.has(Cr)?2:1} })`
```

#### 2010. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21759` → after: `L21759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21759) · [Before (L21759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21759)

```diff
-                                 for (let Be = Me.start + 1; Be < Me.end; Be++) Pe.has(Be) || bF.test(ee[Be]) || (ee[Be] = ee[Be].replace(ky, ((ee, Me, Pe, Be) => void 0 === Me ? Be : `${Me[0]}${Pe}${Be}`)))
+                                 for (let pr = Lr.start + 1; pr < Lr.end; pr++) tr.has(pr) || uk.test(rr[pr]) || (rr[pr] = rr[pr].replace(NW, ((rr, Lr, tr, pr) => void 0 === Lr ? pr : `${Lr[0]}${tr}${pr}`)))
```

#### 2011. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21782` → after: `L21782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21782) · [Before (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21782)

```diff
-                                     Fe = null !== Ne && void 0 !== Ne ? Ne : Qe;
+                                     kr = null !== Cr && void 0 !== Cr ? Cr : br;
```

#### 2012. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21786-L21788` → after: `L21786-L21788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21786-L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21786-L21788) · [Before (L21786-L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21786-L21788)

```diff
-                                   if (!(null !== Ne ? !ry(Be, ge.replace(/^the\s+/i, "")) : !Zy.test(Ke) && !ry(Be, Ke) && !ry(`${Pe.from}\n${Pe.to}`, Ke))) return ee;
-                                   const ke = `${Ee.slice(0,Fe.index)}${Fe[1]}${fe}${Ee.slice(Fe.index+Fe[0].length)}`;
-                                   return ke.includes(Me) ? ee : (Ue.set(Ee, ke), `${Me}${ke}${Me}`)
+                                   if (!(null !== Cr ? !xW(pr, Sr.replace(/^the\s+/i, "")) : !vW.test(Nr) && !xW(pr, Nr) && !xW(`${tr.from}\n${tr.to}`, Nr))) return rr;
+                                   const yr = `${Kr.slice(0,kr.index)}${kr[1]}${sr}${Kr.slice(kr.index+kr[0].length)}`;
+                                   return yr.includes(Lr) ? rr : (Rr.set(Kr, yr), `${Lr}${yr}${Lr}`)
```

#### 2013. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21799` → after: `L21799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21799) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21799)

```diff
-                                   for (const [Me, Pe] of Ue) ee[ke] = ee[ke].split(`"${Me}"`).join(`"${Pe}"`);
+                                   for (const [Lr, tr] of Rr) rr[yr] = rr[yr].split(`"${Lr}"`).join(`"${tr}"`);
```

#### 2014. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21807` → after: `L21807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21807) · [Before (L21807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21807)

```diff
-                                 const Pe = `${HE(ee)}(?![\\w$])`,
+                                 const tr = `${hK(rr)}(?![\\w$])`,
```

#### 2015. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21809` → after: `L21809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21809) · [Before (L21809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21809)

```diff
-                                 return [new RegExp(`\\bsetTimeout\\s*\\(${Be}${Pe}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Be}${Pe}`), new RegExp(`(?:^|[^\\w$.])${Pe}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
+                                 return [new RegExp(`\\bsetTimeout\\s*\\(${pr}${tr}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${pr}${tr}`), new RegExp(`(?:^|[^\\w$.])${tr}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
```

#### 2016. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21827-L21828` → after: `L21827-L21828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21827-L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21827-L21828) · [Before (L21827-L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21827-L21828)

```diff
-                                 Ke = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(ge) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(ge) && Ue.some((ee => new RegExp(`\\b${ee}`, "i").test(ge)));
-                               return "" !== Qe.trim() && Ke && (Ee = `${Ee} ${ge}`, Ne = fe + Fe), {
+                                 Nr = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Sr) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Sr) && Rr.some((rr => new RegExp(`\\b${rr}`, "i").test(Sr)));
+                               return "" !== br.trim() && Nr && (Kr = `${Kr} ${Sr}`, Cr = sr + kr), {
```

#### 2017. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21839` → after: `L21839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21839) · [Before (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21839)

```diff
-                                 const Ne = null !== (fe = null === (Ee = Pe[Be + 1]) || void 0 === Ee ? void 0 : Ee.start) && void 0 !== fe ? fe : ee.length,
+                                 const Cr = null !== (sr = null === (Kr = tr[pr + 1]) || void 0 === Kr ? void 0 : Kr.start) && void 0 !== sr ? sr : rr.length,
```

#### 2018. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21863-L21864` → after: `L21863-L21864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21863-L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21863-L21864) · [Before (L21863-L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21863-L21864)

```diff
-                               const Me = `\`${ee.event}\``;
-                               return ee.clusterShare >= 90 ? `where your ${Me} events happen` : ee.clusterShare >= 50 ? `where most of your ${Me} events happen` : `where the most ${Me} events happen`
+                               const Lr = `\`${rr.event}\``;
+                               return rr.clusterShare >= 90 ? `where your ${Lr} events happen` : rr.clusterShare >= 50 ? `where most of your ${Lr} events happen` : `where the most ${Lr} events happen`
```

#### 2019. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21873-L21874` → after: `L21873-L21874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21873-L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21873-L21874) · [Before (L21873-L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21873-L21874)

```diff
-                               const Ne = (null !== (Be = null === (fe = ee.match(/`/g)) || void 0 === fe ? void 0 : fe.length) && void 0 !== Be ? Be : 0) % 2 === 1,
-                                 Qe = !Ly.test(ee) || /\/\/|\/\*/.test(ee) || Ne ? null : null !== (Ee = (0, YE.c)(ee, yy, (0, YE.e)("\\w."))[0]) && void 0 !== Ee ? Ee : null;
+                               const Cr = (null !== (pr = null === (sr = rr.match(/`/g)) || void 0 === sr ? void 0 : sr.length) && void 0 !== pr ? pr : 0) % 2 === 1,
+                                 br = !WW.test(rr) || /\/\/|\/\*/.test(rr) || Cr ? null : null !== (Kr = (0, IK.e)(rr, JW, (0, IK.l)("\\w."))[0]) && void 0 !== Kr ? Kr : null;
```

#### 2020. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21882` → after: `L21882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21882) · [Before (L21882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21882)

```diff
-                                   return 1 !== Be.length ? null : `your ${"spawn"===Be[0].place?"spawn point":"lobby"} from ${Be[0].from}`
+                                   return 1 !== pr.length ? null : `your ${"spawn"===pr[0].place?"spawn point":"lobby"} from ${pr[0].from}`
```

#### 2021. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21884` → after: `L21884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21884) · [Before (L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21884)

```diff
-                               return null === ge ? ee : (Pe.add(Fe), `${ee.trimEnd()} // ${ge}`)
+                               return null === Sr ? rr : (tr.add(kr), `${rr.trimEnd()} // ${Sr}`)
```

#### 2022. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21888-L21889` → after: `L21888-L21889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21888-L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21888-L21889) · [Before (L21888-L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21888-L21889)

```diff
-                               const [Pe, Be] = ee.event.split(": "), fe = MN(Pe).every((ee => "death" === XZ(ee))) ? void 0 === Be || "" === Be ? "deaths" : "fall" === XZ(Be) ? "falls" : `${Be} deaths` : `\`${ee.event}\` events`;
-                               return Me || "" === ee.category ? fe : `${fe} in ${ee.category}`
+                               const [tr, pr] = rr.event.split(": "), sr = pC(tr).every((rr => "death" === Fw(rr))) ? void 0 === pr || "" === pr ? "deaths" : "fall" === Fw(pr) ? "falls" : `${pr} deaths` : `\`${rr.event}\` events`;
+                               return Lr || "" === rr.category ? sr : `${sr} in ${rr.category}`
```

#### 2023. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21916` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21916) · [Before (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21916)

```diff
-                                 const Ne = ee.markdown.split("\n").map((ee => bF.test(ee) ? (Pe = !Pe, ee) : Pe ? qy(ee, Me, Be) : /^\s*#/.test(ee) ? ee : function(ee, Me, Pe) {
+                                 const Cr = rr.markdown.split("\n").map((rr => uk.test(rr) ? (tr = !tr, rr) : tr ? XW(rr, Lr, pr) : /^\s*#/.test(rr) ? rr : function(rr, Lr, tr) {
```

#### 2024. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21928` → after: `L21928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21928) · [Before (L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21928)

```diff
-                                           Qe = !/[\w$]/.test(null !== (Pe = ee[Ee]) && void 0 !== Pe ? Pe : "") && !(/^[\w$]/.test(Me) && /[\w$]/.test(null !== (Be = ee[fe - 1]) && void 0 !== Be ? Be : "")),
+                                           br = !/[\w$]/.test(null !== (tr = rr[Kr]) && void 0 !== tr ? tr : "") && !(/^[\w$]/.test(Lr) && /[\w$]/.test(null !== (pr = rr[sr - 1]) && void 0 !== pr ? pr : "")),
```

#### 2025. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21943` → after: `L21943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21943) · [Before (L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21943)

```diff
-                                       text: ` (${Fe.note})`
+                                       text: ` (${kr.note})`
```

#### 2026. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21963` → after: `L21963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21963) · [Before (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21963)

```diff
-                                         text: ` (the spot with the most ${zy(Ke,Pe.isOneCategory)})`
+                                         text: ` (the spot with the most ${MW(Nr,tr.isOneCategory)})`
```

#### 2027. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21975` → after: `L21975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21975) · [Before (L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21975)

```diff
-                                 return Ee ||= Ne !== ee.markdown, Ne === ee.markdown ? ee : {
+                                 return Kr ||= Cr !== rr.markdown, Cr === rr.markdown ? rr : {
```

#### 2028. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21989-L21990` → after: `L21989-L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21989-L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21989-L21990) · [Before (L21989-L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21989-L21990)

```diff
-                               eL = new RegExp(String.raw`^\s*,?\s*${ty}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                               ML = new RegExp(String.raw`\b${ty}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                               UW = new RegExp(String.raw`^\s*,?\s*${zW}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                               rP = new RegExp(String.raw`\b${zW}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2029. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21993-L21994` → after: `L21993-L21994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21993-L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21993-L21994) · [Before (L21993-L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21993-L21994)

```diff
-                               fL = new RegExp(String.raw`${BL}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                               EL = new RegExp(String.raw`${BL}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                               pP = new RegExp(String.raw`${tP}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                               sP = new RegExp(String.raw`${tP}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2030. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L21999-L22000` → after: `L21999-L22000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR21999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L21999-L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L21999-L22000) · [Before (L21999-L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L21999-L22000)

```diff
-                                 [new RegExp(String.raw`(${QL})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                                 [new RegExp(String.raw`(${QL}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                                 [new RegExp(String.raw`(${CP})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                                 [new RegExp(String.raw`(${CP}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2031. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22017` → after: `L22017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22017) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22017)

```diff
-                               if (1 !== new Set(fe.map((ee => `${ee.category}\n${UL(ee.event)}`))).size) return null;
+                               if (1 !== new Set(sr.map((rr => `${rr.category}\n${SP(rr.event)}`))).size) return null;
```

#### 2032. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22032-L22033` → after: `L22032-L22033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22032-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22032-L22033) · [Before (L22032-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22032-L22033)

```diff
-                                       Pe = `${ee.x},${ee.z}`,
-                                       Ue = null !== (Ee = Be.get(Pe)) && void 0 !== Ee ? Ee : {
+                                       tr = `${rr.x},${rr.z}`,
+                                       Rr = null !== (Kr = pr.get(tr)) && void 0 !== Kr ? Kr : {
```

#### 2033. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22039` → after: `L22039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22039) · [Before (L22039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22039)

```diff
-                                         y: null !== (Ne = ee.y) && void 0 !== Ne ? Ne : 0,
+                                         y: null !== (Cr = rr.y) && void 0 !== Cr ? Cr : 0,
```

#### 2034. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22043` → after: `L22043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22043) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22043)

```diff
-                                     if (Ue.count += Me, Ue.sumX += (null !== (Qe = ee.centreX) && void 0 !== Qe ? Qe : ee.x + fe) * Me, Ue.sumZ += (null !== (Fe = ee.centreZ) && void 0 !== Fe ? Fe : ee.z + fe) * Me, Me > Ue.yCount) Ue.y = null !== (ge = ee.y) && void 0 !== ge ? g … [truncated]
+                                     if (Rr.count += Lr, Rr.sumX += (null !== (br = rr.centreX) && void 0 !== br ? br : rr.x + sr) * Lr, Rr.sumZ += (null !== (kr = rr.centreZ) && void 0 !== kr ? kr : rr.z + sr) * Lr, Lr > Rr.yCount) Rr.y = null !== (Sr = rr.y) && void 0 !== Sr ? S … [truncated]
```

#### 2035. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22083` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22083) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22083)

```diff
-                                 return Me ? cZ(ee) : `x ${Math.round(ee.centreX)}, z ${Math.round(ee.centreZ)}`
+                                 return Lr ? hw(rr) : `x ${Math.round(rr.centreX)}, z ${Math.round(rr.centreZ)}`
```

#### 2036. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22088` → after: `L22088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22088) · [Before (L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22088)

```diff
-                                 return Me === Pe ? `${Me}` : `${Me} to ${Pe}`
+                                 return Lr === tr ? `${Lr}` : `${Lr} to ${tr}`
```

#### 2037. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22090` → after: `L22090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22090) · [Before (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22090)

```diff
-                               return `x ${Be(Pe.map((ee=>Math.round(ee.centreX))))}, z ${Be(Pe.map((ee=>Math.round(ee.centreZ))))}`
+                               return `x ${pr(tr.map((rr=>Math.round(rr.centreX))))}, z ${pr(tr.map((rr=>Math.round(rr.centreZ))))}`
```

#### 2038. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22099` → after: `L22099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22099) · [Before (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22099)

```diff
-                               }, Ee = Me.reduce(((ee, Me) => fe(Me) < fe(ee) ? Me : ee));
+                               }, Kr = Lr.reduce(((rr, Lr) => sr(Lr) < sr(rr) ? Lr : rr));
```

#### 2039. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22111` → after: `L22111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22111) · [Before (L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22111)

```diff
-                                   for (const Be of Me) null !== Be.event && Be.words.includes(ee) && Pe.set(`${Be.category}\n${UL(Be.event)}`, ee)
+                                   for (const pr of Lr) null !== pr.event && pr.words.includes(rr) && tr.set(`${pr.category}\n${SP(pr.event)}`, rr)
```

#### 2040. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22151` → after: `L22151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22151) · [Before (L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22151)

```diff
-                                 const Ue = 0 === Me.length ? Fe : function(ee, Me, Pe, Be) {
+                                 const Rr = 0 === Lr.length ? kr : function(rr, Lr, tr, pr) {
```

#### 2041. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22191` → after: `L22191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22191) · [Before (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22191)

```diff
-                                               Qe = ee.slice(0, Ze) + De.slice(null !== (ie = null === Ne || void 0 === Ne ? void 0 : Ne[0].length) && void 0 !== ie ? ie : 0);
+                                               br = rr.slice(0, wr) + cr.slice(null !== (qr = null === Cr || void 0 === Cr ? void 0 : Cr[0].length) && void 0 !== qr ? qr : 0);
```

#### 2042. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22196` → after: `L22196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22196) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22196)

```diff
-                                                 Fe = null === Ne || Pe ? "" : fe ? null !== (de = Ne[1]) && void 0 !== de ? de : "" : `${null!==(me=Ne[1])&&void 0!==me?me:""}, where ${Me.clusterShare}% of \`${Me.event}\` events happen`;
+                                                 kr = null === Cr || tr ? "" : sr ? null !== (Br = Cr[1]) && void 0 !== Br ? Br : "" : `${null!==(ar=Cr[1])&&void 0!==ar?ar:""}, where ${Lr.clusterShare}% of \`${Lr.event}\` events happen`;
```

#### 2043. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22208-L22209` → after: `L22208-L22209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22208-L22209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22208-L22209) · [Before (L22208-L22209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22208-L22209)

```diff
-                                             ve = null !== (Qe = null === be || void 0 === be ? void 0 : be[1]) && void 0 !== Qe ? Qe : null === (Fe = ML.exec(Ie)) || void 0 === Fe ? void 0 : Fe[1],
-                                             ne = null !== (ge = null === (Ue = OL.exec(De.slice(null !== (Ke = null === be || void 0 === be ? void 0 : be[0].length) && void 0 !== Ke ? Ke : 0))) || void 0 === Ue ? void 0 : Ue[1]) && void 0 !== ge ? ge : "",
+                                             fr = null !== (br = null === lr || void 0 === lr ? void 0 : lr[1]) && void 0 !== br ? br : null === (kr = rP.exec(gr)) || void 0 === kr ? void 0 : kr[1],
+                                             ur = null !== (Sr = null === (Rr = aP.exec(cr.slice(null !== (Nr = null === lr || void 0 === lr ? void 0 : lr[0].length) && void 0 !== Nr ? Nr : 0))) || void 0 === Rr ? void 0 : Rr[1]) && void 0 !== Sr ? Sr : "",
```

#### 2044. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22214` → after: `L22214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22214) · [Before (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22214)

```diff
-                                               return uL(ee, Ze, Se + (null !== (Me = null === be || void 0 === be ? void 0 : be[0].length) && void 0 !== Me ? Me : 0), Ae, Be)
+                                               return ZP(rr, wr, xr + (null !== (Lr = null === lr || void 0 === lr ? void 0 : lr[0].length) && void 0 !== Lr ? Lr : 0), Hr, pr)
```

#### 2045. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22248` → after: `L22248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22248) · [Before (L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22248)

```diff
-                                             to: ` at ${iL(Ne,!1)}`,
+                                             to: ` at ${yP(Cr,!1)}`,
```

#### 2046. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22324` → after: `L22324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22324) · [Before (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22324)

```diff
-                                     return null === Me ? null : "-" === ee.text ? -Me : Me
+                                     return null === Lr ? null : "-" === rr.text ? -Lr : Lr
```

#### 2047. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22340` → after: `L22340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22340) · [Before (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22340)

```diff
-                                     ee = Me ? ee / Ee : ee * Ee
+                                     rr = Lr ? rr / Kr : rr * Kr
```

#### 2048. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22351` → after: `L22351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22351) · [Before (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22351)

```diff
-                                     ee = Me ? ee - fe : ee + fe
+                                     rr = Lr ? rr - sr : rr + sr
```

#### 2049. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22356` → after: `L22356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22356) · [Before (L22356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22356)

```diff
-                               return null !== Qe && Pe === Me.length && Number.isFinite(Qe) ? Qe : null
+                               return null !== br && tr === Lr.length && Number.isFinite(br) ? br : null
```

#### 2050. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22362` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22362) · [Before (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22362)

```diff
-                             const IL = `\\b(${YK})\\b`,
+                             const jP = `\\b(${XN})\\b`,
```

#### 2051. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22364-L22365` → after: `L22364-L22365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22364-L22365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22364-L22365) · [Before (L22364-L22365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22364-L22365)

```diff
-                               bL = new RegExp(`${IL}${`((?:(?!\\b(?:${YK})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${DL}\\s+to\\s+|${DL}\\s*(?:\u2192|->)\\s*)${DL}`, "gi"),
-                               vL = new RegExp(`${IL}[*_]*\\s+${DL}\\s+to\\s+${DL}`, "gi"),
+                               cP = new RegExp(`${jP}${`((?:(?!\\b(?:${XN})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${gP}\\s+to\\s+|${gP}\\s*(?:\u2192|->)\\s*)${gP}`, "gi"),
+                               lP = new RegExp(`${jP}[*_]*\\s+${gP}\\s+to\\s+${gP}`, "gi"),
```

#### 2052. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22382` → after: `L22382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22382) · [Before (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22382)

```diff
-                                 if ((null !== (Me = ee.slice(0, Fe).match(/`/g)) && void 0 !== Me ? Me : []).length % 2 === 1) return Qe;
+                                 if ((null !== (Lr = rr.slice(0, kr).match(/`/g)) && void 0 !== Lr ? Lr : []).length % 2 === 1) return br;
```

#### 2053. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22384` → after: `L22384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22384) · [Before (L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22384)

```diff
-                                 return null === Ue || Ue === Qe ? Qe : (Be++, Ue)
+                                 return null === Rr || Rr === br ? br : (pr++, Rr)
```

#### 2054. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22405` → after: `L22405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22405) · [Before (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22405)

```diff
-                                 for (const Be of null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.constants) && void 0 !== Pe ? Pe : []) {
+                                 for (const pr of null !== (tr = null === rr || void 0 === rr ? void 0 : rr.constants) && void 0 !== tr ? tr : []) {
```

#### 2055. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22418` → after: `L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22418) · [Before (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22418)

```diff
-                                     const [Pe, Be, fe, Ee, Ne, Qe] = ee, Fe = null !== Ee && void 0 !== Ee ? Ee : Ne;
+                                     const [tr, pr, sr, Kr, Cr, br] = rr, kr = null !== Kr && void 0 !== Kr ? Kr : Cr;
```

#### 2056. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22430` → after: `L22430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22430) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22430)

```diff
-                                       ge = AL.test(Fe) ? null !== (Be = Pe.get(Fe)) && void 0 !== Be ? Be : null : SL(Ne),
+                                       Sr = uP.test(kr) ? null !== (pr = tr.get(kr)) && void 0 !== pr ? pr : null : wP(Cr),
```

#### 2057. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22437` → after: `L22437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22437) · [Before (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22437)

```diff
-                                 markdown: 0 === fe ? ee : Ee.join("\n"),
+                                 markdown: 0 === sr ? rr : Kr.join("\n"),
```

#### 2058. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22453` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22453) · [Before (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22453)

```diff
-                                 return yL(ee) && (null !== (Me = ee.match(/\p{L}/gu)) && void 0 !== Me ? Me : []).length >= 4
+                                 return JP(rr) && (null !== (Lr = rr.match(/\p{L}/gu)) && void 0 !== Lr ? Lr : []).length >= 4
```

#### 2059. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22459` → after: `L22459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22459) · [Before (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22459)

```diff
-                                   return ee.length < GL ? null : `${ee.replace(/\.+$/,"")}\u2026`
+                                   return rr.length < DP ? null : `${rr.replace(/\.+$/,"")}\u2026`
```

#### 2060. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22464` → after: `L22464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22464) · [Before (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22464)

```diff
-                                 return `${(fe>XL/2?Be.slice(0,fe):Be).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                                 return `${(sr>iP/2?pr.slice(0,sr):pr).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2061. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22467` → after: `L22467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22467) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22467)

```diff
-                                 words: `"${Me}"`,
+                                 words: `"${Lr}"`,
```

#### 2062. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22485` → after: `L22485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22485) · [Before (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22485)

```diff
-                                   return null !== (Me = ee.messages) && void 0 !== Me ? Me : ee.playerText.map((ee => ({
+                                   return null !== (Lr = rr.messages) && void 0 !== Lr ? Lr : rr.playerText.map((rr => ({
```

#### 2063. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22509` → after: `L22509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22509) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22509)

```diff
-                               const fe = CL(null !== (Me = ee.messages) && void 0 !== Me ? Me : [], (ee => {
+                               const sr = PP(null !== (Lr = rr.messages) && void 0 !== Lr ? Lr : [], (rr => {
```

#### 2064. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22520` → after: `L22520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22520) · [Before (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22520)

```diff
-                               const Pe = CL(null !== (Me = ee.messages) && void 0 !== Me ? Me : [], (ee => {
+                               const tr = PP(null !== (Lr = rr.messages) && void 0 !== Lr ? Lr : [], (rr => {
```

#### 2065. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22533` → after: `L22533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22533) · [Before (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22533)

```diff
-                               const Pe = CL(null !== (Me = ee.messages) && void 0 !== Me ? Me : [], (ee => {
+                               const tr = PP(null !== (Lr = rr.messages) && void 0 !== Lr ? Lr : [], (rr => {
```

#### 2066. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22550` → after: `L22550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22550) · [Before (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22550)

```diff
-                                     values: (null !== (Me = ee[2]) && void 0 !== Me ? Me : "").split(/,\s*/).filter((ee => "" !== ee.trim()))
+                                     values: (null !== (Lr = rr[2]) && void 0 !== Lr ? Lr : "").split(/,\s*/).filter((rr => "" !== rr.trim()))
```

#### 2067. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22554` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22554) · [Before (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22554)

```diff
-                               return Pe.length > 0 ? Pe : ee.events
+                               return tr.length > 0 ? tr : rr.events
```

#### 2068. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22573` → after: `L22573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22573) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22573)

```diff
-                                   return 0 === Pe.length ? null : Pe.length < ee.length ? `${Pe.join(", ")}, \u2026` : Pe.join(", ")
+                                   return 0 === tr.length ? null : tr.length < rr.length ? `${tr.join(", ")}, \u2026` : tr.join(", ")
```

#### 2069. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22576` → after: `L22576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22576) · [Before (L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22576)

```diff
-                                 words: `(${Be})`,
+                                 words: `(${pr})`,
```

#### 2070. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22603` → after: `L22603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22603) · [Before (L22603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22603)

```diff
-                                 words: `${Be.replace(/(^|\s)([a-z])/g,((ee,Me,Pe)=>Me+Pe.toUpperCase()))}${/\bboss$/.test(Be)?"":" boss"}`,
+                                 words: `${pr.replace(/(^|\s)([a-z])/g,((rr,Lr,tr)=>Lr+tr.toUpperCase()))}${/\bboss$/.test(pr)?"":" boss"}`,
```

#### 2071. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22612` → after: `L22612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22612) · [Before (L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22612)

```diff
-                               tL = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${hL}?|(?:ROUND|MATCH|GAME)${hL}|TIME_?LIMIT${hL}?)$`),
+                               zP = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${VP}?|(?:ROUND|MATCH|GAME)${VP}|TIME_?LIMIT${VP}?)$`),
```

#### 2072. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22621` → after: `L22621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22621) · [Before (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22621)

```diff
-                                 Ee = /MS\b|MILLI/.test(fe) || /\*\s*1000\b/.test(Me) ? Be / 1e3 : /SEC/.test(fe) ? Be : /MIN/.test(fe) ? 60 * Be : null;
+                                 Kr = /MS\b|MILLI/.test(sr) || /\*\s*1000\b/.test(Lr) ? pr / 1e3 : /SEC/.test(sr) ? pr : /MIN/.test(sr) ? 60 * pr : null;
```

#### 2073. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22623` → after: `L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22623) · [Before (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22623)

```diff
-                               if (Ee < 60) return `${Ee} second${1===Ee?"":"s"}`;
+                               if (Kr < 60) return `${Kr} second${1===Kr?"":"s"}`;
```

#### 2074. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22625` → after: `L22625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22625) · [Before (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22625)

```diff
-                               return Number.isInteger(2 * Ne) ? `${Ne} minute${1===Ne?"":"s"}` : null
+                               return Number.isInteger(2 * Cr) ? `${Cr} minute${1===Cr?"":"s"}` : null
```

#### 2075. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22643` → after: `L22643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22643) · [Before (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22643)

```diff
-                                 words: `\`${Be} = ${fe}\``,
+                                 words: `\`${pr} = ${sr}\``,
```

#### 2076. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22687-L22688` → after: `L22687-L22688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22687-L22688) · [Before (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22687-L22688)

```diff
-                                   ke = `${Ke?"Your":"your"} ${ge} ${Pe.words}`
-                                 } else if ("boss" === Me) ke = `${Fe} ${ge}${Pe.words}`;
+                                   yr = `${Nr?"Your":"your"} ${Sr} ${tr.words}`
+                                 } else if ("boss" === Lr) yr = `${kr} ${Sr}${tr.words}`;
```

#### 2077. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22691` → after: `L22691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22691) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22691)

```diff
-                                   const Me = null !== (fe = Pe.length) && void 0 !== fe ? fe : null,
+                                   const Lr = null !== (sr = tr.length) && void 0 !== sr ? sr : null,
```

#### 2078. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22693-L22696` → after: `L22693-L22696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22693-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22693-L22696) · [Before (L22693-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22693-L22696)

```diff
-                                     Ee = null !== Be && (0, YE.c)(ee, new RegExp(`${Be.replace(".","\\.")}(?![\\d.])`), (0, YE.e)("\\d.")).length > 0;
-                                   ke = `${Fe} ${ge} (${null===Me||Ee?Pe.words:`${Pe.words.slice(0,-1)} // ${Me}\``})`
-                                 } else ke = `${Ke?"Your":"your"} ${ge} (${Pe.words})`;
-                                 return `${ee.slice(0,Ne)}${ke}${ee.slice(Qe)}`
+                                     Kr = null !== pr && (0, IK.e)(rr, new RegExp(`${pr.replace(".","\\.")}(?![\\d.])`), (0, IK.l)("\\d.")).length > 0;
+                                   yr = `${kr} ${Sr} (${null===Lr||Kr?tr.words:`${tr.words.slice(0,-1)} // ${Lr}\``})`
+                                 } else yr = `${Nr?"Your":"your"} ${Sr} (${tr.words})`;
+                                 return `${rr.slice(0,Cr)}${yr}${rr.slice(br)}`
```

#### 2079. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22768` → after: `L22768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22768) · [Before (L22768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22768)

```diff
-                               return ee.length > UC ? `${sE(ee,UC-1).trimEnd()}\u2026` : ee
+                               return rr.length > So ? `${UK(rr,So-1).trimEnd()}\u2026` : rr
```

#### 2080. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22773` → after: `L22773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22773) · [Before (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22773)

```diff
-                               const Ee = null !== (Pe = ee.messages) && void 0 !== Pe ? Pe : [],
+                               const Kr = null !== (tr = rr.messages) && void 0 !== tr ? tr : [],
```

#### 2081. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22777` → after: `L22777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22777) · [Before (L22777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22777)

```diff
-                                   return void 0 === ee ? null : null !== (Me = null === (Pe = /\bapi\.(\w+)/.exec(ee)) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : null
+                                   return void 0 === rr ? null : null !== (Lr = null === (tr = /\bapi\.(\w+)/.exec(rr)) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : null
```

#### 2082. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22779` → after: `L22779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22779) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22779)

```diff
-                               return null !== (Be = null !== (fe = Qe.find((ee => /\bwelcome\b/i.test(ee.text)))) && void 0 !== fe ? fe : Qe[0]) && void 0 !== Be ? Be : null
+                               return null !== (pr = null !== (sr = br.find((rr => /\bwelcome\b/i.test(rr.text)))) && void 0 !== sr ? sr : br[0]) && void 0 !== pr ? pr : null
```

#### 2083. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22807` → after: `L22807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22807) · [Before (L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22807)

```diff
-                                   Qe = null === Ne ? Me : Me.slice(Ne[0].length);
+                                   br = null === Cr ? Lr : Lr.slice(Cr[0].length);
```

#### 2084. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22809` → after: `L22809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22809) · [Before (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22809)

```diff
-                                   IC.test(Qe) || !Be.isAddStep(Qe) ? Ee.push(Me) : fe || (Ee.push(`${Ne[1]}${Be.change}`), fe = !0);
+                                   jo.test(br) || !pr.isAddStep(br) ? Kr.push(Lr) : sr || (Kr.push(`${Cr[1]}${pr.change}`), sr = !0);
```

#### 2085. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22812` → after: `L22812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22812) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22812)

```diff
-                                 const Fe = (0, YE.u)(Qe, /\s+(?=[A-Z`"])/g, (0, YE.o)(".!?")).flatMap((ee => !Be.isAddSentence(ee) || IC.test(ee) ? [ee] : fe ? [] : (fe = !0, [Be.change])));
+                                 const kr = (0, IK.z)(br, /\s+(?=[A-Z`"])/g, (0, IK.u)(".!?")).flatMap((rr => !pr.isAddSentence(rr) || jo.test(rr) ? [rr] : sr ? [] : (sr = !0, [pr.change])));
```

#### 2086. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22824` → after: `L22824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22824) · [Before (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22824)

```diff
-                               Ee[ge] = `${Tu.exec(Ee[ge])[1]}replace the line \`${Be.replacedLine}\``;
+                               Kr[Sr] = `${ov.exec(Kr[Sr])[1]}replace the line \`${pr.replacedLine}\``;
```

#### 2087. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22834-L22835` → after: `L22834-L22835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22834-L22835) · [Before (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22834-L22835)

```diff
-                                   const Qe = (null !== (Pe = Ue.get(fe)) && void 0 !== Pe ? Pe : 0) + 1;
-                                   return Ue.set(fe, Qe), `${Be[1]}${Qe}${Be[3]}${ee.slice(Be[0].length)}`
+                                   const br = (null !== (tr = Rr.get(sr)) && void 0 !== tr ? tr : 0) + 1;
+                                   return Rr.set(sr, br), `${pr[1]}${br}${pr[3]}${rr.slice(pr[0].length)}`
```

#### 2088. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22859-L22861` → after: `L22859-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22859-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22859-L22861) · [Before (L22859-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22859-L22861)

```diff
-                               wC = new RegExp(`^,?\\s*(?:that|which)\\s+(${oC})(?:s|es)?\\b\\s*`, "i"),
-                               JC = new RegExp(`^,?\\s*(${oC.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                               XC = new RegExp(`^,?\\s*to\\s+(${oC})\\b\\s*`, "i");
+                               Fo = new RegExp(`^,?\\s*(?:that|which)\\s+(${Yo})(?:s|es)?\\b\\s*`, "i"),
+                               io = new RegExp(`^,?\\s*(${Yo.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                               no = new RegExp(`^,?\\s*to\\s+(${Yo})\\b\\s*`, "i");
```

#### 2089. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22875` → after: `L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22875) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22875)

```diff
-                                   fe = null !== (Pe = aC[Be]) && void 0 !== Pe ? Pe : aC[`${Be}e`];
+                                   sr = null !== (tr = Eo[pr]) && void 0 !== tr ? tr : Eo[`${pr}e`];
```

#### 2090. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22908` → after: `L22908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22908) · [Before (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22908)

```diff
-                                 Qe = null !== (Me = null === (Pe = KC.exec(Ne)) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : "",
+                                 br = null !== (Lr = null === (tr = Ro.exec(Cr)) || void 0 === tr ? void 0 : tr[0]) && void 0 !== Lr ? Lr : "",
```

#### 2091. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22910` → after: `L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22910) · [Before (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22910)

```diff
-                                 ge = null !== (Be = null === (fe = kC.exec(Fe)) || void 0 === fe ? void 0 : fe[0]) && void 0 !== Be ? Be : "";
+                                 Sr = null !== (pr = null === (sr = No.exec(kr)) || void 0 === sr ? void 0 : sr[0]) && void 0 !== pr ? pr : "";
```

#### 2092. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22912` → after: `L22912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22912) · [Before (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22912)

```diff
-                                 head: `${Ee[0]}${Qe}`,
+                                 head: `${Kr[0]}${br}`,
```

#### 2093. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22923` → after: `L22923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22923) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22923)

```diff
-                               if (null === Ee || nC.test(null !== (Pe = Ee[1]) && void 0 !== Pe ? Pe : "")) return null;
+                               if (null === Kr || uo.test(null !== (tr = Kr[1]) && void 0 !== tr ? tr : "")) return null;
```

#### 2094. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22927` → after: `L22927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22927) · [Before (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22927)

```diff
-                               Ne = Ne.slice(null !== (Be = null === Qe || void 0 === Qe ? void 0 : Qe[0].length) && void 0 !== Be ? Be : 0);
+                               Cr = Cr.slice(null !== (pr = null === br || void 0 === br ? void 0 : br[0].length) && void 0 !== pr ? pr : 0);
```

#### 2095. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22930` → after: `L22930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22930) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22930)

```diff
-                               if (null === Fe) return /\bwelcome\b/i.test(null !== (ge = Ee[1]) && void 0 !== ge ? ge : "") ? "drop" : null;
+                               if (null === kr) return /\bwelcome\b/i.test(null !== (Sr = Kr[1]) && void 0 !== Sr ? Sr : "") ? "drop" : null;
```

#### 2096. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22932-L22933` → after: `L22932-L22933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22932-L22933) · [Before (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22932-L22933)

```diff
-                                 Ke = `change your welcome message ("${mC(Me.text)}") so it also ${Fe.verb} ${Fe.after}`;
-                               return `${fe.head}${Ue}${""===Ue&&/^[A-Z]/.test(fe.text)?`C${Ke.slice(1)}`:Ke}`
+                                 Nr = `change your welcome message ("${Bo(Lr.text)}") so it also ${kr.verb} ${kr.after}`;
+                               return `${sr.head}${Rr}${""===Rr&&/^[A-Z]/.test(sr.text)?`C${Nr.slice(1)}`:Nr}`
```

#### 2097. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22950` → after: `L22950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22950) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22950)

```diff
-                               const Fe = (null !== (Be = null !== (fe = null !== (Ee = Qe[1]) && void 0 !== Ee ? Ee : Qe[2]) && void 0 !== fe ? fe : Qe[3]) && void 0 !== Be ? Be : Qe[4]).trim(),
+                               const kr = (null !== (pr = null !== (sr = null !== (Kr = br[1]) && void 0 !== Kr ? Kr : br[2]) && void 0 !== sr ? sr : br[3]) && void 0 !== pr ? pr : br[4]).trim(),
```

#### 2098. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22961` → after: `L22961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22961) · [Before (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22961)

```diff
-                               return null === Ke ? "drop" : `${Ne.head}Your shop already has "${Fe}": make it ${YC[Ke[1].toLowerCase()]}${Ue.slice(Ke[0].length)}`
+                               return null === Nr ? "drop" : `${Cr.head}Your shop already has "${kr}": make it ${Ao[Nr[1].toLowerCase()]}${Rr.slice(Nr[0].length)}`
```

#### 2099. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22972-L22973` → after: `L22972-L22973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22972-L22973) · [Before (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22972-L22973)

```diff
-                               const Fe = iC(null !== (Pe = null !== (Be = null !== (fe = Qe[1]) && void 0 !== fe ? fe : Qe[2]) && void 0 !== Be ? Be : Qe[3]) && void 0 !== Pe ? Pe : Qe[4]),
-                                 ge = (null !== (Ee = Me.calls) && void 0 !== Ee ? Ee : []).flatMap((ee => {
+                               const kr = yo(null !== (tr = null !== (pr = null !== (sr = br[1]) && void 0 !== sr ? sr : br[2]) && void 0 !== pr ? pr : br[3]) && void 0 !== tr ? tr : br[4]),
+                                 Sr = (null !== (Kr = Lr.calls) && void 0 !== Kr ? Kr : []).flatMap((rr => {
```

#### 2100. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22975` → after: `L22975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22975) · [Before (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22975)

```diff
-                                   return "giveItem" === ee.name && iC(null !== (Me = ee.strings[0]) && void 0 !== Me ? Me : "") === Fe ? [fg(ee.where)] : []
+                                   return "giveItem" === rr.name && yo(null !== (Lr = rr.strings[0]) && void 0 !== Lr ? Lr : "") === kr ? [bS(rr.where)] : []
```

#### 2101. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22982` → after: `L22982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22982) · [Before (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22982)

```diff
-                               return ge.length > 0 && (0 === Ue.size ? !Ke : [...Ue].every((ee => ge.includes(ee))))
+                               return Sr.length > 0 && (0 === Rr.size ? !Nr : [...Rr].every((rr => Sr.includes(rr))))
```

#### 2102. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22991` → after: `L22991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22991) · [Before (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22991)

```diff
-                               const Qe = (null !== (Pe = Me.calls) && void 0 !== Pe ? Pe : []).filter((ee => ee.strings.some((ee => /leaderboard/i.test(ee)))));
+                               const br = (null !== (tr = Lr.calls) && void 0 !== tr ? tr : []).filter((rr => rr.strings.some((rr => /leaderboard/i.test(rr)))));
```

#### 2103. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L22995-L22996` → after: `L22995-L22996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR22995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L22995-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L22995-L22996) · [Before (L22995-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L22995-L22996)

```diff
-                                 return /\bkills?\s*:/i.test(null !== (Me = ee.line) && void 0 !== Me ? Me : "")
-                               })) || (null !== (Fe = Me.messages) && void 0 !== Fe ? Fe : []).some((ee => {
+                                 return /\bkills?\s*:/i.test(null !== (Lr = rr.line) && void 0 !== Lr ? Lr : "")
+                               })) || (null !== (kr = Lr.messages) && void 0 !== kr ? kr : []).some((rr => {
```

#### 2104. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23005` → after: `L23005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23005) · [Before (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23005)

```diff
-                                 return (null !== (Me = ee.line) && void 0 !== Me ? Me : "").toLowerCase().includes(ge)
+                                 return (null !== (Lr = rr.line) && void 0 !== Lr ? Lr : "").toLowerCase().includes(Sr)
```

#### 2105. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23042` → after: `L23042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23042) · [Before (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23042)

```diff
-                                     Ze = ZC.test(`${Oe}\n${Re}`) || "" !== ue && ue === rC(me.text),
+                                     wr = vo.test(`${er}\n${Zr}`) || "" !== vr && vr === xo(ar.text),
```

#### 2106. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23045` → after: `L23045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23045) · [Before (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23045)

```diff
-                                   const re = Ze ? de.trim() : /[.!?]$/.test(me.text.trim()) ? `${me.text.trim()} ${Se}` : `${me.text.trim()}. ${Se}`,
+                                   const jr = wr ? Br.trim() : /[.!?]$/.test(ar.text.trim()) ? `${ar.text.trim()} ${xr}` : `${ar.text.trim()}. ${xr}`,
```

#### 2107. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23049-L23050` → after: `L23049-L23050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23049-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23049-L23050) · [Before (L23049-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23049-L23050)

```diff
-                                     ve = `${me.line.slice(0,De.start)}${hE(re,De.quote)}${me.line.slice(De.end)}`,
-                                     ne = `Change your welcome message ("${mC(me.text)}") to "${re}".`,
+                                     fr = `${ar.line.slice(0,cr.start)}${rC(jr,cr.quote)}${ar.line.slice(cr.end)}`,
+                                     ur = `Change your welcome message ("${Bo(ar.text)}") to "${jr}".`,
```

#### 2108. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23058` → after: `L23058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23058) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23058)

```diff
-                                     newCode: [`${be}${ve}`],
+                                     newCode: [`${lr}${fr}`],
```

#### 2109. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23081` → after: `L23081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23081) · [Before (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23081)

```diff
-                                 if (bF.test(ee) && (ke = !ke), !ke && /^##\s/.test(ee) && (Ue = ue, Ke = /track|measure/i.test(ee)), null !== Qe && ue === Qe.start) ge.set(Ue, (null !== (me = ge.get(Ue)) && void 0 !== me ? me : 0) + 1);
+                                 if (uk.test(rr) && (yr = !yr), !yr && /^##\s/.test(rr) && (Rr = vr, Nr = /track|measure/i.test(rr)), null !== br && vr === br.start) Sr.set(Rr, (null !== (ar = Sr.get(Rr)) && void 0 !== ar ? ar : 0) + 1);
```

#### 2110. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23087` → after: `L23087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23087) · [Before (L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23087)

```diff
-                                 if (ge.set(Ue, (null !== (ie = ge.get(Ue)) && void 0 !== ie ? ie : 0) + 1), null !== Qe && ue > Qe.start && ue < Qe.end && /^\s*\d+[.)]/.test(ee)) {
+                                 if (Sr.set(Rr, (null !== (qr = Sr.get(Rr)) && void 0 !== qr ? qr : 0) + 1), null !== br && vr > br.start && vr < br.end && /^\s*\d+[.)]/.test(rr)) {
```

#### 2111. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23094-L23095` → after: `L23094-L23095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23094-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23094-L23095) · [Before (L23094-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23094-L23095)

```diff
-                                   Ze = null !== (de = null !== Ee && void 0 !== Ee ? Ee : Oe) && void 0 !== de ? de : null === Re ? null : "drop",
-                                   Se = null !== Ee ? "drop" === Ee ? "welcomeDropped" : "welcomeIdea" : null !== Oe ? "drop" === Oe ? "shopDropped" : "shopItem" : null !== Re && void 0 !== Re ? Re : "givenDropped";
+                                   wr = null !== (Br = null !== Kr && void 0 !== Kr ? Kr : er) && void 0 !== Br ? Br : null === Zr ? null : "drop",
+                                   xr = null !== Kr ? "drop" === Kr ? "welcomeDropped" : "welcomeIdea" : null !== er ? "drop" === er ? "shopDropped" : "shopItem" : null !== Zr && void 0 !== Zr ? Zr : "givenDropped";
```

#### 2112. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23107` → after: `L23107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23107) · [Before (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23107)

```diff
-                                 if ("drop" === ue.to) Oe.set(ue.section, (null !== (Re = Oe.get(ue.section)) && void 0 !== Re ? Re : 0) + 1)
+                                 if ("drop" === vr.to) er.set(vr.section, (null !== (Zr = er.get(vr.section)) && void 0 !== Zr ? Zr : 0) + 1)
```

#### 2113. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23160` → after: `L23160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23160) · [Before (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23160)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Pe}(?![\\p{L}\\p{N}])`, "iu").test(ee)
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${tr}(?![\\p{L}\\p{N}])`, "iu").test(rr)
```

#### 2114. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23173-L23174` → after: `L23173-L23174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23173-L23174) · [Before (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23173-L23174)

```diff
-                                   for (const [Ne] of(0, YE.c)(ee, /\/[a-z][\w-]*/gi, (0, YE.e)("\\w/"))) Be.push(Ne);
-                                 const fe = (null !== (Pe = Me.calls) && void 0 !== Pe ? Pe : []).flatMap((ee => /^createShopItem/.test(ee.name) && void 0 !== ee.strings[0] ? [ee.strings[0]] : [])),
+                                   for (const [Cr] of(0, IK.e)(rr, /\/[a-z][\w-]*/gi, (0, IK.l)("\\w/"))) pr.push(Cr);
+                                 const sr = (null !== (tr = Lr.calls) && void 0 !== tr ? tr : []).flatMap((rr => /^createShopItem/.test(rr.name) && void 0 !== rr.strings[0] ? [rr.strings[0]] : [])),
```

#### 2115. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23188` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23188) · [Before (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23188)

```diff
-                               return ee.length > eW ? `${ee.slice(0,eW-1).trimEnd()}\u2026` : ee
+                               return rr.length > LO ? `${rr.slice(0,LO-1).trimEnd()}\u2026` : rr
```

#### 2116. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23192` → after: `L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23192) · [Before (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23192)

```diff
-                               return /[.!?]$/.test(ee.trim()) ? ee.trim() : `${ee.trim()}.`
+                               return /[.!?]$/.test(rr.trim()) ? rr.trim() : `${rr.trim()}.`
```

#### 2117. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23205-L23207` → after: `L23205-L23207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23205-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23205-L23207) · [Before (L23205-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23205-L23207)

```diff
-                                     Ne = Ee[1][0] === Ee[1][0].toUpperCase() ? `${Be[0].toUpperCase()}${Be.slice(1)}` : Be,
-                                     Qe = `${null!==(Pe=Ee[2])&&void 0!==Pe?Pe:""}${Ee[3]}`;
-                                   return `${ee.slice(0,Ee.index)}${Ne} "${Me}" to your ${Qe}${ee.slice(Ee.index+Ee[0].length)}`
+                                     Cr = Kr[1][0] === Kr[1][0].toUpperCase() ? `${pr[0].toUpperCase()}${pr.slice(1)}` : pr,
+                                     br = `${null!==(tr=Kr[2])&&void 0!==tr?tr:""}${Kr[3]}`;
+                                   return `${rr.slice(0,Kr.index)}${Cr} "${Lr}" to your ${br}${rr.slice(Kr.index+Kr[0].length)}`
```

#### 2118. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23234` → after: `L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23234) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23234)

```diff
-                                 const Qe = (null !== (Be = Me.messages) && void 0 !== Be ? Be : []).filter((ee => void 0 !== ee.line && null !== FW(ee.line, ee.text) && !ee.text.includes("\u2026"))),
+                                 const br = (null !== (pr = Lr.messages) && void 0 !== pr ? pr : []).filter((rr => void 0 !== rr.line && null !== SO(rr.line, rr.text) && !rr.text.includes("\u2026"))),
```

#### 2119. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23239` → after: `L23239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23239) · [Before (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23239)

```diff
-                                   return null !== (ge = Qe.find((Me => Me.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ee))) && void 0 !== ge ? ge : null
+                                   return null !== (Sr = br.find((Lr => Lr.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === rr))) && void 0 !== Sr ? Sr : null
```

#### 2120. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23243` → after: `L23243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23243) · [Before (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23243)

```diff
-                                 const Ke = Qe.filter((ee => fg(ee.where) === Ue && new RegExp(`\\bapi\\.${Pe}\\s*\\(`).test(ee.line))),
+                                 const Nr = br.filter((rr => bS(rr.where) === Rr && new RegExp(`\\bapi\\.${tr}\\s*\\(`).test(rr.line))),
```

#### 2121. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23251` → after: `L23251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23251) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23251)

```diff
-                               if (0 === Ze.length || !PW.test(`${Re}\n${ue}`)) return null;
+                               if (0 === wr.length || !pO.test(`${Zr}\n${vr}`)) return null;
```

#### 2122. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23256` → after: `L23256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23256) · [Before (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23256)

```diff
-                                   if (null === Pe) return `${kW(ee)} ${kW(Me)}`;
+                                   if (null === tr) return `${qO(rr)} ${qO(Lr)}`;
```

#### 2123. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23258` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23258) · [Before (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23258)

```diff
-                                   return "" === Be ? `${Pe[1]} ${kW(Me)}` : `${Pe[1]} ${kW(Me)} ${Be}`
+                                   return "" === pr ? `${tr[1]} ${qO(Lr)}` : `${tr[1]} ${qO(Lr)} ${pr}`
```

#### 2124. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23262-L23263` → after: `L23262-L23263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23262-L23263) · [Before (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23262-L23263)

```diff
-                                 be = `${Oe.line.slice(0,Ie.start)}${hE(re,Ie.quote)}${Oe.line.slice(Ie.end)}`,
-                                 ve = `Change your ${/\bwelcome\b/i.test(Oe.text)?`welcome message ("${KW(Oe.text)}")`:`"${KW(Oe.text)}" message in ${fg(Oe.where)}`} so it also says "${Se}".`,
+                                 lr = `${er.line.slice(0,gr.start)}${rC(jr,gr.quote)}${er.line.slice(gr.end)}`,
+                                 fr = `Change your ${/\bwelcome\b/i.test(er.text)?`welcome message ("${yO(er.text)}")`:`"${yO(er.text)}" message in ${bS(er.where)}`} so it also says "${xr}".`,
```

#### 2125. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23272` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23272) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23272)

```diff
-                                 newCode: [`${De}${be}`],
+                                 newCode: [`${cr}${lr}`],
```

#### 2126. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23280` → after: `L23280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23280) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23280)

```diff
-                                 null !== Me && null !== Be && (ee[ae] = `${Me[0]}${Be[1]}${ve}`)
+                                 null !== Lr && null !== pr && (rr[Er] = `${Lr[0]}${pr[1]}${fr}`)
```

#### 2127. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23298` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23298) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23298)

```diff
-                               const [, fe, Ee, Ne, Qe, Fe] = Be, ge = (null !== (Pe = Me.messages) && void 0 !== Pe ? Pe : []).find((ee => QW(ee.text) === QW(Qe)));
+                               const [, sr, Kr, Cr, br, kr] = pr, Sr = (null !== (tr = Lr.messages) && void 0 !== tr ? tr : []).find((rr => kO(rr.text) === kO(br)));
```

#### 2128. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23303` → after: `L23303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23303) · [Before (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23303)

```diff
-                                 to: `${fe}${Ee}hange your "${Qe}" message in ${fg(ge.where)} so it also says "${Ne}"${Fe}`,
+                                 to: `${sr}${Kr}hange your "${br}" message in ${bS(Sr.where)} so it also says "${Cr}"${kr}`,
```

#### 2129. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23309` → after: `L23309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23309) · [Before (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23309)

```diff
-                               ZW = new RegExp(`\\b(?:the|your)\\s+(${[...RW,...uW].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                               xO = new RegExp(`\\b(?:the|your)\\s+(${[...vO,...wO].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2130. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23338` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23338) · [Before (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23338)

```diff
-                               const Be = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.messageOrders) && void 0 !== Pe ? Pe : [];
+                               const pr = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.messageOrders) && void 0 !== tr ? tr : [];
```

#### 2131. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23406` → after: `L23406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23406) · [Before (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23406)

```diff
-                               return `(?:\\b${ee}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ee}s?\\b)`
+                               return `(?:\\b${rr}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${rr}s?\\b)`
```

#### 2132. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23428` → after: `L23428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23428) · [Before (L23428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23428)

```diff
-                                 for (const Me of (0, YE.c)(ee[fe], Pe, Be)) {
+                                 for (const Lr of (0, IK.e)(rr[sr], tr, pr)) {
```

#### 2133. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23451-L23453` → after: `L23451-L23453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23451-L23453) · [Before (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23451-L23453)

```diff
-                                 Ne = `[\\w'\u2019-]+${Ee}`,
-                                 Qe = `(?:['\u2019]s)?${Ee}(?:${Ne}){0,${wW}}?`,
-                                 Fe = new RegExp(`(?:^|[^\\w-])${Be}(?![\\w-])${Qe}${fe}|${fe}${Qe}(?:${Ne})?${Be}(?![\\w-])`, "i");
+                                 Cr = `[\\w'\u2019-]+${Kr}`,
+                                 br = `(?:['\u2019]s)?${Kr}(?:${Cr}){0,${iO}}?`,
+                                 kr = new RegExp(`(?:^|[^\\w-])${pr}(?![\\w-])${br}${sr}|${sr}${br}(?:${Cr})?${pr}(?![\\w-])`, "i");
```

#### 2134. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23458-L23459` → after: `L23458-L23459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23458-L23459) · [Before (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23458-L23459)

```diff
-                               const Pe = new RegExp(`\\b(${Me})\\s+\\d+`, "i").exec(ee);
-                               return null === Pe ? Me : Pe[1]
+                               const tr = new RegExp(`\\b(${Lr})\\s+\\d+`, "i").exec(rr);
+                               return null === tr ? Lr : tr[1]
```

#### 2135. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23464` → after: `L23464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23464) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23464)

```diff
-                               return (null !== (Me = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== Me ? Me : []).filter((ee => /^[a-z]{3,20}$/.test(ee.thing)))
+                               return (null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.ordinals) && void 0 !== Lr ? Lr : []).filter((rr => /^[a-z]{3,20}$/.test(rr.thing)))
```

#### 2136. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23482` → after: `L23482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23482) · [Before (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23482)

```diff
-                                 const Me = `${Fe.unit}\n${Fe.n}`;
+                                 const Lr = `${kr.unit}\n${kr.n}`;
```

#### 2137. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23485-L23487` → after: `L23485-L23487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23485-L23487) · [Before (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23485-L23487)

```diff
-                                   ge = new RegExp(`(?:^|[^\\w-])${aW}\\s+(?:the|your)\\s+${AW}$`, "i"),
-                                   Ue = new RegExp(`${Be}(?![\\w-])`, "gi"),
-                                   Ke = "final" === Fe.thing ? ` (${LW(ee,Fe.unit)} ${Fe.n})` : ` ${"round"===Fe.unit?"in":"on"} ${LW(ee,Fe.unit)} ${Fe.n}`,
+                                   Sr = new RegExp(`(?:^|[^\\w-])${YO}\\s+(?:the|your)\\s+${EO}$`, "i"),
+                                   Rr = new RegExp(`${pr}(?![\\w-])`, "gi"),
+                                   Nr = "final" === kr.thing ? ` (${oO(rr,kr.unit)} ${kr.n})` : ` ${"round"===kr.unit?"in":"on"} ${oO(rr,kr.unit)} ${kr.n}`,
```

#### 2138. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23489-L23490` → after: `L23489-L23490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23489-L23490) · [Before (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23489-L23490)

```diff
-                                   ie = new RegExp(`(?:^|[^\\d.,])${Fe.n}(?!\\d|[.,]\\d)`),
-                                   de = GW(fe, Ee, Ue, (0, YE.e)("\\w-"));
+                                   qr = new RegExp(`(?:^|[^\\d.,])${kr.n}(?!\\d|[.,]\\d)`),
+                                   Br = JO(sr, Kr, Rr, (0, IK.l)("\\w-"));
```

#### 2139. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23497` → after: `L23497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23497) · [Before (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23497)

```diff
-                                 Pe.has(me) || !ge.test(ue.slice(0, Oe)) || /^(?:['\u2019]s\b|-)/.test(ue.slice(Ze)) || ie.test(ue.slice(Se, re)) || ke.test(ue.slice(Ze, re)) || !oW.test(ue.slice(Ze)) || (fe[me] = `${ue.slice(0,Ze)}${Ke}${ue.slice(Ze)}`, Ne.push({
+                                 tr.has(ar) || !Sr.test(vr.slice(0, er)) || /^(?:['\u2019]s\b|-)/.test(vr.slice(wr)) || qr.test(vr.slice(xr, jr)) || yr.test(vr.slice(wr, jr)) || !FO.test(vr.slice(wr)) || (sr[ar] = `${vr.slice(0,wr)}${Nr}${vr.slice(wr)}`, Cr.push({
```

#### 2140. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23499` → after: `L23499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23499) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23499)

```diff
-                                   text: `${ue.slice(Oe,Ze)}${Ke}`
+                                   text: `${vr.slice(er,wr)}${Nr}`
```

#### 2141. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23503` → after: `L23503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23503) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23503)

```diff
-                                 markdown: 0 === Ne.length ? ee : fe.join("\n"),
+                                 markdown: 0 === Cr.length ? rr : sr.join("\n"),
```

#### 2142. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23542` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23542) · [Before (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23542)

```diff
-                                 sections: ee.sections.map(((ee, Me) => Ue[Me + 1] === ee.markdown ? ee : {
+                                 sections: rr.sections.map(((rr, Lr) => Rr[Lr + 1] === rr.markdown ? rr : {
```

#### 2143. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23552` → after: `L23552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23552) · [Before (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23552)

```diff
-                                 fe = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== Pe ? Pe : [],
+                                 sr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.ordinals) && void 0 !== tr ? tr : [],
```

#### 2144. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23558` → after: `L23558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23558) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23558)

```diff
-                                   return `${Me}\n${Pe}`
+                                   return `${Lr}\n${tr}`
```

#### 2145. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23572` → after: `L23572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23572) · [Before (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23572)

```diff
-                                 })).filter((ee => "final" !== ee)), Ue = ge.includes("boss") ? "boss" : null !== (Ne = ge[0]) && void 0 !== Ne ? Ne : null;
+                                 })).filter((rr => "final" !== rr)), Rr = Sr.includes("boss") ? "boss" : null !== (Cr = Sr[0]) && void 0 !== Cr ? Cr : null;
```

#### 2146. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23581` → after: `L23581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23581) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23581)

```diff
-                                   const Pe = Fe ? `${Me("your last")} ${ee}, ${Me("with the")} ${Ue}` : `${Me("your")} ${Ue} ${ee}`;
+                                   const tr = kr ? `${Lr("your last")} ${rr}, ${Lr("with the")} ${Rr}` : `${Lr("your")} ${Rr} ${rr}`;
```

#### 2147. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23587-L23588` → after: `L23587-L23588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23587-L23588) · [Before (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23587-L23588)

```diff
-                                   paren: `${Me("your last")} ${ee}`,
-                                   inline: `${Me("your last")} ${ee}`
+                                   paren: `${Lr("your last")} ${rr}`,
+                                   inline: `${Lr("your last")} ${rr}`
```

#### 2148. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23596-L23597` → after: `L23596-L23597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23596-L23597) · [Before (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23596-L23597)

```diff
-                               return 0 === Me.size ? [...ee] : ee.map((ee => "string" !== typeof ee ? ee : ee.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ee, Be, fe, Ee) => {
-                                 const Ne = `${Be.toLowerCase()}\n${fe}`,
+                               return 0 === Lr.size ? [...rr] : rr.map((rr => "string" !== typeof rr ? rr : rr.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((rr, pr, sr, Kr) => {
+                                 const Cr = `${pr.toLowerCase()}\n${sr}`,
```

#### 2149. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23599` → after: `L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23599) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23599)

```diff
-                                 return void 0 === Qe || Pe.has(Ne) || null !== Ee && void 0 !== Ee && Ee.includes("\u2192") ? ee : (Pe.add(Ne), void 0 === Ee ? `${Be} ${fe} (${Qe.paren})` : `${Be} ${fe}, ${Qe.inline}${Ee}`)
+                                 return void 0 === br || tr.has(Cr) || null !== Kr && void 0 !== Kr && Kr.includes("\u2192") ? rr : (tr.add(Cr), void 0 === Kr ? `${pr} ${sr} (${br.paren})` : `${pr} ${sr}, ${br.inline}${Kr}`)
```

#### 2150. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23634` → after: `L23634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23634) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23634)

```diff
-                                 keep: (0, YE.d)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                                 keep: (0, IK.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2151. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23695` → after: `L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23695) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23695)

```diff
-                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${Pe}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Pe}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ee.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${tr}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${tr}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(rr.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2152. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23700` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23700) · [Before (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23700)

```diff
-                               return new RegExp(`(?:^|\\W)${HE(Me)}(?![\\w])`).test(ee)
+                               return new RegExp(`(?:^|\\W)${hK(Lr)}(?![\\w])`).test(rr)
```

#### 2153. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23736` → after: `L23736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23736) · [Before (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23736)

```diff
-                                 } = ge[0], ke = Ue.split(".").pop(), ie = /(?:ms|millis?)$/i.test(ke) || /\*\s*1000$/.test(Ke) ? MC(/ms$/i.test(ke) ? ke : `${ke}_MS`, Ke.trim()) : null, de = null === ie ? null : /^[\d.]+/.exec(ie)[0];
+                                 } = Sr[0], yr = Rr.split(".").pop(), qr = /(?:ms|millis?)$/i.test(yr) || /\*\s*1000$/.test(Nr) ? ro(/ms$/i.test(yr) ? yr : `${yr}_MS`, Nr.trim()) : null, Br = null === qr ? null : /^[\d.]+/.exec(qr)[0];
```

#### 2154. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23747` → after: `L23747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23747) · [Before (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23747)

```diff
-                                     return `${ee} (\`${Ue}${Ee?"":` = ${Ke.trim()}${null===ie?"":` // ${ie}`}`}\`)`
+                                     return `${rr} (\`${Rr}${Kr?"":` = ${Nr.trim()}${null===qr?"":` // ${qr}`}`}\`)`
```

#### 2155. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23758` → after: `L23758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23758) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23758)

```diff
-                                 const Be = null !== (Pe = ee.calls) && void 0 !== Pe ? Pe : null;
+                                 const pr = null !== (tr = rr.calls) && void 0 !== tr ? tr : null;
```

#### 2156. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23830` → after: `L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23830) · [Before (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23830)

```diff
-                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ee}\\b(?!\\s*-)`, "i"),
+                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${rr}\\b(?!\\s*-)`, "i"),
```

#### 2157. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23840` → after: `L23840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23840) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23840)

```diff
-                                     return [/^[A-Z]/.test(Be) ? `${ge[0].toUpperCase()}${ge.slice(1)}` : ge, ...fe, Ee].join(" ")
+                                     return [/^[A-Z]/.test(pr) ? `${Sr[0].toUpperCase()}${Sr.slice(1)}` : Sr, ...sr, Kr].join(" ")
```

#### 2158. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23862` → after: `L23862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23862) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23862)

```diff
-                                   return [`\`${Me}\``, `${Me}:`, `"${Me}"`, `${Me} event`]
+                                   return [`\`${Lr}\``, `${Lr}:`, `"${Lr}"`, `${Lr} event`]
```

#### 2159. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23870` → after: `L23870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23870) · [Before (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23870)

```diff
-                                 rewrite: ee => `${ee} (logged as \`${Ne}\`)`
+                                 rewrite: rr => `${rr} (logged as \`${Cr}\`)`
```

#### 2160. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23878` → after: `L23878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23878) · [Before (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23878)

```diff
-                                 rewrite: ee => `${ee} (logged as \`${Qe}\`)`
+                                 rewrite: rr => `${rr} (logged as \`${br}\`)`
```

#### 2161. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23898` → after: `L23898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23898) · [Before (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23898)

```diff
-                                     return Me.includes(Be) ? `${Pe} (logged as \`${ee}: ${Be}\`)` : null
+                                     return Lr.includes(pr) ? `${tr} (logged as \`${rr}: ${pr}\`)` : null
```

#### 2162. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23907` → after: `L23907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23907) · [Before (L23907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23907)

```diff
-                               for (const Be of (0, YE.c)(ee, new RegExp(Me.phrase.source, "gi"), Me.keep)) {
+                               for (const pr of (0, IK.e)(rr, new RegExp(Lr.phrase.source, "gi"), Lr.keep)) {
```

#### 2163. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23916` → after: `L23916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23916) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23916)

```diff
-                                 if (null !== Qe && Qe !== Be[0]) return `${ee.slice(0,fe)}${Qe}${ee.slice(Ee)}`
+                                 if (null !== br && br !== pr[0]) return `${rr.slice(0,sr)}${br}${rr.slice(Kr)}`
```

#### 2164. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L23967-L23971` → after: `L23967-L23971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR23967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L23967-L23971) · [Before (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L23967-L23971)

```diff
-                               gY = new RegExp(String.raw`(${FY})\s*,\s*(${FY})\s*,\s*(${FY})(?![\w.])`, "g"),
-                               UY = (0, YE.e)("\\w."),
-                               KY = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${FY}|x)(\s*,\s*)(${FY}|y)(\s*,\s*)(${FY}|z)(\s*\]?\s*\))`, "g"),
-                               kY = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${FY}|x)(\s*,\s*)(${FY}|y)(\s*,\s*)(${FY}|z)(\s*\]?\s*,)`, "g"),
-                               iY = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${FY})\s*,\s*(${FY})\s*,\s*(${FY})\s*\]`),
+                               RA = new RegExp(String.raw`(${SA})\s*,\s*(${SA})\s*,\s*(${SA})(?![\w.])`, "g"),
+                               NA = (0, IK.l)("\\w."),
+                               yA = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${SA}|x)(\s*,\s*)(${SA}|y)(\s*,\s*)(${SA}|z)(\s*\]?\s*\))`, "g"),
+                               qA = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${SA}|x)(\s*,\s*)(${SA}|y)(\s*,\s*)(${SA}|z)(\s*\]?\s*,)`, "g"),
+                               BA = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${SA})\s*,\s*(${SA})\s*,\s*(${SA})\s*\]`),
```

#### 2165. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24003` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24003) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24003)

```diff
-                                     const Ee = null !== (fe = Pe.get(ee)) && void 0 !== fe ? fe : new Map;
+                                     const Kr = null !== (sr = tr.get(rr)) && void 0 !== sr ? sr : new Map;
```

#### 2166. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24018` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24018) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24018)

```diff
-                                   for (const Ee of [...ee.callbacks, ...null !== (Pe = ee.functions) && void 0 !== Pe ? Pe : []]) {
+                                   for (const Kr of [...rr.callbacks, ...null !== (tr = rr.functions) && void 0 !== tr ? tr : []]) {
```

#### 2167. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24041` → after: `L24041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24041) · [Before (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24041)

```diff
-                                     of [...null !== (Be = ee.messages) && void 0 !== Be ? Be : [], ...null !== (fe = ee.calls) && void 0 !== fe ? fe : []]) {
+                                     of [...null !== (pr = rr.messages) && void 0 !== pr ? pr : [], ...null !== (sr = rr.calls) && void 0 !== sr ? sr : []]) {
```

#### 2168. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24050` → after: `L24050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24050) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24050)

```diff
-                                     text: `${Ee.name} = ${Ee.value}`,
+                                     text: `${Kr.name} = ${Kr.value}`,
```

#### 2169. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24060` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24060) · [Before (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24060)

```diff
-                                 for (const Be of (0, YE.c)(fe, gY, UY)) Me.add(bY([Be[1], Be[2], Be[3]]));
+                                 for (const pr of (0, IK.e)(sr, RA, NA)) Lr.add(fA([pr[1], pr[2], pr[3]]));
```

#### 2170. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24066` → after: `L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24066) · [Before (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24066)

```diff
-                                     test: `${null!==Ne&&void 0!==Ne?Ne:""} ${fe.slice(0,ee.index)}`,
+                                     test: `${null!==Cr&&void 0!==Cr?Cr:""} ${sr.slice(0,rr.index)}`,
```

#### 2171. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24070` → after: `L24070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24070) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24070)

```diff
-                                     test: `${null!==Ne&&void 0!==Ne?Ne:""} ${Pe[1]}`,
+                                     test: `${null!==Cr&&void 0!==Cr?Cr:""} ${tr[1]}`,
```

#### 2172. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24076` → after: `L24076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24076) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24076)

```diff
-                                 Be(ge ? DY(Fe.test, !1) : null !== Ue && void 0 !== Ue ? Ue : DY(Ee, !1), Fe.position, Ee)
+                                 pr(Sr ? lA(kr.test, !1) : null !== Rr && void 0 !== Rr ? Rr : lA(Kr, !1), kr.position, Kr)
```

#### 2173. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24094-L24096` → after: `L24094-L24096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24094-L24096) · [Before (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24094-L24096)

```diff
-                                     if (null === ee || "" === ee[1] || !new RegExp(`^${FY}$`).test(Ne)) continue;
-                                     const Qe = null !== (Be = Me.get(ee[1])) && void 0 !== Be ? Be : {};
-                                     Qe[ee[2].toLowerCase()] = Ne, Me.set(ee[1], Qe), Pe.set(ee[1], [...null !== (fe = Pe.get(ee[1])) && void 0 !== fe ? fe : [], Ee])
+                                     if (null === rr || "" === rr[1] || !new RegExp(`^${SA}$`).test(Cr)) continue;
+                                     const br = null !== (pr = Lr.get(rr[1])) && void 0 !== pr ? pr : {};
+                                     br[rr[2].toLowerCase()] = Cr, Lr.set(rr[1], br), tr.set(rr[1], [...null !== (sr = tr.get(rr[1])) && void 0 !== sr ? sr : [], Kr])
```

#### 2174. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24129-L24131` → after: `L24129-L24131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24129-L24131) · [Before (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24129-L24131)

```diff
-                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ee}\b|\{[^}]*\b${ee}\b|${ee}\b)|\(([^()]*\b)?${ee}\b[^()]*\)\s*=>`).test(Me)) return !0;
-                               const Fe = new Set(null !== (fe = Pe.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== fe ? fe : []),
-                                 ge = [...null !== (Ee = Be.messages) && void 0 !== Ee ? Ee : [], ...null !== (Ne = Be.calls) && void 0 !== Ne ? Ne : []].flatMap((ee => {
+                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${rr}\b|\{[^}]*\b${rr}\b|${rr}\b)|\(([^()]*\b)?${rr}\b[^()]*\)\s*=>`).test(Lr)) return !0;
+                               const kr = new Set(null !== (sr = tr.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== sr ? sr : []),
+                                 Sr = [...null !== (Kr = pr.messages) && void 0 !== Kr ? Kr : [], ...null !== (Cr = pr.calls) && void 0 !== Cr ? Cr : []].flatMap((rr => {
```

#### 2175. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24138` → after: `L24138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24138) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24138)

```diff
-                               return [...Be.callbacks, ...null !== (Qe = Be.functions) && void 0 !== Qe ? Qe : []].some((Me => {
+                               return [...pr.callbacks, ...null !== (br = pr.functions) && void 0 !== br ? br : []].some((Lr => {
```

#### 2176. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24140` → after: `L24140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24140) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24140)

```diff
-                                 return (Fe.has(Me.name) || ge.includes(Me.name)) && ((null !== (Pe = Me.params) && void 0 !== Pe ? Pe : []).includes(ee) || (null !== (Be = null === (fe = Me.body) || void 0 === fe ? void 0 : fe.locals) && void 0 !== Be ? Be : []).includes(ee))
+                                 return (kr.has(Lr.name) || Sr.includes(Lr.name)) && ((null !== (tr = Lr.params) && void 0 !== tr ? tr : []).includes(rr) || (null !== (pr = null === (sr = Lr.body) || void 0 === sr ? void 0 : sr.locals) && void 0 !== pr ? pr : []).includes(rr))
```

#### 2177. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24168` → after: `L24168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24168) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24168)

```diff
-                                 const Pe = [...ee.matchAll(new RegExp(String.raw`\b${ty}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ee => {
+                                 const tr = [...rr.matchAll(new RegExp(String.raw`\b${zW}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((rr => {
```

#### 2178. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24196` → after: `L24196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24196) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24196)

```diff
-                               for (const Re of null !== (de = null === fe || void 0 === fe ? void 0 : fe.codeLines) && void 0 !== de ? de : []) {
+                               for (const Zr of null !== (Br = null === sr || void 0 === sr ? void 0 : sr.codeLines) && void 0 !== Br ? Br : []) {
```

#### 2179. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24198` → after: `L24198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24198) · [Before (L24198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24198)

```diff
-                                 for (const ee of (0, YE.c)(Re, gY, UY)) Qe.add(bY([ee[1], ee[2], ee[3]]))
+                                 for (const rr of (0, IK.e)(Zr, RA, NA)) br.add(fA([rr[1], rr[2], rr[3]]))
```

#### 2180. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24217-L24220` → after: `L24217-L24220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24217-L24220) · [Before (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24217-L24220)

```diff
-                               const fe = new RegExp(String.raw`\bthe\s+(?:${Be.join("|")})\b`, "gi");
-                               return ee.replace(Me ? IY : rY, (ee => ee.replace(fe, (ee => {
-                                 const Me = `the ${Pe}`;
-                                 return ee === ee.toUpperCase() ? Me.toUpperCase() : /^The/.test(ee) ? `T${Me.slice(1)}` : Me
+                               const sr = new RegExp(String.raw`\bthe\s+(?:${pr.join("|")})\b`, "gi");
+                               return rr.replace(Lr ? cA : gA, (rr => rr.replace(sr, (rr => {
+                                 const Lr = `the ${tr}`;
+                                 return rr === rr.toUpperCase() ? Lr.toUpperCase() : /^The/.test(rr) ? `T${Lr.slice(1)}` : Lr
```

#### 2181. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24254` → after: `L24254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24254) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24254)

```diff
-                                 me = oY(ke.code, null !== (fe = ke.where) && void 0 !== fe ? fe : "", ie, Me, Pe, Be, Ee);
+                                 ar = FA(yr.code, null !== (sr = yr.where) && void 0 !== sr ? sr : "", qr, Lr, tr, pr, Kr);
```

#### 2182. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24260` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24260) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24260)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(Me=arguments.length<=2?void 0:arguments[2])&&void 0!==Me?Me:""}${Pe}${arguments.length<=4?void 0:arguments[4]}${Be}${arguments.length<=6?void 0:arguments[6]}${fe}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(Lr=arguments.length<=2?void 0:arguments[2])&&void 0!==Lr?Lr:""}${tr}${arguments.length<=4?void 0:arguments[4]}${pr}${arguments.length<=6?void 0:arguments[6]}${sr}${arguments.length<=8?vo … [truncated]
```

#### 2183. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24281` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24281) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24281)

```diff
-                                 const ee = [...Me.playerText, ...(null !== (Re = Me.messages) && void 0 !== Re ? Re : []).map((ee => {
+                                 const rr = [...Lr.playerText, ...(null !== (Zr = Lr.messages) && void 0 !== Zr ? Zr : []).map((rr => {
```

#### 2184. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24286-L24287` → after: `L24286-L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24286-L24287) · [Before (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24286-L24287)

```diff
-                                   })), null !== (ue = null === Pe || void 0 === Pe ? void 0 : Pe.gameText) && void 0 !== ue ? ue : ""].join("\n"),
-                                   Be = ["exit", "finish line", "finish"].filter((Me => !new RegExp(`\\b${Me.split(" ")[0]}`, "i").test(ee)));
+                                   })), null !== (vr = null === tr || void 0 === tr ? void 0 : tr.gameText) && void 0 !== vr ? vr : ""].join("\n"),
+                                   pr = ["exit", "finish line", "finish"].filter((Lr => !new RegExp(`\\b${Lr.split(" ")[0]}`, "i").test(rr)));
```

#### 2185. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24297` → after: `L24297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24297) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24297)

```diff
-                               return 0 === de.length ? Ne : {
+                               return 0 === Br.length ? Cr : {
```

#### 2186. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24302` → after: `L24302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24302) · [Before (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24302)

```diff
-                             const XY = (0, YE.e)("\\w");
+                             const DA = (0, IK.l)("\\w");
```

#### 2187. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24318` → after: `L24318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24318) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24318)

```diff
-                                 Qe = null !== Ne && Ne.length >= 3 && !/^-?\d+$/.test(Ne) ? Ne : null,
+                                 br = null !== Cr && Cr.length >= 3 && !/^-?\d+$/.test(Cr) ? Cr : null,
```

#### 2188. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24320-L24322` → after: `L24320-L24322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24320-L24322) · [Before (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24320-L24322)

```diff
-                                 ge = null !== (Me = null === (Pe = /(?:^|\s|:)(-?\d+)$/.exec(ee)) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : null,
-                                 Ue = null === ge ? "" : `|([A-Za-z][\\w-]*)\\s+${HE(ge)}(?![\\w]|\\.\\d)`,
-                                 Ke = `(${Fe.join("|")})(?![\\w])${Ue}`,
+                                 Sr = null !== (Lr = null === (tr = /(?:^|\s|:)(-?\d+)$/.exec(rr)) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : null,
+                                 Rr = null === Sr ? "" : `|([A-Za-z][\\w-]*)\\s+${hK(Sr)}(?![\\w]|\\.\\d)`,
+                                 Nr = `(${kr.join("|")})(?![\\w])${Rr}`,
```

#### 2189. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24328-L24329` → after: `L24328-L24329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24328-L24329) · [Before (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24328-L24329)

```diff
-                                   atStart: new RegExp(`^(?:${Ke})`, "i"),
-                                   anywhere: new RegExp(`(?:${Ke})`, "gi")
+                                   atStart: new RegExp(`^(?:${Nr})`, "i"),
+                                   anywhere: new RegExp(`(?:${Nr})`, "gi")
```

#### 2190. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24362` → after: `L24362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24362) · [Before (L24362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24362)

```diff
-                               for (const Pe of (0, YE.c)(ee, Me.anywhere, XY)) {
+                               for (const tr of (0, IK.e)(rr, Lr.anywhere, DA)) {
```

#### 2191. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24392` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24392) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24392)

```diff
-                               for (const Pe of (0, YE.c)(ee, qY, (0, YE.e)("\\w.,"))) {
+                               for (const tr of (0, IK.e)(rr, hA, (0, IK.l)("\\w.,"))) {
```

#### 2192. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24429` → after: `L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24429) · [Before (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24429)

```diff
-                               }(Me, ee)))))) && void 0 !== fe ? fe : null : 1 === Pe.length && tY.test(Me) ? Pe[0] : null
+                               }(Lr, rr)))))) && void 0 !== sr ? sr : null : 1 === tr.length && rd.test(Lr) ? tr[0] : null
```

#### 2193. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24462` → after: `L24462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24462) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24462)

```diff
-                               return null !== Me.word && null !== ee.number && CY(Me.word, ee) ? `${Me.word} ${ee.number}` : Me.isValue && null !== ee.value ? ee.value : ee.plain
+                               return null !== Lr.word && null !== rr.number && OA(Lr.word, rr) ? `${Lr.word} ${rr.number}` : Lr.isValue && null !== rr.value ? rr.value : rr.plain
```

#### 2194. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24475` → after: `L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24475) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24475)

```diff
-                               const Ne = null === Me.to.number ? null : new RegExp(`^${HE(Me.to.number)}(?![\\w]|\\.\\d)`).exec(fe);
+                               const Cr = null === Lr.to.number ? null : new RegExp(`^${hK(Lr.to.number)}(?![\\w]|\\.\\d)`).exec(sr);
```

#### 2195. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24529` → after: `L24529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24529) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24529)

```diff
-                                   Je = null !== (Fe = null !== (ge = eT(we, Se, oe)) && void 0 !== ge ? ge : eT(we, Se, dT(oe, ne))) && void 0 !== Fe ? Fe : Ae && 1 === oe.length && 0 === jY(we).length ? oe[0] : null;
+                                   ir = null !== (kr = null !== (Sr = Ld(Fr, xr, Yr)) && void 0 !== Sr ? Sr : Ld(Fr, xr, ed(Yr, ur))) && void 0 !== kr ? kr : Hr && 1 === Yr.length && 0 === VA(Fr).length ? Yr[0] : null;
```

#### 2196. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24539-L24540` → after: `L24539-L24540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24539-L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24539-L24540) · [Before (L24539-L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24539-L24540)

```diff
-                                 })), Ge = UT(gT(null === de || void 0 === de ? void 0 : de.toLowerCase(), me, Oe), Be), Ve = ue + ie.indexOf(Oe) - (null !== (Ue = null === Ie || void 0 === Ie || null === (Ke = Ie[1]) || void 0 === Ke ? void 0 : Ke.length) && void 0 !== Ue ? Ue :  … [truncated]
-                                 let ye = `${Ge} `,
+                                 })), Tr = Nd(Rd(null === Br || void 0 === Br ? void 0 : Br.toLowerCase(), ar, er), pr), Jr = vr + qr.indexOf(er) - (null !== (Rr = null === gr || void 0 === gr || null === (Nr = gr[1]) || void 0 === Nr ? void 0 : Nr.length) && void 0 !== Rr ? Rr :  … [truncated]
+                                 let Wr = `${Tr} `,
```

#### 2197. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24543` → after: `L24543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24543) · [Before (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24543)

```diff
-                                 if (null !== le) ye = `${Ge} ${le.text} after ${ve.slice(0,Xe.length)}`, Le = Ze + be.length + Xe.length + le.length, Ce = Le;
+                                 if (null !== Dr) Wr = `${Tr} ${Dr.text} after ${fr.slice(0,nr.length)}`, Pr = wr + lr.length + nr.length + Dr.length, or = Pr;
```

#### 2198. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24550` → after: `L24550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24550) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24550)

```diff
-                                     ye = `${Ge} ${Me.slice(Pe[0].length,Pe[0].length+Be.length)} after ${ee}`, Le = Ze + ee.length + Pe[0].length + Be.length, Ce = Le
+                                     Wr = `${Tr} ${Lr.slice(tr[0].length,tr[0].length+pr.length)} after ${rr}`, Pr = wr + rr.length + tr[0].length + pr.length, or = Pr
```

#### 2199. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24553` → after: `L24553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24553) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24553)

```diff
-                                     ye = `${Ge} ${/^[a-z][a-z_]*$/.test(ee)&&new RegExp(`\\bthe\\s+${HE(ee)}\\b`,"i").test(we)?"the ":""}${ee} after `, Le = Ze
+                                     Wr = `${Tr} ${/^[a-z][a-z_]*$/.test(rr)&&new RegExp(`\\bthe\\s+${hK(rr)}\\b`,"i").test(Fr)?"the ":""}${rr} after `, Pr = wr
```

#### 2200. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24579` → after: `L24579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24579) · [Before (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24579)

```diff
-                                     Ie = null === Ze ? eT(Oe, ue, Se) : null !== (Fe = Me.find((ee => re.some((Me => hY(Me, ee)))))) && void 0 !== Fe ? Fe : null;
+                                     gr = null === wr ? Ld(er, vr, xr) : null !== (kr = Lr.find((rr => jr.some((Lr => UA(Lr, rr)))))) && void 0 !== kr ? kr : null;
```

#### 2201. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24582-L24584` → after: `L24582-L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24582-L24584) · [Before (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24582-L24584)

```diff
-                                     be = /[_:]/.test(Ie.to.plain) ? `\`${Ie.step.to}\`` : Ie.to.plain,
-                                     ve = `${UT(gT(void 0,void 0,ie),Be)} ${null===De?be:KT(Ie.to,De)}`,
-                                     ne = de - (null !== (ge = null === Ze || void 0 === Ze || null === (Ue = Ze[1]) || void 0 === Ue ? void 0 : Ue.length) && void 0 !== ge ? ge : 0);
+                                     lr = /[_:]/.test(gr.to.plain) ? `\`${gr.step.to}\`` : gr.to.plain,
+                                     fr = `${Nd(Rd(void 0,void 0,qr),pr)} ${null===cr?lr:yd(gr.to,cr)}`,
+                                     ur = Br - (null !== (Sr = null === wr || void 0 === wr || null === (Rr = wr[1]) || void 0 === Rr ? void 0 : Rr.length) && void 0 !== Sr ? Sr : 0);
```

#### 2202. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24596` → after: `L24596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24596) · [Before (L24596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24596)

```diff
-                                 const Pe = (0, YE.c)(ee, Me.from.anywhere, XY).at(-1);
+                                 const tr = (0, IK.e)(rr, Lr.from.anywhere, DA).at(-1);
```

#### 2203. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24621` → after: `L24621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24621) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24621)

```diff
-                                     Ke = uT.test((0, YE.q)((0, YE.q)(Fe, fe.to.anywhere, XY, lY), fe.from.anywhere, XY, lY));
+                                     Nr = xd.test((0, IK.x)((0, IK.x)(kr, sr.to.anywhere, DA, TA), sr.from.anywhere, DA, TA));
```

#### 2204. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24648)

```diff
-                               return `${(Pe>IT/2?Me.slice(0,Pe):Me).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(tr>ld/2?Lr.slice(0,tr):Lr).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2205. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24672` → after: `L24672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24672) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24672)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${vT}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${Hd}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2206. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24684` → after: `L24684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24684) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24684)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${bT}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${vT}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${ud}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${Hd}(?!\w)\s*`, "i"),
```

#### 2207. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24696` → after: `L24696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24696) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24696)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bT}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${bT}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ud}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${ud}dies?)(?!\w)\s*`, "i"),
```

#### 2208. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24709` → after: `L24709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24709) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24709)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${bT}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${ud}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2209. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24721` → after: `L24721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24721) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24721)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bT}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ud}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2210. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24733` → after: `L24733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24733) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24733)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bT}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${ud}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2211. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24743` → after: `L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24743) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24743)

```diff
-                               return /[|&?=<>!,]/.test(Me) ? `(${Me})` : Me
+                               return /[|&?=<>!,]/.test(Lr) ? `(${Lr})` : Lr
```

#### 2212. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24749` → after: `L24749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24749) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24749)

```diff
-                               return null !== (Me = null !== (Pe = null === (Be = /^(.+)\.toString\(\)$/.exec(Ee)) || void 0 === Be ? void 0 : Be[1]) && void 0 !== Pe ? Pe : null === (fe = /^String\((.+)\)$/.exec(Ee)) || void 0 === fe ? void 0 : fe[1]) && void 0 !== Me ? Me : ee
+                               return null !== (Lr = null !== (tr = null === (pr = /^(.+)\.toString\(\)$/.exec(Kr)) || void 0 === pr ? void 0 : pr[1]) && void 0 !== tr ? tr : null === (sr = /^String\((.+)\)$/.exec(Kr)) || void 0 === sr ? void 0 : sr[1]) && void 0 !== Lr ? Lr : rr
```

#### 2213. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24759` → after: `L24759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24759) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24759)

```diff
-                                 return "literal" in Pe && new RegExp(String.raw`\b${Me}\s*[:#]?\s*$`, "i").test(Pe.literal) && void 0 !== fe && "code" in fe
+                                 return "literal" in tr && new RegExp(String.raw`\b${Lr}\s*[:#]?\s*$`, "i").test(tr.literal) && void 0 !== sr && "code" in sr
```

#### 2214. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24784` → after: `L24784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24784) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24784)

```diff
-                               if (yL(fe) && /\p{L}{2}/u.test(fe)) return `"${nT(fe)}"`;
+                               if (JP(sr) && /\p{L}{2}/u.test(sr)) return `"${Ed(sr)}"`;
```

#### 2215. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24788` → after: `L24788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24788) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24788)

```diff
-                               }(Ee) ? `\`${Ee}\`` : null
+                               }(Kr) ? `\`${Kr}\`` : null
```

#### 2216. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24793` → after: `L24793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24793) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24793)

```diff
-                               const fe = (null !== (Be = ee.messages) && void 0 !== Be ? Be : []).filter((ee => Me.isMessage(ee) && (null === Pe || AT(ee.where).includes(Pe)))),
+                               const sr = (null !== (pr = rr.messages) && void 0 !== pr ? pr : []).filter((rr => Lr.isMessage(rr) && (null === tr || Yd(rr.where).includes(tr)))),
```

#### 2217. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24815` → after: `L24815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24815) · [Before (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24815)

```diff
-                                               '"' === Ne || "'" === Ne ? Be = Ne : "([{".includes(Ne) ? Pe++ : ")]}".includes(Ne) ? Pe-- : "+" === Ne && 0 === Pe && (Me.push(ee.slice(fe, Ee).trim()), fe = Ee + 1)
+                                               '"' === Cr || "'" === Cr ? pr = Cr : "([{".includes(Cr) ? tr++ : ")]}".includes(Cr) ? tr-- : "+" === Cr && 0 === tr && (Lr.push(rr.slice(sr, Kr).trim()), sr = Kr + 1)
```

#### 2218. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24818)

```diff
-                                           return Me.push(ee.slice(fe).trim()), Me.every((ee => "" !== ee)) ? Me : null
+                                           return Lr.push(rr.slice(sr).trim()), Lr.every((rr => "" !== rr)) ? Lr : null
```

#### 2219. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24826-L24827` → after: `L24826-L24827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24826-L24827) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24826-L24827)

```diff
-                                         }))) && void 0 !== Me ? Me : null
-                                       }(null !== (Pe = null === Be || void 0 === Be ? void 0 : Be[1]) && void 0 !== Pe ? Pe : Me);
+                                         }))) && void 0 !== Lr ? Lr : null
+                                       }(null !== (tr = null === pr || void 0 === pr ? void 0 : pr[1]) && void 0 !== tr ? tr : Lr);
```

#### 2220. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24839` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24839) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24839)

```diff
-                                   } = Ne[0], Ue = Be.indexOf(Qe, fe[0].length), Ke = null !== (Me = null === (Pe = /["']/.exec(Qe)) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : '"';
+                                   } = Cr[0], Rr = pr.indexOf(br, sr[0].length), Nr = null !== (Lr = null === (tr = /["']/.exec(br)) || void 0 === tr ? void 0 : tr[0]) && void 0 !== Lr ? Lr : '"';
```

#### 2221. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24858` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24858) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24858)

```diff
-                               return new Set([...ee.callbacks, ...null !== (Me = ee.functions) && void 0 !== Me ? Me : []].map((ee => {
+                               return new Set([...rr.callbacks, ...null !== (Lr = rr.functions) && void 0 !== Lr ? Lr : []].map((rr => {
```

#### 2222. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24873` → after: `L24873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24873) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24873)

```diff
-                               if (null === Be || null === fe || nC.test(null !== (Pe = fe[1]) && void 0 !== Pe ? Pe : "") || YT.test(Be.text)) return null;
+                               if (null === pr || null === sr || uo.test(null !== (tr = sr[1]) && void 0 !== tr ? tr : "") || Xd.test(pr.text)) return null;
```

#### 2223. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24888` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24888) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24888)

```diff
-                                   const fe = null !== (Me = null === (Pe = ee.ideaPlace) || void 0 === Pe ? void 0 : Pe.exec(Ne)) && void 0 !== Me ? Me : null;
+                                   const sr = null !== (Lr = null === (tr = rr.ideaPlace) || void 0 === tr ? void 0 : tr.exec(Cr)) && void 0 !== Lr ? Lr : null;
```

#### 2224. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24891` → after: `L24891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24891) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24891)

```diff
-                                     number: null !== (Be = fe[1]) && void 0 !== Be ? Be : null,
+                                     number: null !== (pr = sr[1]) && void 0 !== pr ? pr : null,
```

#### 2225. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24909-L24911` → after: `L24909-L24911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24909-L24911) · [Before (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24909-L24911)

```diff
-                               const me = null === ke ? "" : `at ${Ke.numberWord} ${ke} `,
-                                 Oe = `hange your ${Ke.noun} message (${de}) so ${me}it also ${ge.verb} ${ge.after}`;
-                               return `${Be.head}${/^[A-Z]/.test(Be.text)?"C":"c"}${Oe}`
+                               const ar = null === yr ? "" : `at ${Nr.numberWord} ${yr} `,
+                                 er = `hange your ${Nr.noun} message (${Br}) so ${ar}it also ${Sr.verb} ${Sr.after}`;
+                               return `${pr.head}${/^[A-Z]/.test(pr.text)?"C":"c"}${er}`
```

#### 2226. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24971` → after: `L24971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24971) · [Before (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24971)

```diff
-                                     player: "broadcastMessage" === Ee[3] ? null : null !== (Me = Ne[0]) && void 0 !== Me ? Me : null,
+                                     player: "broadcastMessage" === Kr[3] ? null : null !== (Lr = Cr[0]) && void 0 !== Lr ? Lr : null,
```

#### 2227. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24973` → after: `L24973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24973) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24973)

```diff
-                                     condition: null !== (Pe = Ee[2]) && void 0 !== Pe ? Pe : null,
+                                     condition: null !== (tr = Kr[2]) && void 0 !== tr ? tr : null,
```

#### 2228. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L24982-L24983` → after: `L24982-L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR24982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L24982-L24983) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L24982-L24983)

```diff
-                                   const Be = null === ee.mention ? "join" === ee.kind && "onPlayerJoin" === me : ee.mention.test(Oe),
-                                     fe = (null !== (Pe = Me.messages) && void 0 !== Pe ? Pe : []).filter((Me => ee.isMessage(Me) && AT(Me.where).includes(me)));
+                                   const pr = null === rr.mention ? "join" === rr.kind && "onPlayerJoin" === ar : rr.mention.test(er),
+                                     sr = (null !== (tr = Lr.messages) && void 0 !== tr ? tr : []).filter((Lr => rr.isMessage(Lr) && Yd(Lr.where).includes(ar)));
```

#### 2229. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25007-L25008` → after: `L25007-L25008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25007-L25008) · [Before (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25007-L25008)

```diff
-                                 ve = null !== Ze.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Ze.numberWord}s?\b`, "i").test(Oe),
-                                 ne = null === Ze.numberWord || ve ? new Set : new Set(cE(Oe).filter((ee => !/\d\s*%/.test(ee))).flatMap((ee => [...ee.matchAll(new RegExp(String.raw`\b${Ze.numberWord}\s*:?\s*(\d{1,3})\b${vT}`, "gi"))].map((ee => ee[1])))));
+                                 fr = null !== wr.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${wr.numberWord}s?\b`, "i").test(er),
+                                 ur = null === wr.numberWord || fr ? new Set : new Set(VK(er).filter((rr => !/\d\s*%/.test(rr))).flatMap((rr => [...rr.matchAll(new RegExp(String.raw`\b${wr.numberWord}\s*:?\s*(\d{1,3})\b${Hd}`, "gi"))].map((rr => rr[1])))));
```

#### 2230. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25010` → after: `L25010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25010) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25010)

```diff
-                               const Ae = null !== (Pe = null === be || void 0 === be ? void 0 : be[2]) && void 0 !== Pe ? Pe : 1 === ne.size ? [...ne][0] : null;
+                               const Hr = null !== (tr = null === lr || void 0 === lr ? void 0 : lr[2]) && void 0 !== tr ? tr : 1 === ur.size ? [...ur][0] : null;
```

#### 2231. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25019` → after: `L25019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25019) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25019)

```diff
-                               })) && zT.test(ee), Xe = null !== (Be = Ze.mention) && void 0 !== Be ? Be : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && Qd.test(rr), nr = null !== (pr = wr.mention) && void 0 !== pr ? pr : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2232. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25023-L25025` → after: `L25023-L25025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25023-L25025) · [Before (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25023-L25025)

```diff
-                                     Pe = null === Me ? ee : ee.slice(Me[0].length),
-                                     Be = (null === Me ? (0, YE.u)(Pe, /\s+(?=[A-Z`"])/g, (0, YE.o)(".!?")) : [Pe]).some((ee => {
-                                       const Me = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ee) ? `${le} ${ee}` : ee;
+                                     tr = null === Lr ? rr : rr.slice(Lr[0].length),
+                                     pr = (null === Lr ? (0, IK.z)(tr, /\s+(?=[A-Z`"])/g, (0, IK.u)(".!?")) : [tr]).some((rr => {
+                                       const Lr = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(rr) ? `${Dr} ${rr}` : rr;
```

#### 2233. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25039` → after: `L25039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25039) · [Before (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25039)

```diff
-                                       literal: `${Be}${/[.!?]$/.test(Be)||""===Be?" ":". "}${Me}`
+                                       literal: `${pr}${/[.!?]$/.test(pr)||""===pr?" ":". "}${Lr}`
```

#### 2234. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25043` → after: `L25043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25043) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25043)

```diff
-                                     literal: `. ${Me}`
+                                     literal: `. ${Lr}`
```

#### 2235. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25056-L25057` → after: `L25056-L25057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25056-L25057) · [Before (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25056-L25057)

```diff
-                                 Ce = `${oe.line.slice(0,oe.start)}${oe.isList?`[${Le}]`:Le}${oe.line.slice(oe.end)}`,
-                                 We = null === Ae ? ie.map((ee => ee === de.line ? `${de.indent}${Ce}` : ee)) : [`${de.indent}if (${null!==(fe=null===(Ee=de.condition)||void 0===Ee?void 0:Ee.trim())&&void 0!==fe?fe:`${wT(JT(De))} === ${Ae}`}) ${Ce}`, `${de.indent}else ${oe.line}`] … [truncated]
+                                 or = `${Yr.line.slice(0,Yr.start)}${Yr.isList?`[${Pr}]`:Pr}${Yr.line.slice(Yr.end)}`,
+                                 Or = null === Hr ? qr.map((rr => rr === Br.line ? `${Br.indent}${or}` : rr)) : [`${Br.indent}if (${null!==(sr=null===(Kr=Br.condition)||void 0===Kr?void 0:Kr.trim())&&void 0!==sr?sr:`${Dd(Td(cr))} === ${Hr}`}) ${or}`, `${Br.indent}else ${Yr.line}`] … [truncated]
```

#### 2236. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25059` → after: `L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25059) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25059)

```diff
-                                 Te = Ge ? `Change your ${Ze.noun} message (${ae}) to "${de.words}"${Ye}` : `Change your ${Ze.noun} message (${ae}) so ${null===Ae?"":`at ${Ze.numberWord} ${Ae} `}it also says "${de.words}"${Ye}`,
+                                 dr = Tr ? `Change your ${wr.noun} message (${Er}) to "${Br.words}"${Ar}` : `Change your ${wr.noun} message (${Er}) so ${null===Hr?"":`at ${wr.numberWord} ${Hr} `}it also says "${Br.words}"${Ar}`,
```

#### 2237. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25078` → after: `L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25078) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25078)

```diff
-                               const Be = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.messages) && void 0 !== Pe ? Pe : [];
+                               const pr = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.messages) && void 0 !== tr ? tr : [];
```

#### 2238. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25103` → after: `L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25103) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25103)

```diff
-                                 return tT(null !== fe && void 0 !== fe ? fe : Ee, void 0 === Ne ? Fe ? "players coming back" : "keeping players" : Fe ? "how many players come back" : "how many players stay")
+                                 return tI(null !== sr && void 0 !== sr ? sr : Kr, void 0 === Cr ? kr ? "players coming back" : "keeping players" : kr ? "how many players come back" : "how many players stay")
```

#### 2239. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25117-L25118` → after: `L25117-L25118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25117-L25118) · [Before (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25117-L25118)

```diff
-                                   const fe = null !== (Pe = ee.match(Bx)) && void 0 !== Pe ? Pe : [],
-                                     Ee = null !== (Be = Me.match(Bx)) && void 0 !== Be ? Be : [],
+                                   const sr = null !== (tr = rr.match(CI)) && void 0 !== tr ? tr : [],
+                                     Kr = null !== (pr = Lr.match(CI)) && void 0 !== pr ? pr : [],
```

#### 2240. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25131` → after: `L25131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25131) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25131)

```diff
-                                   return "" === Fe ? Qe : [...Qe, Fe]
+                                   return "" === kr ? br : [...br, kr]
```

#### 2241. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25156` → after: `L25156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25156) · [Before (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25156)

```diff
-                                   fe.set(Ue.name, (null !== (Ee = fe.get(Ue.name)) && void 0 !== Ee ? Ee : 0) + 1)
+                                   sr.set(Rr.name, (null !== (Kr = sr.get(Rr.name)) && void 0 !== Kr ? Kr : 0) + 1)
```

#### 2242. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25164-L25165` → after: `L25164-L25165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25164-L25165) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25164-L25165)

```diff
-                                     ke = null !== (Ne = Ue.usedIn) && void 0 !== Ne ? Ne : "",
-                                     ie = void 0 === Ee ? null : null !== (Qe = Jk(Ee)) && void 0 !== Qe ? Qe : null;
+                                     yr = null !== (Cr = Rr.usedIn) && void 0 !== Cr ? Cr : "",
+                                     qr = void 0 === Kr ? null : null !== (br = Dy(Kr)) && void 0 !== br ? br : null;
```

#### 2243. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25172` → after: `L25172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25172) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25172)

```diff
-                                     value: null !== (Fe = null === Ee || void 0 === Ee ? void 0 : Ee.value) && void 0 !== Fe ? Fe : ee,
+                                     value: null !== (kr = null === Kr || void 0 === Kr ? void 0 : Kr.value) && void 0 !== kr ? kr : rr,
```

#### 2244. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25174` → after: `L25174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25174) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25174)

```diff
-                                     codeKind: null === me ? ie : null,
+                                     codeKind: null === ar ? qr : null,
```

#### 2245. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25176` → after: `L25176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25176) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25176)

```diff
-                                     hazard: null !== (ge = null === me || void 0 === me ? void 0 : me.hazard) && void 0 !== ge ? ge : null,
+                                     hazard: null !== (Sr = null === ar || void 0 === ar ? void 0 : ar.hazard) && void 0 !== Sr ? Sr : null,
```

#### 2246. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25184` → after: `L25184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25184) · [Before (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25184)

```diff
-                               }(Ee), me), ue = gi(Ea(Ee), me), Ze = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.places) && void 0 !== Pe ? Pe : Px, Se = null !== (Be = null === Fe || void 0 === Fe ? void 0 : Fe.grounds) && void 0 !== Be ? Be : null, re = (() => {
+                               }(Kr), ar), vr = Nq(tE(Kr), ar), wr = null !== (tr = null === Cr || void 0 === Cr ? void 0 : Cr.places) && void 0 !== tr ? tr : KI, xr = null !== (pr = null === kr || void 0 === kr ? void 0 : kr.grounds) && void 0 !== pr ? pr : null, jr = (() => {
```

#### 2247. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25205` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25205) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25205)

```diff
-                                         const Me = (null !== (fe = Be.get(ee.name)) && void 0 !== fe ? fe : []).filter((ee => JSON.stringify(ee.selection) !== JSON.stringify(Oe.selection)));
+                                         const Lr = (null !== (sr = pr.get(rr.name)) && void 0 !== sr ? sr : []).filter((rr => JSON.stringify(rr.selection) !== JSON.stringify(er.selection)));
```

#### 2248. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25217` → after: `L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25217) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25217)

```diff
-                                     const [Ne, [Qe]] = Ee[0], Fe = new RegExp(`${HE(Ne)}(?![\\w$])`);
+                                     const [Cr, [br]] = Kr[0], kr = new RegExp(`${hK(Cr)}(?![\\w$])`);
```

#### 2249. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25231` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25231) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25231)

```diff
-                                       if (ge || !Ue || /^\s*[#|]/.test(Re) || Tu.test(Re) || 0 === (0, YE.c)(Re.replace(/\[\[[^\]\n]+\]\]/g, " "), Fe, YE.i).length) continue;
+                                       if (Sr || !Rr || /^\s*[#|]/.test(Zr) || ov.test(Zr) || 0 === (0, IK.e)(Zr.replace(/\[\[[^\]\n]+\]\]/g, " "), kr, IK.o).length) continue;
```

#### 2250. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25236` → after: `L25236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25236) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25236)

```diff
-                                       const Me = null !== (ke = null === (ie = Yu.exec(Re)) || void 0 === ie ? void 0 : ie[0].length) && void 0 !== ke ? ke : 0,
+                                       const Lr = null !== (yr = null === (qr = Pv.exec(Zr)) || void 0 === qr ? void 0 : qr[0].length) && void 0 !== yr ? yr : 0,
```

#### 2251. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25244` → after: `L25244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25244) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25244)

```diff
-                                         Ee = fe + (null !== (de = null === (me = rA.exec(Re.slice(fe))) || void 0 === me ? void 0 : me[0].length) && void 0 !== de ? de : 0),
+                                         Kr = sr + (null !== (Br = null === (ar = vH.exec(Zr.slice(sr))) || void 0 === ar ? void 0 : ar[0].length) && void 0 !== Br ? Br : 0),
```

#### 2252. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25246-L25247` → after: `L25246-L25247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25246-L25247) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25246-L25247)

```diff
-                                         ue = `${IA(Qe)} [[Heatmap]].`;
-                                       return Ke[Oe] = `${Re.slice(0,Ee)}${Ne} ${ue}${Re.slice(Ee)}`, {
+                                         vr = `${wH(br)} [[Heatmap]].`;
+                                       return Nr[er] = `${Zr.slice(0,Kr)}${Cr} ${vr}${Zr.slice(Kr)}`, {
```

#### 2253. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25263` → after: `L25263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25263) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25263)

```diff
-                                   }(Fe.markdown, [...null !== ke && void 0 !== ke ? ke : [], ...null !== ie && void 0 !== ie ? ie : []], Ee);
+                                   }(kr.markdown, [...null !== yr && void 0 !== yr ? yr : [], ...null !== qr && void 0 !== qr ? qr : []], Kr);
```

#### 2254. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25271-L25273` → after: `L25271-L25273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25271-L25273) · [Before (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25271-L25273)

```diff
-                                 const ee = [...(null !== Ke && void 0 !== Ke ? Ke : []).flatMap((ee => [ee.reason, ee.typical])), ...re.repairs.map((ee => ee.to))];
-                                 return Qu(ge, null === Ue ? ee : [Ue.change, ...ee])
-                               })(), De = new Set((null !== Ke && void 0 !== Ke ? Ke : []).flatMap((ee => "good" === ee.verdict ? [ee.key] : []))), be = WO(Qe), ve = function(ee, Me) {
+                                 const rr = [...(null !== Nr && void 0 !== Nr ? Nr : []).flatMap((rr => [rr.reason, rr.typical])), ...jr.repairs.map((rr => rr.to))];
+                                 return sv(Sr, null === Rr ? rr : [Rr.change, ...rr])
+                               })(), cr = new Set((null !== Nr && void 0 !== Nr ? Nr : []).flatMap((rr => "good" === rr.verdict ? [rr.key] : []))), lr = We(br), fr = function(rr, Lr) {
```

#### 2255. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25281-L25282` → after: `L25281-L25282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25281-L25282) · [Before (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25281-L25282)

```diff
-                                     return `${Me} ${Pe}`
-                                   })), ...(null !== (Pe = Me.calls) && void 0 !== Pe ? Pe : []).flatMap((ee => {
+                                     return `${Lr} ${tr}`
+                                   })), ...(null !== (tr = Lr.calls) && void 0 !== tr ? tr : []).flatMap((rr => {
```

#### 2256. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25287` → after: `L25287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25287) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25287)

```diff
-                                   })), ...(null !== (Be = Me.messages) && void 0 !== Be ? Be : []).map((ee => {
+                                   })), ...(null !== (pr = Lr.messages) && void 0 !== pr ? pr : []).map((rr => {
```

#### 2257. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25298-L25299` → after: `L25298-L25299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25298-L25299) · [Before (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25298-L25299)

```diff
-                                     return [Me, ...Pe, null !== Be && void 0 !== Be ? Be : ""]
-                                   })), ...(null !== (fe = Me.functions) && void 0 !== fe ? fe : []).map((ee => {
+                                     return [Lr, ...tr, null !== pr && void 0 !== pr ? pr : ""]
+                                   })), ...(null !== (sr = Lr.functions) && void 0 !== sr ? sr : []).map((rr => {
```

#### 2258. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25307` → after: `L25307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25307) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25307)

```diff
-                                   text: `${ee.gameText}\n${Ee.toLowerCase()}${Ne===Ee?"":`\n${Ne.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${rr.gameText}\n${Kr.toLowerCase()}${Cr===Kr?"":`\n${Cr.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2259. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25310` → after: `L25310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25310) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25310)

```diff
-                               }(Se, Ee), ne = re.markdown, Ae = null === Fe ? ne : oV(ne, Fe, De, "young" === Qe, Ie).markdown, ae = be ? zn(Ae, (oe = Ne, null === oe ? [] : [...oe.flowSteps, ...oe.progressSteps].flatMap((ee => {
+                               }(xr, Kr), ur = jr.markdown, Hr = null === kr ? ur : EJ(ur, kr, cr, "young" === br, gr).markdown, Er = lr ? Iu(Hr, (Yr = Cr, null === Yr ? [] : [...Yr.flowSteps, ...Yr.progressSteps].flatMap((rr => {
```

#### 2260. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25329` → after: `L25329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25329) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25329)

```diff
-                                     markdown: 0 === fe.length ? ee : Ee,
+                                     markdown: 0 === sr.length ? rr : Kr,
```

#### 2261. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25358` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25358) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25358)

```diff
-                                     return `${ee.slice(0,fe.end)}${Ne}${ee.slice(Ee)}`
+                                     return `${rr.slice(0,sr.end)}${Cr}${rr.slice(Kr)}`
```

#### 2262. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25396` → after: `L25396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25396) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25396)

```diff
-                                     markdown: 0 === Me.length ? ee : Pe,
+                                     markdown: 0 === Lr.length ? rr : tr,
```

#### 2263. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25413` → after: `L25413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25413) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25413)

```diff
-                                       const Me = `the ${ee}`;
+                                       const Lr = `the ${rr}`;
```

#### 2264. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25424` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25424) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25424)

```diff
-                                     of Pe) fe = (0, YE.q)(fe, new RegExp(`(${HE(Ee)})(?![\\w-])`, "gi"), (0, YE.e)("\\w-"), (ee => {
+                                     of tr) sr = (0, IK.x)(sr, new RegExp(`(${hK(Kr)})(?![\\w-])`, "gi"), (0, IK.l)("\\w-"), (rr => {
```

#### 2265. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25426` → after: `L25426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25426) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25426)

```diff
-                                     return /^T/.test(Me) ? `T${Ne.slice(1)}` : Ne
+                                     return /^T/.test(Lr) ? `T${Cr.slice(1)}` : Cr
```

#### 2266. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25433` → after: `L25433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25433) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25433)

```diff
-                                 Ve = [...null !== ke && void 0 !== ke ? ke : [], ...null !== ie && void 0 !== ie ? ie : []].flatMap((ee => "deaths" === ee.kind ? [ee.square] : [])),
+                                 Jr = [...null !== yr && void 0 !== yr ? yr : [], ...null !== qr && void 0 !== qr ? qr : []].flatMap((rr => "deaths" === rr.kind ? [rr.square] : [])),
```

#### 2267. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25438` → after: `L25438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25438) · [Before (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25438)

```diff
-                                     hU: []
+                                     eN: []
```

#### 2268. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25464` → after: `L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25464) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25464)

```diff
-                                     hU: []
+                                     eN: []
```

#### 2269. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25467` → after: `L25467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25467) · [Before (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25467)

```diff
-                                     hU: Be
+                                     eN: pr
```

#### 2270. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25491` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25491) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25491)

```diff
-                                     Qe = `${null!==Pe&&void 0!==Pe?Pe:""}\n${Ne}\n${Ne.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     br = `${null!==tr&&void 0!==tr?tr:""}\n${Cr}\n${Cr.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2271. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25500` → after: `L25500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25500) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25500)

```diff
-                                 }(Le, Ee, null !== (fe = null === ve || void 0 === ve ? void 0 : ve.text) && void 0 !== fe ? fe : null, Ce).markdown,
+                                 }(Pr, Kr, null !== (sr = null === fr || void 0 === fr ? void 0 : fr.text) && void 0 !== sr ? sr : null, or).markdown,
```

#### 2272. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25504` → after: `L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25504) · [Before (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25504)

```diff
-                                       if (null === Me || void 0 === Me || ee.length > xE || 0 === (null !== (Pe = Me.messages) && void 0 !== Pe ? Pe : []).length) return {
+                                       if (null === Lr || void 0 === Lr || rr.length > MK || 0 === (null !== (tr = Lr.messages) && void 0 !== tr ? tr : []).length) return {
```

#### 2273. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25554` → after: `L25554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25554) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25554)

```diff
-                                         if (null !== ee && uF(ee.text)) fe = null !== (Fe = Pe.get("fixFirst")) && void 0 !== Fe ? Fe : [], Pe.set("fixFirst", fe), fe.push(Ke);
+                                         if (null !== rr && xk(rr.text)) sr = null !== (kr = tr.get("fixFirst")) && void 0 !== kr ? kr : [], tr.set("fixFirst", sr), sr.push(Nr);
```

#### 2274. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25557` → after: `L25557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25557) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25557)

```diff
-                                           Ee ??= ee.style, nF(ee.text) === ZF(ie, !0).toLowerCase() && Be.add(ie), fe = null !== (ge = Pe.get(ie)) && void 0 !== ge ? ge : [], Pe.set(ie, fe), fe.length > 0 && fe.push(oF)
+                                           Kr ??= rr.style, Ek(rr.text) === jk(qr, !0).toLowerCase() && pr.add(qr), sr = null !== (Sr = tr.get(qr)) && void 0 !== Sr ? Sr : [], tr.set(qr, sr), sr.length > 0 && sr.push(ik)
```

#### 2275. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25576` → after: `L25576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25576) · [Before (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25576)

```diff
-                                     fe = null === Be || null === Ee ? Be : {
+                                     sr = null === pr || null === Kr ? pr : {
```

#### 2276. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25639)

```diff
-                                       return null === ee || 0 === Pe.length ? ee : {
+                                       return null === rr || 0 === tr.length ? rr : {
```

#### 2277. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25643` → after: `L25643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25643) · [Before (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25643)

```diff
-                                     }(null !== (ee = null === Fe || void 0 === Fe ? void 0 : Fe.grounds) && void 0 !== ee ? ee : null, re.repairs),
+                                     }(null !== (rr = null === kr || void 0 === kr ? void 0 : kr.grounds) && void 0 !== rr ? rr : null, jr.repairs),
```

#### 2278. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25677)

```diff
-                                         Pe = null === Ne ? Me : vZ(Me, Ne, Ie).markdown;
+                                         tr = null === Cr ? Lr : gw(Lr, Cr, gr).markdown;
```

#### 2279. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25734` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25734) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25734)

```diff
-                                         markdown: 0 === Be.length ? ee : fe.join("\n"),
+                                         markdown: 0 === pr.length ? rr : sr.join("\n"),
```

#### 2280. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25744` → after: `L25744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25744) · [Before (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25744)

```diff
-                                     layout: 0 === Me ? Ye : {
+                                     layout: 0 === Lr ? Ar : {
```

#### 2281. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25779` → after: `L25779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25779) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25779)

```diff
-                                 he = null === Ie || null === qe || null === je || je === qe ? Ie : Qu(Ie, fx(qe, je));
+                                 zr = null === gr || null === Mr || null === Qr || Qr === Mr ? gr : sv(gr, bI(Mr, Qr));
```

#### 2282. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25823` → after: `L25823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25823) · [Before (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25823)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${HE(Me)}(?![\\w$])`, "i").test(ee)
+                               return new RegExp(`(?:^|[^\\w$])${hK(Lr)}(?![\\w$])`, "i").test(rr)
```

#### 2283. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25831)

```diff
-                               return (0, YE.c)(ee, /[A-Za-z_$][\w$]*(?![\w$])/g, YE.i).map((ee => {
+                               return (0, IK.e)(rr, /[A-Za-z_$][\w$]*(?![\w$])/g, IK.o).map((rr => {
```

#### 2284. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25840` → after: `L25840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25840) · [Before (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25840)

```diff
-                                 Be = null !== (Me = new RegExp(String.raw`^\s*${Pe}\s*===?\s*(-?\d+)\s*$`).exec(ee)) && void 0 !== Me ? Me : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Pe}\s*$`).exec(ee);
+                                 pr = null !== (Lr = new RegExp(String.raw`^\s*${tr}\s*===?\s*(-?\d+)\s*$`).exec(rr)) && void 0 !== Lr ? Lr : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${tr}\s*$`).exec(rr);
```

#### 2285. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25851` → after: `L25851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25851) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25851)

```diff
-                               const Be = new Set([...Me.callbacks, ...null !== (Pe = Me.functions) && void 0 !== Pe ? Pe : []].map((ee => {
+                               const pr = new Set([...Lr.callbacks, ...null !== (tr = Lr.functions) && void 0 !== tr ? tr : []].map((rr => {
```

#### 2286. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25869` → after: `L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25869) · [Before (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25869)

```diff
-                                     const Ee = new RegExp(`^${HE(Me)} (\\d{1,4})$`).exec(ee);
+                                     const Kr = new RegExp(`^${hK(Lr)} (\\d{1,4})$`).exec(rr);
```

#### 2287. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25876` → after: `L25876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25876) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25876)

```diff
-                                     else if (ee.startsWith(`${Me}: `) && ee.length > Me.length + 2) {
+                                     else if (rr.startsWith(`${Lr}: `) && rr.length > Lr.length + 2) {
```

#### 2288. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25908` → after: `L25908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25908) · [Before (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25908)

```diff
-                               const Ne = Ax(fe, `${Pe}\n${Me}`, Be)[0],
+                               const Cr = FI(sr, `${tr}\n${Lr}`, pr)[0],
```

#### 2289. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25916` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25916) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25916)

```diff
-                                   const Be = [...Me.callbacks, ...null !== (Pe = Me.functions) && void 0 !== Pe ? Pe : []].filter((Me => Me.name === ee));
+                                   const pr = [...Lr.callbacks, ...null !== (tr = Lr.functions) && void 0 !== tr ? tr : []].filter((Lr => Lr.name === rr));
```

#### 2290. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25944` → after: `L25944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25944) · [Before (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25944)

```diff
-                                   const ge = null !== (Be = null === (fe = ee.valueExpression) || void 0 === fe ? void 0 : fe.trim()) && void 0 !== Be ? Be : null;
+                                   const Sr = null !== (pr = null === (sr = rr.valueExpression) || void 0 === sr ? void 0 : sr.trim()) && void 0 !== pr ? pr : null;
```

#### 2291. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25950` → after: `L25950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25950) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25950)

```diff
-                                         fe = Oe === ix[0] || Oe === ix[3] || Be !== Pe || /^[A-Za-z_$][\w$.]*$/.test(null !== Pe && void 0 !== Pe ? Pe : "");
+                                         sr = er === eI[0] || er === eI[3] || pr !== tr || /^[A-Za-z_$][\w$.]*$/.test(null !== tr && void 0 !== tr ? tr : "");
```

#### 2292. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25952` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25952) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25952)

```diff
-                                         Fe = `${Be} === ${Number(Me)}`;
+                                         kr = `${pr} === ${Number(Lr)}`;
```

#### 2293. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25957-L25958` → after: `L25957-L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25957-L25958) · [Before (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25957-L25958)

```diff
-                                     Ke = null === Ue ? null : null !== (Ee = null !== (Ne = null !== (Qe = Ue[1]) && void 0 !== Qe ? Qe : Ue[2]) && void 0 !== Ne ? Ne : Ue[3]) && void 0 !== Ee ? Ee : null,
-                                     ke = null !== Ke && void 0 !== Ke ? Ke : ee.numberExpression,
+                                     Nr = null === Rr ? null : null !== (Kr = null !== (Cr = null !== (br = Rr[1]) && void 0 !== br ? br : Rr[2]) && void 0 !== Cr ? Cr : Rr[3]) && void 0 !== Kr ? Kr : null,
+                                     yr = null !== Nr && void 0 !== Nr ? Nr : rr.numberExpression,
```

#### 2294. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25965-L25966` → after: `L25965-L25966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25965-L25966) · [Before (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25965-L25966)

```diff
-                                       Be = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${HE(ee)}(?![\\w$])`).test(ge);
-                                     bx(ge).includes(ee) && Pe >= 0 && (null !== Ke || !Be) && (Fe = `${ee} === ${Pe}`)
+                                       pr = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${hK(rr)}(?![\\w$])`).test(Sr);
+                                     HI(Sr).includes(rr) && tr >= 0 && (null !== Nr || !pr) && (kr = `${rr} === ${tr}`)
```

#### 2295. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25969` → after: `L25969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25969) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25969)

```diff
-                                   return null !== Fe && bx(Fe).every((ee => me.has(ee))) ? Fe : null
+                                   return null !== kr && HI(kr).every((rr => ar.has(rr))) ? kr : null
```

#### 2296. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25984` → after: `L25984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25984) · [Before (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25984)

```diff
-                               const De = (null !== (Ee = Be.messages) && void 0 !== Ee ? Ee : []).filter((ee => {
+                               const cr = (null !== (Kr = pr.messages) && void 0 !== Kr ? Kr : []).filter((rr => {
```

#### 2297. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L25988` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L25988) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L25988)

```diff
-                                 be = 1 !== De.length || Qx.test(`${Pe}\n${Me}`) ? Qe : De[0].at;
+                                 lr = 1 !== cr.length || RI.test(`${tr}\n${Lr}`) ? br : cr[0].at;
```

#### 2298. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26020` → after: `L26020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26020) · [Before (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26020)

```diff
-                                 for (const Qe of (0, YE.c)(ee, LR, YE.i)) HR(Qe[0], Me, Pe, Be) || (Qe.index > Ne && Ee.push({
+                                 for (const br of (0, IK.e)(rr, TZ, IK.o)) AZ(br[0], Lr, tr, pr) || (br.index > Cr && Kr.push({
```

#### 2299. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26030` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26030) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26030)

```diff
-                                 title: !0 === ee.isApiCall ? Qe : Ne("Not found in your code"),
+                                 title: !0 === rr.isApiCall ? br : Cr("Not found in your code"),
```

#### 2300. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26032` → after: `L26032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26032) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26032)

```diff
-                               }, `${Me}-name-${Pe}`) : ee.text))
+                               }, `${Lr}-name-${tr}`) : rr.text))
```

#### 2301. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26059` → after: `L26059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26059) · [Before (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26059)

```diff
-                               }, `${Pe}-number-${Me}`)] : Jx(ee.text, `${Pe}-${Me}`, Be)))
+                               }, `${tr}-number-${Lr}`)] : TI(rr.text, `${tr}-${Lr}`, pr)))
```

#### 2302. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26063` → after: `L26063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26063) · [Before (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26063)

```diff
-                               return null === ee.suggestion ? Me("Not a Bloxd item") : `${Me("Not a Bloxd item")}: ${Me("Bloxd writes it")} "${ee.suggestion}"`
+                               return null === rr.suggestion ? Lr("Not a Bloxd item") : `${Lr("Not a Bloxd item")}: ${Lr("Bloxd writes it")} "${rr.suggestion}"`
```

#### 2303. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26074` → after: `L26074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26074) · [Before (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26074)

```diff
-                               for (const ge of Ne) Qe.push(...Jx(ee.slice(Fe, ge.start), `${Me}-${Fe}`, Pe, Be)), Qe.push((0, oe.jsx)("span", {
+                               for (const Sr of Cr) br.push(...TI(rr.slice(kr, Sr.start), `${Lr}-${kr}`, tr, pr)), br.push((0, Yr.jsx)("span", {
```

#### 2304. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26078-L26079` → after: `L26078-L26079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26078-L26079) · [Before (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26078-L26079)

```diff
-                               }, `${Me}-item-${ge.start}`)), Fe = ge.end;
-                               return Qe.push(...Jx(ee.slice(Fe), `${Me}-${Fe}`, Pe, Be)), Qe
+                               }, `${Lr}-item-${Sr.start}`)), kr = Sr.end;
+                               return br.push(...TI(rr.slice(kr), `${Lr}-${kr}`, tr, pr)), br
```

#### 2305. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26094` → after: `L26094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26094) · [Before (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26094)

```diff
-                                 ke <= Ee || (Ee > Qe && Ne.push(...Xx(ee.slice(Qe, Ee), Me + ee.slice(0, Qe), `${Be}-${Qe}`, fe)), Ne.push((0, oe.jsx)("span", {
+                                 yr <= Kr || (Kr > br && Cr.push(...JI(rr.slice(br, Kr), Lr + rr.slice(0, br), `${pr}-${br}`, sr)), Cr.push((0, Yr.jsx)("span", {
```

#### 2306. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26098` → after: `L26098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26098) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26098)

```diff
-                                 }, `${Be}-marked-${Ee}`)), Qe = ke)
+                                 }, `${pr}-marked-${Kr}`)), br = yr)
```

#### 2307. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26100` → after: `L26100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26100) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26100)

```diff
-                               return 0 === Qe ? Xx(ee, Me, Be, fe) : (Qe < ee.length && Ne.push(...Xx(ee.slice(Qe), Me + ee.slice(0, Qe), `${Be}-${Qe}`, fe)), Ne)
+                               return 0 === br ? JI(rr, Lr, pr, sr) : (br < rr.length && Cr.push(...JI(rr.slice(br), Lr + rr.slice(0, br), `${pr}-${br}`, sr)), Cr)
```

#### 2308. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26111` → after: `L26111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26111) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26111)

```diff
-                                 title: `${Pe("What your code says")}: ${Me.hint}`,
+                                 title: `${tr("What your code says")}: ${Lr.hint}`,
```

#### 2309. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26125` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26125) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26125)

```diff
-                                 title: `${Pe("Worked out by Studio from your code")}:\n${Me.hint}`,
+                                 title: `${tr("Worked out by Studio from your code")}:\n${Lr.hint}`,
```

#### 2310. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26165` → after: `L26165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26165) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26165)

```diff
-                                   }, `${Me}-note-${Ne}`))
+                                   }, `${Lr}-note-${Cr}`))
```

#### 2311. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26171-L26172` → after: `L26171-L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26171-L26172) · [Before (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26171-L26172)

```diff
-                                     const Fe = Math.min(ge, Math.max(Ue, null !== (Ke = null === (ke = Ee[Ne]) || void 0 === ke ? void 0 : ke.end) && void 0 !== Ke ? Ke : ge));
-                                     Fe > Ue && Be.push(...Vx(ee.slice(Ue, Fe), ee.slice(0, Ue), Ue, `${Me}-${Ue}`, Pe, fe)), Ue = Fe, Qe(Ue)
+                                     const kr = Math.min(Sr, Math.max(Rr, null !== (Nr = null === (yr = Kr[Cr]) || void 0 === yr ? void 0 : yr.end) && void 0 !== Nr ? Nr : Sr));
+                                     kr > Rr && pr.push(...oI(rr.slice(Rr, kr), rr.slice(0, Rr), Rr, `${Lr}-${Rr}`, tr, sr)), Rr = kr, br(Rr)
```

#### 2312. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26176` → after: `L26176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26176) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26176)

```diff
-                               for (const ie of ee.matchAll(dX.e)) {
+                               for (const qr of rr.matchAll(Rn.g)) {
```

#### 2313. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26178-L26179` → after: `L26178-L26179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26178-L26179) · [Before (L26178-L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26178-L26179)

```diff
-                                 const [, Ee, Ne, de, me, Oe, Re] = ie, ue = `${Me}-${ie.index}`, Ze = ee.slice(0, ie.index);
-                                 if (void 0 !== Ee) Be.push((0, dX.g)(Ee, Ne));
+                                 const [, Kr, Cr, Br, ar, er, Zr] = qr, vr = `${Lr}-${qr.index}`, wr = rr.slice(0, qr.index);
+                                 if (void 0 !== Kr) pr.push((0, Rn.i)(Kr, Cr));
```

#### 2314. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26183` → after: `L26183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26183) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26183)

```diff
-                                     children: Vx(null !== (Ue = null !== de && void 0 !== de ? de : me) && void 0 !== Ue ? Ue : "", Ze, ie.index + 2, ue, Pe, fe)
+                                     children: oI(null !== (Rr = null !== Br && void 0 !== Br ? Br : ar) && void 0 !== Rr ? Rr : "", wr, qr.index + 2, vr, tr, sr)
```

#### 2315. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26197` → after: `L26197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26197) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26197)

```diff
-                                       children: Gx(null !== Re && void 0 !== Re ? Re : "", ue, Pe, "code")
+                                       children: PI(null !== Zr && void 0 !== Zr ? Zr : "", vr, tr, "code")
```

#### 2316. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26199` → after: `L26199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26199) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26199)

```diff
-                                     Ee = void 0 === ee ? si(null !== Re && void 0 !== Re ? Re : "") : null;
+                                     Kr = void 0 === rr ? zq(null !== Zr && void 0 !== Zr ? Zr : "") : null;
```

#### 2317. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26202` → after: `L26202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26202) · [Before (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26202)

```diff
-                                     title: (Ke = Ee, ke = Pe.t, `${ke("World Code has no")} ${Ke}, ${ke("so this code won't run")}`),
+                                     title: (Nr = Kr, yr = tr.t, `${yr("World Code has no")} ${Nr}, ${yr("so this code won't run")}`),
```

#### 2318. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26204` → after: `L26204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26204) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26204)

```diff
-                                   }, ue) : void 0 === ee ? Me : (0, oe.jsx)("span", {
+                                   }, vr) : void 0 === rr ? Lr : (0, Yr.jsx)("span", {
```

#### 2319. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26229` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26229) · [Before (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26229)

```diff
-                                 children: [(0, oe.jsx)(Se.c, {
+                                 children: [(0, Yr.jsx)(xr.d, {
```

#### 2320. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26232` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26232) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26232)

```diff
-                                 }), void 0 === Fe ? Qe : (0, oe.jsxs)(oe.Fragment, {
+                                 }), void 0 === kr ? br : (0, Yr.jsxs)(Yr.Fragment, {
```

#### 2321. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26255` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26255) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26255)

```diff
-                               qx = new RegExp(`${xx}([${String.fromCharCode(Hx)}-${String.fromCharCode(63743)}])`, "g");
+                               GI = new RegExp(`${hI}([${String.fromCharCode(mI)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2322. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26259` → after: `L26259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26259) · [Before (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26259)

```diff
-                                 Be = ee.replace(Yx, ((ee, Me) => Tx.test(Me) ? ee : Me.startsWith("[[") && Me.endsWith("]]") && null !== nP(Me.slice(2, -2)) ? Me : (Pe.push(ee), xx + String.fromCharCode(Hx + Pe.length - 1)))),
+                                 pr = rr.replace(XI, ((rr, Lr) => MI.test(Lr) ? rr : Lr.startsWith("[[") && Lr.endsWith("]]") && null !== Ht(Lr.slice(2, -2)) ? Lr : (tr.push(rr), hI + String.fromCharCode(mI + tr.length - 1)))),
```

#### 2323. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26266` → after: `L26266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26266) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26266)

```diff
-                                     "" !== ee && ("text" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? Pe.text += ee : Me.push({
+                                     "" !== rr && ("text" === (null === tr || void 0 === tr ? void 0 : tr.kind) ? tr.text += rr : Lr.push({
```

#### 2324. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26284` → after: `L26284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26284) · [Before (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26284)

```diff
-                                     const ke = null !== (Ee = null === (Ne = aP.exec(ee.slice(Be))) || void 0 === Ne ? void 0 : Ne[0]) && void 0 !== Ee ? Ee : "";
+                                     const yr = null !== (Kr = null === (Cr = Yt.exec(rr.slice(pr))) || void 0 === Cr ? void 0 : Cr[0]) && void 0 !== Kr ? Kr : "";
```

#### 2325. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26308` → after: `L26308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26308) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26308)

```diff
-                                   const ie = hK(Number((null !== (ke = null !== fe && void 0 !== fe ? fe : Ne) && void 0 !== ke ? ke : "").replace(/,/g, "")), null !== Ee && void 0 !== Ee ? Ee : Qe, Number(Fe.replace(/,/g, "")), ge);
+                                   const qr = Ly(Number((null !== (yr = null !== sr && void 0 !== sr ? sr : Cr) && void 0 !== yr ? yr : "").replace(/,/g, "")), null !== Kr && void 0 !== Kr ? Kr : br, Number(kr.replace(/,/g, "")), Sr);
```

#### 2326. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26313` → after: `L26313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26313) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26313)

```diff
-                                   return void 0 === Re ? ee : `${ek(Re,Me)}${ee.slice(Me.length)}`
+                                   return void 0 === Zr ? rr : `${py(Zr,Lr)}${rr.slice(Lr.length)}`
```

#### 2327. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26332` → after: `L26332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26332) · [Before (L26332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26332)

```diff
-                               return void 0 === ee[3] || !(0, YE.b)(ee, "*\\w")
+                               return void 0 === rr[3] || !(0, IK.d)(rr, "*\\w")
```

#### 2328. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26342` → after: `L26342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26342) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26342)

```diff
-                                 return (0, YE.q)(ee, cx, jx, (ee => {
+                                 return (0, IK.x)(rr, zI, UI, (rr => {
```

#### 2329. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26348-L26349` → after: `L26348-L26349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26348-L26349) · [Before (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26348-L26349)

```diff
-                                   const Ne = null !== Be && void 0 !== Be ? Be : "*";
-                                   return (null !== fe && void 0 !== fe ? fe : Ee).split(/(\[\[[^\]\n]+\]\])/).map(((ee, Me) => {
+                                   const Cr = null !== pr && void 0 !== pr ? pr : "*";
+                                   return (null !== sr && void 0 !== sr ? sr : Kr).split(/(\[\[[^\]\n]+\]\])/).map(((rr, Lr) => {
```

#### 2330. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26353` → after: `L26353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26353) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26353)

```diff
-                                     return `${Pe}${Ne}${ee.trim()}${Ne}${Be}`
+                                     return `${tr}${Cr}${rr.trim()}${Cr}${pr}`
```

#### 2331. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26366-L26367` → after: `L26366-L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26366-L26367) · [Before (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26366-L26367)

```diff
-                                     ie = null === ke || "heatmap" !== ee.link.key ? ke : ON(ZN(ke, null === (ge = Pe.checkData) || void 0 === ge ? void 0 : ge.heatmapEvents), Ke),
-                                     de = null !== ie || "heatmap" !== ee.link.key ? ie : XJ(rN(Qe(Be), Ne(Be + 1, Ee.length) + fe), {
+                                     qr = null === yr || "heatmap" !== rr.link.key ? yr : vC(jC(yr, null === (Sr = tr.checkData) || void 0 === Sr ? void 0 : Sr.heatmapEvents), Nr),
+                                     Br = null !== qr || "heatmap" !== rr.link.key ? qr : Hi(cC(br(pr), Cr(pr + 1, Kr.length) + sr), {
```

#### 2332. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26375` → after: `L26375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26375) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26375)

```diff
-                                   }, `${Me}stat-${Be}`)]
+                                   }, `${Lr}stat-${pr}`)]
```

#### 2333. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26377` → after: `L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26377) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26377)

```diff
-                                 return Cx(ee.text, `${Me}${Be}`, Pe)
+                                 return dI(rr.text, `${Lr}${pr}`, tr)
```

#### 2334. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26389` → after: `L26389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26389) · [Before (L26389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26389)

```diff
-                                 children: [(0, oe.jsx)(Se.c, {
+                                 children: [(0, Yr.jsx)(xr.d, {
```

#### 2335. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26392` → after: `L26392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26392) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26392)

```diff
-                                 }), null === Me ? Pe("Studio has no data on this: a guess") : `${Pe("Only")} ${Me} ${Pe("players so far: a guess")}`]
+                                 }), null === Lr ? tr("Studio has no data on this: a guess") : `${tr("Only")} ${Lr} ${tr("players so far: a guess")}`]
```

#### 2336. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26405-L26406` → after: `L26405-L26406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26405-L26406) · [Before (L26405-L26406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26405-L26406)

```diff
-                                 title: `${Pe("What your code says")}: ${Me.hint}`,
-                                 children: [(0, oe.jsx)(Se.c, {
+                                 title: `${tr("What your code says")}: ${Lr.hint}`,
+                                 children: [(0, Yr.jsx)(xr.d, {
```

#### 2337. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26434` → after: `L26434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26434) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26434)

```diff
-                                     }), " ", Pe("events"), "" === ee.category ? "" : ` ${Pe("in")} ${ee.category}`, " ", Pe("are at"), " ", ee.text]
+                                     }), " ", tr("events"), "" === rr.category ? "" : ` ${tr("in")} ${rr.category}`, " ", tr("are at"), " ", rr.text]
```

#### 2338. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26441` → after: `L26441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26441) · [Before (L26441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26441)

```diff
-                                 children: [(0, oe.jsx)(Se.c, {
+                                 children: [(0, Yr.jsx)(xr.d, {
```

#### 2339. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L26463` → after: `L26463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR26463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L26463) · [Before (L26463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L26463)

```diff
-                                 children: [(0, oe.jsx)(Se.c, {
+                                 children: [(0, Yr.jsx)(xr.d, {
```
