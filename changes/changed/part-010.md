# Changed — Bundle Modifications Report (Part 010 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `10 / 134` (**402** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (2840 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1204. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14679-L14682` → after: `L14679-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14679-L14682) · [Before (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14679-L14682)

```diff
-                 function er(ee) {
-                   if (ee.length < lS) return null;
-                   const Me = ee.slice(1).reduce(((Me, Pe, Be) => Me + (Pe - ee[Be]) ** 2), 0) / (2 * (ee.length - 1)),
-                     Pe = ee.slice(-wS);
+                 function zx(rr) {
+                   if (rr.length < ix) return null;
+                   const Lr = rr.slice(1).reduce(((Lr, tr, pr) => Lr + (tr - rr[pr]) ** 2), 0) / (2 * (rr.length - 1)),
+                     tr = rr.slice(-Ex);
```

#### 1205. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14684-L14686` → after: `L14684-L14686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14684-L14686) · [Before (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14684-L14686)

```diff
-                     low: Math.min(...Pe),
-                     high: Math.max(...Pe),
-                     averageMargin: GS * Math.sqrt(Me / wS)
+                     low: Math.min(...tr),
+                     high: Math.max(...tr),
+                     averageMargin: nx * Math.sqrt(Lr / Ex)
```

#### 1206. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14690-L14691` → after: `L14690-L14691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14690-L14691) · [Before (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14690-L14691)

```diff
-                 function Mr(ee, Me) {
-                   return null === ee || ee <= 0 || ee * wS < bS ? null : null !== Me ? {
+                 function Ux(rr, Lr) {
+                   return null === rr || rr <= 0 || rr * Ex < gx ? null : null !== Lr ? {
```

#### 1207. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14693` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14693) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14693)

```diff
-                     days: wS,
+                     days: Ex,
```

#### 1208. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14695-L14696` → after: `L14695-L14696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14695-L14696) · [Before (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14695-L14696)

```diff
-                       low: Me.low,
-                       high: Me.high
+                       low: Lr.low,
+                       high: Lr.high
```

#### 1209. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14700` → after: `L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14700) · [Before (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14700)

```diff
-                     days: Math.min(wS, Math.max(oS, Math.ceil(bS / ee))),
+                     days: Math.min(Ex, Math.max(Hx, Math.ceil(gx / rr))),
```

#### 1210. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14705-L14715` → after: `L14705-L14715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14705-L14715) · [Before (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14705-L14715)

```diff
-                 function Pr(ee, Me) {
-                   var Pe, Be;
-                   const fe = (null !== ee && void 0 !== ee ? ee : "").split("\n").filter((ee => "" !== ee.trim())),
-                     Ee = 1 === fe.length ? hg(fe[0]) : null;
-                   if (null === Ee || null === Me) return null;
-                   let Ne = Ee.path,
-                     Qe = null !== (Pe = Me.get(Ne)) && void 0 !== Pe ? Pe : null;
-                   if (null === Qe && !Ne.includes(".")) {
-                     const ee = [...Me].filter((ee => {
-                       let [Me] = ee;
-                       return Me.endsWith(`.${Ee.path}`)
+                 function rj(rr, Lr) {
+                   var tr, pr;
+                   const sr = (null !== rr && void 0 !== rr ? rr : "").split("\n").filter((rr => "" !== rr.trim())),
+                     Kr = 1 === sr.length ? LR(sr[0]) : null;
+                   if (null === Kr || null === Lr) return null;
+                   let Cr = Kr.path,
+                     br = null !== (tr = Lr.get(Cr)) && void 0 !== tr ? tr : null;
+                   if (null === br && !Cr.includes(".")) {
+                     const rr = [...Lr].filter((rr => {
+                       let [Lr] = rr;
+                       return Lr.endsWith(`.${Kr.path}`)
```

#### 1211. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14717` → after: `L14717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14717) · [Before (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14717)

```diff
-                     Ne = 1 === ee.length ? ee[0][0] : Ne, Qe = 1 === ee.length ? ee[0][1] : null
+                     Cr = 1 === rr.length ? rr[0][0] : Cr, br = 1 === rr.length ? rr[0][1] : null
```

#### 1212. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14719-L14722` → after: `L14719-L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14719-L14722) · [Before (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14719-L14722)

```diff
-                   const Fe = null === Qe ? null : null === (Be = hg(Qe)) || void 0 === Be ? void 0 : Be.value,
-                     ge = ee => ee.replace(/\s+/g, "");
-                   if (null === Qe || void 0 === Fe || null === Fe || ge(Fe) === ge(Ee.value)) return null;
-                   const Ue = Ne.lastIndexOf(".");
+                   const kr = null === br ? null : null === (pr = LR(br)) || void 0 === pr ? void 0 : pr.value,
+                     Sr = rr => rr.replace(/\s+/g, "");
+                   if (null === br || void 0 === kr || null === kr || Sr(kr) === Sr(Kr.value)) return null;
+                   const Rr = Cr.lastIndexOf(".");
```

#### 1213. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14724-L14725` → after: `L14724-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14724-L14725) · [Before (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14724-L14725)

```diff
-                     line: Qe,
-                     inside: -1 === Ue ? null : Ne.slice(0, Ue)
+                     line: br,
+                     inside: -1 === Rr ? null : Cr.slice(0, Rr)
```

#### 1214. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14729-L14734` → after: `L14729-L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14729-L14734) · [Before (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14729-L14734)

```diff
-                 function Br(ee) {
-                   var Me, Pe;
-                   const Be = null === ee ? null : null !== (Me = null !== (Pe = (0, YE.c)(ee, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, YE.e)("\\w.,"))[0]) && void 0 !== Pe ? Pe : (0, YE.c)(ee, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
-                   return null === Be ? null : {
-                     now: Number(Be[1].replace(/,/g, "")),
-                     target: Number(Be[2].replace(/,/g, ""))
+                 function Lj(rr) {
+                   var Lr, tr;
+                   const pr = null === rr ? null : null !== (Lr = null !== (tr = (0, IK.e)(rr, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, IK.l)("\\w.,"))[0]) && void 0 !== tr ? tr : (0, IK.e)(rr, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
+                   return null === pr ? null : {
+                     now: Number(pr[1].replace(/,/g, "")),
+                     target: Number(pr[2].replace(/,/g, ""))
```

#### 1215. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14738-L14739` → after: `L14738-L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14738-L14739) · [Before (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14738-L14739)

```diff
-                 function fr(ee) {
-                   return "playersStillPlaying" === ee ? "sessionDropoff" : ee
+                 function tj(rr) {
+                   return "playersStillPlaying" === rr ? "sessionDropoff" : rr
```

#### 1216. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14742-L14744` → after: `L14742-L14744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14742-L14744) · [Before (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14742-L14744)

```diff
-                 function Er(ee, Me, Pe, Be) {
-                   let fe = null;
-                   if (null !== Me) fe = fr(Me.statKey) === fr(Pe) ? Br(Me.change) : null;
+                 function pj(rr, Lr, tr, pr) {
+                   let sr = null;
+                   if (null !== Lr) sr = tj(Lr.statKey) === tj(tr) ? Lj(Lr.change) : null;
```

#### 1217. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14746-L14766` → after: `L14746-L14766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14746-L14766) · [Before (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14746-L14766)

```diff
-                     var Ee;
-                     const Me = LS(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && null !== Br(ee)));
-                     fe = null !== (Ee = Br(ee.target)) && void 0 !== Ee ? Ee : Br(null !== Me && void 0 !== Me ? Me : null)
-                   }
-                   return null === fe || ! function(ee, Me) {
-                     return Math.abs(ee - Me) <= (Me >= 10 ? Math.max(.5, .01 * Me) : .05) + 1e-9
-                   }(fe.now, Be) || fe.target <= Be ? null : fe.target
-                 }
- 
-                 function Nr(ee, Me, Pe, Be) {
-                   var fe, Ee, Ne;
-                   const Qe = function(ee, Me) {
-                     const Pe = null === ee.target ? void 0 : yS(ee.target)[0];
-                     if (void 0 !== Pe) return Pe;
-                     if (null !== Me) return Me.statKey;
-                     const Be = LS(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && yS(ee).length > 0));
- ... (5 more removed lines; see GitHub link above)
+                     var Kr;
+                     const Lr = Jx(rr).find((rr => /\b(check|target|aim)\b/i.test(rr) && null !== Lj(rr)));
+                     sr = null !== (Kr = Lj(rr.target)) && void 0 !== Kr ? Kr : Lj(null !== Lr && void 0 !== Lr ? Lr : null)
+                   }
+                   return null === sr || ! function(rr, Lr) {
+                     return Math.abs(rr - Lr) <= (Lr >= 10 ? Math.max(.5, .01 * Lr) : .05) + 1e-9
+                   }(sr.now, pr) || sr.target <= pr ? null : sr.target
+                 }
+ 
+                 function sj(rr, Lr, tr, pr) {
+                   var sr, Kr, Cr;
+                   const br = function(rr, Lr) {
+                     const tr = null === rr.target ? void 0 : Tx(rr.target)[0];
+                     if (void 0 !== tr) return tr;
+                     if (null !== Lr) return Lr.statKey;
+                     const pr = Jx(rr).find((rr => /\b(check|target|aim)\b/i.test(rr) && Tx(rr).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1218. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14769-L14788` → after: `L14769-L14788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14769-L14788) · [Before (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14769-L14788)

```diff
-                         var fe, Ee, Ne;
-                         const ee = Be.sessions;
-                         if (null === ee) return null;
-                         const Pe = function(ee) {
-                             var Me;
-                             if (null === ee) return null;
-                             if (/\bfirst minute\b/i.test(ee)) return 1;
-                             const Pe = ee.replace(/\[\[[^\]]*\]\]/g, ""),
-                               Be = null !== (Me = (0, YE.c)(Pe, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, YE.e)("\\w."))[0]) && void 0 !== Me ? Me : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Pe);
-                             return null === Be ? null : Number(Be[1])
-                           }(Me.target),
-                           Qe = null === Pe ? function(ee, Me) {
-                             var Pe;
-                             if (null === ee) return null;
-                             const Be = ee => ee >= 1 && void 0 !== Me[ee],
-                               fe = jS.exec(ee);
- ... (4 more removed lines; see GitHub link above)
+                         var sr, Kr, Cr;
+                         const rr = pr.sessions;
+                         if (null === rr) return null;
+                         const tr = function(rr) {
+                             var Lr;
+                             if (null === rr) return null;
+                             if (/\bfirst minute\b/i.test(rr)) return 1;
+                             const tr = rr.replace(/\[\[[^\]]*\]\]/g, ""),
+                               pr = null !== (Lr = (0, IK.e)(tr, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, IK.l)("\\w."))[0]) && void 0 !== Lr ? Lr : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(tr);
+                             return null === pr ? null : Number(pr[1])
+                           }(Lr.target),
+                           br = null === tr ? function(rr, Lr) {
+                             var tr;
+                             if (null === rr) return null;
+                             const pr = rr => rr >= 1 && void 0 !== Lr[rr],
+                               sr = mx.exec(rr);
+ ... (4 more added lines; see GitHub link above)
```

#### 1219. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14792-L14799` → after: `L14792-L14799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14792-L14799) · [Before (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14792-L14799)

```diff
-                             for (const Qe of pS) {
-                               const Me = Qe.exec(ee);
-                               if (null !== Me) {
-                                 const ee = hS(Me[1]),
-                                   Pe = sS.find((Me => Me > ee && Be(Me)));
-                                 return void 0 === Pe ? null : {
-                                   minutes: Pe,
-                                   after: ee
+                             for (const br of Mx) {
+                               const Lr = br.exec(rr);
+                               if (null !== Lr) {
+                                 const rr = Qx(Lr[1]),
+                                   tr = Gx.find((Lr => Lr > rr && pr(Lr)));
+                                 return void 0 === tr ? null : {
+                                   minutes: tr,
+                                   after: rr
```

#### 1220. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14803-L14806` → after: `L14803-L14806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14803-L14806) · [Before (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14803-L14806)

```diff
-                             const Ee = cS.exec(ee),
-                               Ne = null === Ee ? null : hS(null !== (Pe = Ee[1]) && void 0 !== Pe ? Pe : Ee[2]);
-                             return null !== Ne && Be(Ne) ? {
-                               minutes: Ne,
+                             const Kr = hx.exec(rr),
+                               Cr = null === Kr ? null : Qx(null !== (tr = Kr[1]) && void 0 !== tr ? tr : Kr[2]);
+                             return null !== Cr && pr(Cr) ? {
+                               minutes: Cr,
```

#### 1221. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14809-L14814` → after: `L14809-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14809-L14814) · [Before (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14809-L14814)

```diff
-                           }(Me.title, ee.percents) : null,
-                           Fe = null !== (fe = null !== Pe && void 0 !== Pe ? Pe : null === Qe || void 0 === Qe ? void 0 : Qe.minutes) && void 0 !== fe ? fe : "dropoff" === (null === (Ee = Be.problem) || void 0 === Ee ? void 0 : Ee.kind) ? Be.problem.minute : fM.k,
-                           ge = ee.percents[Fe],
-                           Ue = tS(ee.days, Be.dailyPlays);
-                         return void 0 === ge || Fe < 1 || null === Ue ? null : {
-                           measure: null === Qe || null === Qe.after ? {
+                           }(Lr.title, rr.percents) : null,
+                           kr = null !== (sr = null !== tr && void 0 !== tr ? tr : null === br || void 0 === br ? void 0 : br.minutes) && void 0 !== sr ? sr : "dropoff" === (null === (Kr = pr.problem) || void 0 === Kr ? void 0 : Kr.kind) ? pr.problem.minute : sL.n,
+                           Sr = rr.percents[kr],
+                           Rr = Vx(rr.days, pr.dailyPlays);
+                         return void 0 === Sr || kr < 1 || null === Rr ? null : {
+                           measure: null === br || null === br.after ? {
```

#### 1222. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14816)

```diff
-                             minutes: Fe
+                             minutes: kr
```

#### 1223. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14819-L14820` → after: `L14819-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14819-L14820) · [Before (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14819-L14820)

```diff
-                             minutes: Fe,
-                             after: Qe.after
+                             minutes: kr,
+                             after: br.after
```

#### 1224. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14822-L14824` → after: `L14822-L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14822-L14824) · [Before (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14822-L14824)

```diff
-                           now: Math.round(ge),
-                           helped: xS(ge, null !== (Ne = ee.typicalPercents[Fe]) && void 0 !== Ne ? Ne : null),
-                           wait: Ue
+                           now: Math.round(Sr),
+                           helped: Ax(Sr, null !== (Cr = rr.typicalPercents[kr]) && void 0 !== Cr ? Cr : null),
+                           wait: Rr
```

#### 1225. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14828-L14833` → after: `L14828-L14833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14828-L14833) · [Before (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14828-L14833)

```diff
-                         const ee = WS(Be.flowSteps, Pe, Be.problem);
-                         if (null === ee || ee.fromPlayers < vS) return null;
-                         const Me = function(ee, Me, Pe) {
-                             const Be = Math.max(Me.fromPlayers, ...ee.filter((ee => ee.group === Me.group)).map((ee => ee.fromPlayers)));
-                             return null === Pe || Pe <= 0 || Be <= Pe ? {
-                               players: Me.fromPlayers,
+                         const rr = Px(pr.flowSteps, tr, pr.problem);
+                         if (null === rr || rr.fromPlayers < cx) return null;
+                         const Lr = function(rr, Lr, tr) {
+                             const pr = Math.max(Lr.fromPlayers, ...rr.filter((rr => rr.group === Lr.group)).map((rr => rr.fromPlayers)));
+                             return null === tr || tr <= 0 || pr <= tr ? {
+                               players: Lr.fromPlayers,
```

#### 1226. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14836` → after: `L14836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14836) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14836)

```diff
-                               players: Me.fromPlayers * Pe / Be,
+                               players: Lr.fromPlayers * tr / pr,
```

#### 1227. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14839-L14841` → after: `L14839-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14839-L14841) · [Before (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14839-L14841)

```diff
-                           }(Be.flowSteps, ee, Be.weeklyPlayers),
-                           fe = Me.isScaled && Me.players < 100 ? Math.round(Me.players) : YS(Me.players),
-                           Ee = {
+                           }(pr.flowSteps, rr, pr.weeklyPlayers),
+                           sr = Lr.isScaled && Lr.players < 100 ? Math.round(Lr.players) : ox(Lr.players),
+                           Kr = {
```

#### 1228. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14843-L14844` → after: `L14843-L14844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14843-L14844) · [Before (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14843-L14844)

```diff
-                             days: JS,
-                             count: fe,
+                             days: Yx,
+                             count: sr,
```

#### 1229. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14850-L14852` → after: `L14850-L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14850-L14852) · [Before (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14850-L14852)

```diff
-                             from: ee.from,
-                             to: ee.to,
-                             isOrLater: ee.isOrLater
+                             from: rr.from,
+                             to: rr.to,
+                             isOrLater: rr.isOrLater
```

#### 1230. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14854-L14856` → after: `L14854-L14856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14854-L14856) · [Before (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14854-L14856)

```diff
-                           now: Math.round(ee.share),
-                           helped: xS(ee.share, Fr(Be.flowSteps, ee)),
-                           wait: Ee
+                           now: Math.round(rr.share),
+                           helped: Ax(rr.share, Cj(pr.flowSteps, rr)),
+                           wait: Kr
```

#### 1231. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14860-L14864)

```diff
-                         const ee = WS(Be.progressSteps, Pe, Be.problem);
-                         if (null === ee || ee.fromPlayers < vS) return null;
-                         const Me = xS(ee.share, Fr(Be.progressSteps, ee)),
-                           fe = null !== Be.weeklyPlayers ? 2 * Be.weeklyPlayers / JS : null === Be.dailyPlays ? 1 / 0 : 2 * Be.dailyPlays,
-                           Ee = YS(Math.max(bS, Math.min(.1 * ee.fromPlayers, fe)));
+                         const rr = Px(pr.progressSteps, tr, pr.problem);
+                         if (null === rr || rr.fromPlayers < cx) return null;
+                         const Lr = Ax(rr.share, Cj(pr.progressSteps, rr)),
+                           sr = null !== pr.weeklyPlayers ? 2 * pr.weeklyPlayers / Yx : null === pr.dailyPlays ? 1 / 0 : 2 * pr.dailyPlays,
+                           Kr = ox(Math.max(gx, Math.min(.1 * rr.fromPlayers, sr)));
```

#### 1232. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14868-L14871` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14868-L14871) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14868-L14871)

```diff
-                             from: ee.from,
-                             to: ee.to,
-                             fromPlayers: ee.fromPlayers,
-                             toPlayers: ee.toPlayers
+                             from: rr.from,
+                             to: rr.to,
+                             fromPlayers: rr.fromPlayers,
+                             toPlayers: rr.toPlayers
```

#### 1233. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14873-L14875` → after: `L14873-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14873-L14875) · [Before (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14873-L14875)

```diff
-                           selection: ee.selection,
-                           now: Math.round(ee.share),
-                           helped: Me,
+                           selection: rr.selection,
+                           now: Math.round(rr.share),
+                           helped: Lr,
```

#### 1234. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14878-L14882` → after: `L14878-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14878-L14882) · [Before (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14878-L14882)

```diff
-                             at: ee.from,
-                             players: ee.fromPlayers + Ee,
-                             more: Ee,
-                             helpedAt: ee.to,
-                             helpedPlayers: Qr(ee.toPlayers, Me, Ee)
+                             at: rr.from,
+                             players: rr.fromPlayers + Kr,
+                             more: Kr,
+                             helpedAt: rr.to,
+                             helpedPlayers: Kj(rr.toPlayers, Lr, Kr)
```

#### 1235. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14887-L14892` → after: `L14887-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14887-L14892) · [Before (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14887-L14892)

```diff
-                         var Qe;
-                         const ee = Be.playsPerDay,
-                           Me = er(Be.dailySeries.plays),
-                           Pe = Mr(Be.dailyPlays, Me);
-                         if (null === ee || null === Pe) return null;
-                         const fe = Math.max(HS(ee.now, ee.typical, 1), ee.now + (null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.averageMargin) && void 0 !== Qe ? Qe : 0));
+                         var br;
+                         const rr = pr.playsPerDay,
+                           Lr = zx(pr.dailySeries.plays),
+                           tr = Ux(pr.dailyPlays, Lr);
+                         if (null === rr || null === tr) return null;
+                         const sr = Math.max(dx(rr.now, rr.typical, 1), rr.now + (null !== (br = null === Lr || void 0 === Lr ? void 0 : Lr.averageMargin) && void 0 !== br ? br : 0));
```

#### 1236. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14897-L14900` → after: `L14897-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14897-L14900) · [Before (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14897-L14900)

```diff
-                           now: Math.round(ee.now),
-                           helped: fe < 1e3 ? Math.round(fe) : Number(fe.toPrecision(3)),
-                           wait: "days" === Pe.kind && null !== Pe.swing ? {
-                             ...Pe,
+                           now: Math.round(rr.now),
+                           helped: sr < 1e3 ? Math.round(sr) : Number(sr.toPrecision(3)),
+                           wait: "days" === tr.kind && null !== tr.swing ? {
+                             ...tr,
```

#### 1237. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14902-L14903` → after: `L14902-L14903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14902-L14903) · [Before (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14902-L14903)

```diff
-                               low: TS(Pe.swing.low),
-                               high: TS(Pe.swing.high)
+                               low: Ox(tr.swing.low),
+                               high: Ox(tr.swing.high)
```

#### 1238. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14905)

```diff
-                           } : Pe
+                           } : tr
```

#### 1239. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14909-L14914` → after: `L14909-L14914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14909-L14914) · [Before (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14909-L14914)

```diff
-                         var Fe;
-                         const ee = Be.averageSessionMinutes,
-                           Me = er(Be.dailySeries.sessionMinutes),
-                           Pe = Mr(Be.dailyPlays, Me);
-                         if (null === ee || null === Pe) return null;
-                         const fe = ee => Math.round(10 * ee) / 10;
+                         var kr;
+                         const rr = pr.averageSessionMinutes,
+                           Lr = zx(pr.dailySeries.sessionMinutes),
+                           tr = Ux(pr.dailyPlays, Lr);
+                         if (null === rr || null === tr) return null;
+                         const sr = rr => Math.round(10 * rr) / 10;
```

#### 1240. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14919-L14922` → after: `L14919-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14919-L14922) · [Before (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14919-L14922)

```diff
-                           now: fe(ee.now),
-                           helped: fe(Math.max(HS(ee.now, ee.typical, .1), ee.now + (null !== (Fe = null === Me || void 0 === Me ? void 0 : Me.averageMargin) && void 0 !== Fe ? Fe : 0))),
-                           wait: "days" === Pe.kind && null !== Pe.swing ? {
-                             ...Pe,
+                           now: sr(rr.now),
+                           helped: sr(Math.max(dx(rr.now, rr.typical, .1), rr.now + (null !== (kr = null === Lr || void 0 === Lr ? void 0 : Lr.averageMargin) && void 0 !== kr ? kr : 0))),
+                           wait: "days" === tr.kind && null !== tr.swing ? {
+                             ...tr,
```

#### 1241. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14924-L14925` → after: `L14924-L14925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14924-L14925) · [Before (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14924-L14925)

```diff
-                               low: fe(Pe.swing.low),
-                               high: fe(Pe.swing.high)
+                               low: sr(tr.swing.low),
+                               high: sr(tr.swing.high)
```

#### 1242. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14927` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14927) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14927)

```diff
-                           } : Pe
+                           } : tr
```

#### 1243. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14931-L14934` → after: `L14931-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14931-L14934) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14931-L14934)

```diff
-                         const ee = Be.sessionsPerPlayer,
-                           Me = null === ee ? null : tS(ee.days, Be.dailyPlays);
-                         if (null === ee || null === Me) return null;
-                         const Pe = ee => Math.round(100 * ee) / 100;
+                         const rr = pr.sessionsPerPlayer,
+                           Lr = null === rr ? null : Vx(rr.days, pr.dailyPlays);
+                         if (null === rr || null === Lr) return null;
+                         const tr = rr => Math.round(100 * rr) / 100;
```

#### 1244. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14938` → after: `L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14938) · [Before (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14938)

```diff
-                             days: ee.days
+                             days: rr.days
```

#### 1245. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14940-L14942` → after: `L14940-L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14940-L14942) · [Before (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14940-L14942)

```diff
-                           now: Pe(ee.now),
-                           helped: Pe(ee.now + Math.max(.05, null === ee.typical ? 0 : (ee.typical - ee.now) * AS)),
-                           wait: Me
+                           now: tr(rr.now),
+                           helped: tr(rr.now + Math.max(.05, null === rr.typical ? 0 : (rr.typical - rr.now) * fx)),
+                           wait: Lr
```

#### 1246. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14948-L14952` → after: `L14948-L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14948-L14952) · [Before (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14948-L14952)

```diff
-                   }(Qe, ee, [null !== (fe = ee.title) && void 0 !== fe ? fe : "", ...LS(ee), null !== (Ee = ee.target) && void 0 !== Ee ? Ee : ""].join("\n"), Me);
-                   if (null === Fe) return null;
-                   const ge = Er(ee, Pe, Qe, Fe.now);
-                   let Ue = null === ge ? Fe.helped : Math.min(Fe.helped, ge);
-                   if (null !== ge && ge - Ue < (Ue - Fe.now) / 2 && (Ue = ge), Ue <= Fe.now) return null;
+                   }(br, rr, [null !== (sr = rr.title) && void 0 !== sr ? sr : "", ...Jx(rr), null !== (Kr = rr.target) && void 0 !== Kr ? Kr : ""].join("\n"), Lr);
+                   if (null === kr) return null;
+                   const Sr = pj(rr, tr, br, kr.now);
+                   let Rr = null === Sr ? kr.helped : Math.min(kr.helped, Sr);
+                   if (null !== Sr && Sr - Rr < (Rr - kr.now) / 2 && (Rr = Sr), Rr <= kr.now) return null;
```

#### 1247. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14954-L14958` → after: `L14954-L14958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14954-L14958) · [Before (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14954-L14958)

```diff
-                     measure: Ke
-                   } = Fe, ke = "players" === Fe.wait.kind && "progressStep" === Ke.kind ? {
-                     ...Fe.wait,
-                     helpedPlayers: Qr(Ke.toPlayers, Ue, Fe.wait.more)
-                   } : Fe.wait;
+                     measure: Nr
+                   } = kr, yr = "players" === kr.wait.kind && "progressStep" === Nr.kind ? {
+                     ...kr.wait,
+                     helpedPlayers: Kj(Nr.toPlayers, Rr, kr.wait.more)
+                   } : kr.wait;
```

#### 1248. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14960-L14966` → after: `L14960-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14960-L14966) · [Before (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14960-L14966)

```diff
-                     statKey: Qe,
-                     ...Fe,
-                     selection: null !== (Ne = Fe.selection) && void 0 !== Ne ? Ne : null,
-                     helped: Ue,
-                     goal: ge,
-                     wait: ke,
-                     undo: Pr(ee.code, Be)
+                     statKey: br,
+                     ...kr,
+                     selection: null !== (Cr = kr.selection) && void 0 !== Cr ? Cr : null,
+                     helped: Rr,
+                     goal: Sr,
+                     wait: yr,
+                     undo: rj(rr.code, pr)
```

#### 1249. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14970-L14971` → after: `L14970-L14971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14970-L14971) · [Before (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14970-L14971)

```diff
-                 function Qr(ee, Me, Pe) {
-                   return Math.round(ee + Me / 100 * Pe)
+                 function Kj(rr, Lr, tr) {
+                   return Math.round(rr + Lr / 100 * tr)
```

#### 1250. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14974-L14980` → after: `L14974-L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14974-L14980) · [Before (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14974-L14980)

```diff
-                 function Fr(ee, Me) {
-                   return function(ee) {
-                     if (0 === ee.length) return null;
-                     const Me = [...ee].sort(((ee, Me) => ee - Me)),
-                       Pe = Math.floor(Me.length / 2);
-                     return Me.length % 2 === 1 ? Me[Pe] : (Me[Pe - 1] + Me[Pe]) / 2
-                   }(ee.filter((ee => ee !== Me && ee.group === Me.group && !ee.isBranch && ee.fromPlayers >= vS)).map((ee => ee.share)))
+                 function Cj(rr, Lr) {
+                   return function(rr) {
+                     if (0 === rr.length) return null;
+                     const Lr = [...rr].sort(((rr, Lr) => rr - Lr)),
+                       tr = Math.floor(Lr.length / 2);
+                     return Lr.length % 2 === 1 ? Lr[tr] : (Lr[tr - 1] + Lr[tr]) / 2
+                   }(rr.filter((rr => rr !== Lr && rr.group === Lr.group && !rr.isBranch && rr.fromPlayers >= cx)).map((rr => rr.share)))
```

#### 1251. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14983-L14984` → after: `L14983-L14984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14983-L14984) · [Before (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14983-L14984)

```diff
-                 function gr(ee) {
-                   return ee.toLocaleString("en-US", {
+                 function bj(rr) {
+                   return rr.toLocaleString("en-US", {
```

#### 1252. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14989-L14990` → after: `L14989-L14990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14989-L14990) · [Before (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14989-L14990)

```diff
-                 function Ur(ee, Me) {
-                   return 1 === ee ? Me("last 1 minute or more") : `${Me("last")} ${ee} ${Me("minutes or more")}`
+                 function kj(rr, Lr) {
+                   return 1 === rr ? Lr("last 1 minute or more") : `${Lr("last")} ${rr} ${Lr("minutes or more")}`
```

#### 1253. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14993` → after: `L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14993) · [Before (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14993)

```diff
-                 function Kr(ee) {
+                 function Sj(rr) {
```

#### 1254. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L14995-L14996` → after: `L14995-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR14995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L14995-L14996) · [Before (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L14995-L14996)

```diff
-                     stat: ee.statKey,
-                     selection: ee.selection
+                     stat: rr.statKey,
+                     selection: rr.selection
```

#### 1255. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15000` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15000) · [Before (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15000)

```diff
-                 function kr(ee, Me) {
+                 function Rj(rr, Lr) {
```

#### 1256. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15002-L15007` → after: `L15002-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15002-L15007) · [Before (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15002-L15007)

```diff
-                     measure: Pe,
-                     now: Be,
-                     wait: fe
-                   } = ee, Ee = "players" === fe.kind || 7 === fe.days ? Me("in a week") : `${Me("in")} ${fe.days} ${Me("days")}`;
-                   let Ne;
-                   switch (Pe.kind) {
+                     measure: tr,
+                     now: pr,
+                     wait: sr
+                   } = rr, Kr = "players" === sr.kind || 7 === sr.days ? Lr("in a week") : `${Lr("in")} ${sr.days} ${Lr("days")}`;
+                   let Cr;
+                   switch (tr.kind) {
```

#### 1257. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15009)

```diff
-                       Ne = [`${Me("if more than")} ${Be} ${Me("in 100")} ${Me("sessions")} ${Ur(Pe.minutes,Me)}`];
+                       Cr = [`${Lr("if more than")} ${pr} ${Lr("in 100")} ${Lr("sessions")} ${kj(tr.minutes,Lr)}`];
```

#### 1258. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15012-L15016` → after: `L15012-L15016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15012-L15016) · [Before (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15012-L15016)

```diff
-                       Ne = [`${Me("if more players at")} `, {
-                         code: Pe.from
-                       }, ` ${Me("reach")} `, {
-                         code: Pe.to
-                       }, Pe.isOrLater ? ` ${Me("or a later one")}` : "", ` ${Me("than now")} (${Be} ${Me("in 100")})`];
+                       Cr = [`${Lr("if more players at")} `, {
+                         code: tr.from
+                       }, ` ${Lr("reach")} `, {
+                         code: tr.to
+                       }, tr.isOrLater ? ` ${Lr("or a later one")}` : "", ` ${Lr("than now")} (${pr} ${Lr("in 100")})`];
```

#### 1259. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15019` → after: `L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15019) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15019)

```diff
-                       Ne = [`${Me("if more players at")} ${Pe.from} ${Me("reach")} ${Pe.to} ${Me("than now")} (${Be} ${Me("in 100")})`];
+                       Cr = [`${Lr("if more players at")} ${tr.from} ${Lr("reach")} ${tr.to} ${Lr("than now")} (${pr} ${Lr("in 100")})`];
```

#### 1260. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15022` → after: `L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15022) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15022)

```diff
-                       Ne = [Me("if most days have more plays than now")];
+                       Cr = [Lr("if most days have more plays than now")];
```

#### 1261. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15025` → after: `L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15025) · [Before (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15025)

```diff
-                       Ne = [`${Me("if sessions last longer than now")} (${gr(Be)} ${Me("minutes")})`];
+                       Cr = [`${Lr("if sessions last longer than now")} (${bj(pr)} ${Lr("minutes")})`];
```

#### 1262. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15028) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15028)

```diff
-                       Ne = [Me("if players come back more often than now")]
+                       Cr = [Lr("if players come back more often than now")]
```

#### 1263. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15030` → after: `L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15030) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15030)

```diff
-                   return [`${Me("Check")} `, Kr(ee), ` ${Ee}: `, ...Ne, `, ${Me("it helped")}.`]
+                   return [`${Lr("Check")} `, Sj(rr), ` ${Kr}: `, ...Cr, `, ${Lr("it helped")}.`]
```

#### 1264. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15032` → after: `L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15032) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15032)

```diff
-                 const ir = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, dr = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, mr = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
+                 const Nj = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, yj = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, qj = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
```

#### 1265. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15034-L15035` → after: `L15034-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15034-L15035) · [Before (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15034-L15035)

```diff
-                 function Or(ee) {
-                   return ir.test(ee) || dr.test(ee) && !mr.test(ee)
+                 function Bj(rr) {
+                   return Nj.test(rr) || yj.test(rr) && !qj.test(rr)
```

#### 1266. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15038-L15049` → after: `L15038-L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15038-L15049) · [Before (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15038-L15049)

```diff
-                 function Rr(ee) {
-                   let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-                   const Pe = ee.steps.filter((ee => Or(ee.text))),
-                     Be = new Set(Me ? Pe.slice(1) : Pe);
-                   if (0 === Be.size) return ee;
-                   const fe = ee => !Be.has(ee),
-                     Ee = ee.blocks.flatMap((ee => {
-                       if ("list" !== ee.kind) return [ee];
-                       const Me = ee.items.filter(fe);
-                       return 0 === Me.length ? [] : [{
-                         ...ee,
-                         items: Me
+                 function aj(rr) {
+                   let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+                   const tr = rr.steps.filter((rr => Bj(rr.text))),
+                     pr = new Set(Lr ? tr.slice(1) : tr);
+                   if (0 === pr.size) return rr;
+                   const sr = rr => !pr.has(rr),
+                     Kr = rr.blocks.flatMap((rr => {
+                       if ("list" !== rr.kind) return [rr];
+                       const Lr = rr.items.filter(sr);
+                       return 0 === Lr.length ? [] : [{
+                         ...rr,
+                         items: Lr
```

#### 1267. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15053-L15055` → after: `L15053-L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15053-L15055) · [Before (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15053-L15055)

```diff
-                     ...ee,
-                     blocks: Ee,
-                     steps: ee.steps.filter(fe)
+                     ...rr,
+                     blocks: Kr,
+                     steps: rr.steps.filter(sr)
```

#### 1268. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15058` → after: `L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15058) · [Before (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15058)

```diff
-                 const ur = oK, Zr = 10, Sr = 3, rr = 8, Ir = /tutorial|onboarding/i, Dr = /event|flow|heatmap|order players/i, br = .15, vr = .1, nr = 3, Ar = .25, ar = .1, or = 2, wr = 3, Jr = .7, Xr = 5;
+                 const ej = nN, Zj = 10, vj = 3, wj = 8, xj = /tutorial|onboarding/i, jj = /event|flow|heatmap|order players/i, gj = .15, cj = .1, lj = 3, fj = .25, uj = .1, Hj = 2, Ej = 3, Yj = .7, Fj = 5;
```

#### 1269. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15060-L15061` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15060-L15061) · [Before (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15060-L15061)

```diff
-                 function lr(ee, Me) {
-                   return "" === Me ? ee : /^-?\d+$/.test(Me) ? `${ee} ${Me}` : /\d/.test(Me) ? Me : `${ee}: ${Me}`
+                 function ij(rr, Lr) {
+                   return "" === Lr ? rr : /^-?\d+$/.test(Lr) ? `${rr} ${Lr}` : /\d/.test(Lr) ? Lr : `${rr}: ${Lr}`
```

#### 1270. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15064-L15067` → after: `L15064-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15064-L15067) · [Before (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15064-L15067)

```diff
-                 function Gr(ee) {
-                   const Me = sU(ee),
-                     Pe = Me.lastIndexOf(": ");
-                   return -1 === Pe ? Me : lr(Me.slice(0, Pe), Me.slice(Pe + 2))
+                 function nj(rr) {
+                   const Lr = rN(rr),
+                     tr = Lr.lastIndexOf(": ");
+                   return -1 === tr ? Lr : ij(Lr.slice(0, tr), Lr.slice(tr + 2))
```

#### 1271. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15070-L15079` → after: `L15070-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15070-L15079) · [Before (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15070-L15079)

```diff
-                 function Vr(ee, Me, Pe) {
-                   var Be, fe;
-                   const Ee = im(Me.flow, Me.progressions, null, null, Pe),
-                     Ne = null !== (Be = null === (fe = ee.stats) || void 0 === fe ? void 0 : fe.rankingWindow.uniquePlayers) && void 0 !== Be ? Be : 0;
-                   if ("flowStep" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind)) {
-                     const ee = Me.flow,
-                       Pe = Math.max(0, ...ee.steps.map((ee => ee.fromPlayers))),
-                       Be = ee.steps.filter((ee => {
-                         var Me, Be;
-                         return ee.isChain && ee.fromPlayers >= (null !== (Me = null === (Be = ee.start) || void 0 === Be ? void 0 : Be.players) && void 0 !== Me ? Me : Pe) * vr
+                 function Dj(rr, Lr, tr) {
+                   var pr, sr;
+                   const Kr = Na(Lr.flow, Lr.progressions, null, null, tr),
+                     Cr = null !== (pr = null === (sr = rr.stats) || void 0 === sr ? void 0 : sr.rankingWindow.uniquePlayers) && void 0 !== pr ? pr : 0;
+                   if ("flowStep" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind)) {
+                     const rr = Lr.flow,
+                       tr = Math.max(0, ...rr.steps.map((rr => rr.fromPlayers))),
+                       pr = rr.steps.filter((rr => {
+                         var Lr, pr;
+                         return rr.isChain && rr.fromPlayers >= (null !== (Lr = null === (pr = rr.start) || void 0 === pr ? void 0 : pr.players) && void 0 !== Lr ? Lr : tr) * cj
```

#### 1272. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15081` → after: `L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15081) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15081)

```diff
-                       fe = (ee, Me) => {
+                       sr = (rr, Lr) => {
```

#### 1273. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15083-L15087` → after: `L15083-L15087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15083-L15087) · [Before (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15083-L15087)

```diff
-                           from: Gr(ee.from),
-                           to: Gr(ee.to),
-                           isOrLater: ee.isOrLater,
-                           fromPlayers: ee.fromPlayers,
-                           lost: ee.lost,
+                           from: nj(rr.from),
+                           to: nj(rr.to),
+                           isOrLater: rr.isOrLater,
+                           fromPlayers: rr.fromPlayers,
+                           lost: rr.lost,
```

#### 1274. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15091-L15093` → after: `L15091-L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15091-L15093) · [Before (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15091-L15093)

```diff
-                           share: ee.share,
-                           players: (Pe = ee.fromPlayers, Ne > 0 ? Math.min(Pe, Ne) : Pe),
-                           later: Me
+                           share: rr.share,
+                           players: (tr = rr.fromPlayers, Cr > 0 ? Math.min(tr, Cr) : tr),
+                           later: Lr
```

#### 1275. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15095` → after: `L15095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15095) · [Before (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15095)

```diff
-                         var Pe
+                         var tr
```

#### 1276. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15097-L15104` → after: `L15097-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15097-L15104) · [Before (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15097-L15104)

```diff
-                       Qe = [Ee.step, Ee.mostLost, ee.lowestShare].filter((ee => null !== ee && Be.includes(ee)));
-                     return [...new Set(Qe)].map((Me => {
-                       const Pe = function(ee, Me) {
-                           const Pe = new Set([Me]),
-                             Be = [Me];
-                           for (; Be.length > 0;) {
-                             const Me = Be.shift();
-                             for (const fe of ee) fe.from !== Me || Pe.has(fe.to) || (Pe.add(fe.to), Be.push(fe.to))
+                       br = [Kr.step, Kr.mostLost, rr.lowestShare].filter((rr => null !== rr && pr.includes(rr)));
+                     return [...new Set(br)].map((Lr => {
+                       const tr = function(rr, Lr) {
+                           const tr = new Set([Lr]),
+                             pr = [Lr];
+                           for (; pr.length > 0;) {
+                             const Lr = pr.shift();
+                             for (const sr of rr) sr.from !== Lr || tr.has(sr.to) || (tr.add(sr.to), pr.push(sr.to))
```

#### 1277. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15106-L15109` → after: `L15106-L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15106-L15109) · [Before (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15106-L15109)

```diff
-                           return Pe
-                         }(ee.steps, Me.to),
-                         Ee = Be.filter((ee => ee !== Me && Pe.has(ee.from)));
-                       return fe(Me, Ee.map((ee => fe(ee, []))))
+                           return tr
+                         }(rr.steps, Lr.to),
+                         Kr = pr.filter((rr => rr !== Lr && tr.has(rr.from)));
+                       return sr(Lr, Kr.map((rr => sr(rr, []))))
```

#### 1278. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15112)

```diff
-                   if ("progressStep" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind)) {
+                   if ("progressStep" === (null === Kr || void 0 === Kr ? void 0 : Kr.kind)) {
```

#### 1279. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15114-L15120` → after: `L15114-L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15114-L15120) · [Before (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15114-L15120)

```diff
-                       progression: ee
-                     } = Ee, Me = ee.values[0].players, Pe = ee.steps.filter((ee => ee.from.players >= Me * vr)), Be = (Pe, Be) => ({
-                       from: lr(ee.eventType, Pe.from.value),
-                       to: lr(ee.eventType, Pe.to.value),
-                       isOrLater: Pe.reached > Pe.to.players,
-                       fromPlayers: Pe.from.players,
-                       lost: Pe.lost,
+                       progression: rr
+                     } = Kr, Lr = rr.values[0].players, tr = rr.steps.filter((rr => rr.from.players >= Lr * cj)), pr = (tr, pr) => ({
+                       from: ij(rr.eventType, tr.from.value),
+                       to: ij(rr.eventType, tr.to.value),
+                       isOrLater: tr.reached > tr.to.players,
+                       fromPlayers: tr.from.players,
+                       lost: tr.lost,
```

#### 1280. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15124-L15125` → after: `L15124-L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15124-L15125) · [Before (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15124-L15125)

```diff
-                         gameCategory: ee.gameCategory,
-                         eventType: ee.eventType,
+                         gameCategory: rr.gameCategory,
+                         eventType: rr.eventType,
```

#### 1281. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15128-L15132` → after: `L15128-L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15128-L15132) · [Before (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15128-L15132)

```diff
-                       share: Pe.share,
-                       players: Pe.from.players * Math.min(1, Me > 0 && Ne > 0 ? Ne / Me : 1),
-                       later: Be
-                     }), fe = [Ee.step, Ee.mostLost, ee.lowestShare].filter((ee => null !== ee && Pe.includes(ee)));
-                     return [...new Set(fe)].map((ee => Be(ee, Pe.slice(Pe.indexOf(ee) + 1).map((ee => Be(ee, []))))))
+                       share: tr.share,
+                       players: tr.from.players * Math.min(1, Lr > 0 && Cr > 0 ? Cr / Lr : 1),
+                       later: pr
+                     }), sr = [Kr.step, Kr.mostLost, rr.lowestShare].filter((rr => null !== rr && tr.includes(rr)));
+                     return [...new Set(sr)].map((rr => pr(rr, tr.slice(tr.indexOf(rr) + 1).map((rr => pr(rr, []))))))
```

#### 1282. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15137-L15154` → after: `L15137-L15154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15137-L15154) · [Before (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15137-L15154)

```diff
-                 function yr(ee, Me) {
-                   const Pe = sU(ee);
-                   return Pe.startsWith(`${Me}: `) ? Pe.slice(Me.length + 2) : null
-                 }
- 
-                 function Lr(ee, Me) {
-                   var Pe, Be;
-                   const fe = function(ee) {
-                     var Me, Pe, Be, fe;
-                     const Ee = null !== (Me = null === (Pe = ee.playerTotals) || void 0 === Pe ? void 0 : Pe.playerTotals) && void 0 !== Me ? Me : {},
-                       Ne = null !== (Be = null === (fe = ee.flow) || void 0 === fe ? void 0 : fe.edges) && void 0 !== Be ? Be : [];
-                     let Qe = null;
-                     return tU(Ee, ((Me, Pe, Be) => {
-                       var fe;
-                       const Ee = null === (fe = ee.worldCode) || void 0 === fe ? void 0 : fe.events.find((ee => ee.isLiteralType && ee.eventType === Pe));
-                       if (!Ir.test(Pe) || void 0 === Ee || null !== Ee.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function Tj(rr, Lr) {
+                   const tr = rN(rr);
+                   return tr.startsWith(`${Lr}: `) ? tr.slice(Lr.length + 2) : null
+                 }
+ 
+                 function Jj(rr, Lr) {
+                   var tr, pr;
+                   const sr = function(rr) {
+                     var Lr, tr, pr, sr;
+                     const Kr = null !== (Lr = null === (tr = rr.playerTotals) || void 0 === tr ? void 0 : tr.playerTotals) && void 0 !== Lr ? Lr : {},
+                       Cr = null !== (pr = null === (sr = rr.flow) || void 0 === sr ? void 0 : sr.edges) && void 0 !== pr ? pr : [];
+                     let br = null;
+                     return tN(Kr, ((Lr, tr, pr) => {
+                       var sr;
+                       const Kr = null === (sr = rr.worldCode) || void 0 === sr ? void 0 : sr.events.find((rr => rr.isLiteralType && rr.eventType === tr));
+                       if (!xj.test(tr) || void 0 === Kr || null !== Kr.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1283. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15156-L15157` → after: `L15156-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15156-L15157) · [Before (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15156-L15157)

```diff
-                             value: Me,
-                             players: Pe
+                             value: Lr,
+                             players: tr
```

#### 1284. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15159-L15160` → after: `L15159-L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15159-L15160) · [Before (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15159-L15160)

```diff
-                         })).sort(((ee, Me) => Me.players - ee.players)),
-                         ge = new Map(Fe.map(((ee, Me) => {
+                         })).sort(((rr, Lr) => Lr.players - rr.players)),
+                         Sr = new Map(kr.map(((rr, Lr) => {
```

#### 1285. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15162-L15164` → after: `L15162-L15164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15162-L15164) · [Before (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15162-L15164)

```diff
-                             value: Pe
-                           } = ee;
-                           return [Pe, Me]
+                             value: tr
+                           } = rr;
+                           return [tr, Lr]
```

#### 1286. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15166)

```diff
-                         Ue = Fe.every((ee => {
+                         Rr = kr.every((rr => {
```

#### 1287. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15168-L15170` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15168-L15170) · [Before (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15168-L15170)

```diff
-                             value: Me
-                           } = ee;
-                           return Ee.values.includes(Me)
+                             value: Lr
+                           } = rr;
+                           return Kr.values.includes(Lr)
```

#### 1288. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15172` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15172) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15172)

```diff
-                         Ke = Fe.slice(1).every(((ee, Me) => {
+                         Nr = kr.slice(1).every(((rr, Lr) => {
```

#### 1289. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15174-L15176` → after: `L15174-L15176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15174-L15176) · [Before (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15174-L15176)

```diff
-                             players: Pe
-                           } = ee;
-                           return Pe < Fe[Me].players
+                             players: tr
+                           } = rr;
+                           return tr < kr[Lr].players
```

#### 1290. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15178-L15182` → after: `L15178-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15178-L15182) · [Before (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15178-L15182)

```diff
-                         ke = Ne.some((ee => {
-                           var Me, Be;
-                           const fe = ge.get(null !== (Me = yr(ee.from, Pe)) && void 0 !== Me ? Me : ""),
-                             Ee = ge.get(null !== (Be = yr(ee.to, Pe)) && void 0 !== Be ? Be : "");
-                           return void 0 !== fe && void 0 !== Ee && fe > Ee
+                         yr = Cr.some((rr => {
+                           var Lr, pr;
+                           const sr = Sr.get(null !== (Lr = Tj(rr.from, tr)) && void 0 !== Lr ? Lr : ""),
+                             Kr = Sr.get(null !== (pr = Tj(rr.to, tr)) && void 0 !== pr ? pr : "");
+                           return void 0 !== sr && void 0 !== Kr && sr > Kr
```

#### 1291. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15184-L15188` → after: `L15184-L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15184-L15188) · [Before (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15184-L15188)

```diff
-                         ie = null === Qe || Fe[0].players > Qe.values[0].players;
-                       Fe.length >= Sr && Ue && Ke && !ke && ie && (Qe = {
-                         gameCategory: Me,
-                         eventType: Pe,
-                         values: Fe
+                         qr = null === br || kr[0].players > br.values[0].players;
+                       kr.length >= vj && Rr && Nr && !yr && qr && (br = {
+                         gameCategory: Lr,
+                         eventType: tr,
+                         values: kr
```

#### 1292. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15190-L15193` → after: `L15190-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15190-L15193) · [Before (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15190-L15193)

```diff
-                     })), Qe
-                   }(ee);
-                   if (null === fe) return [];
-                   const Ee = null !== (Pe = null === (Be = ee.stats) || void 0 === Be ? void 0 : Be.rankingWindow.uniquePlayers) && void 0 !== Pe ? Pe : 0,
+                     })), br
+                   }(rr);
+                   if (null === sr) return [];
+                   const Kr = null !== (tr = null === (pr = rr.stats) || void 0 === pr ? void 0 : pr.rankingWindow.uniquePlayers) && void 0 !== tr ? tr : 0,
```

#### 1293. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15195-L15201` → after: `L15195-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15195-L15201) · [Before (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15195-L15201)

```diff
-                       values: Ne,
-                       eventType: Qe
-                     } = fe,
-                     Fe = Ne[0].players,
-                     ge = {
-                       gameCategory: fe.gameCategory,
-                       eventType: Qe,
+                       values: Cr,
+                       eventType: br
+                     } = sr,
+                     kr = Cr[0].players,
+                     Sr = {
+                       gameCategory: sr.gameCategory,
+                       eventType: br,
```

#### 1294. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15204-L15209` → after: `L15204-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15204-L15209) · [Before (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15204-L15209)

```diff
-                     Ue = Ne.slice(1).flatMap(((ee, Pe) => {
-                       const Be = Ne[Pe];
-                       return Be.players >= Me && Be.players >= Fe * vr ? [{
-                         from: Be,
-                         to: ee,
-                         lost: Be.players - ee.players
+                     Rr = Cr.slice(1).flatMap(((rr, tr) => {
+                       const pr = Cr[tr];
+                       return pr.players >= Lr && pr.players >= kr * cj ? [{
+                         from: pr,
+                         to: rr,
+                         lost: pr.players - rr.players
```

#### 1295. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15212-L15214` → after: `L15212-L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15212-L15214) · [Before (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15212-L15214)

```diff
-                     Ke = (ee, Me) => ({
-                       from: ee.from.value,
-                       to: ee.to.value,
+                     Nr = (rr, Lr) => ({
+                       from: rr.from.value,
+                       to: rr.to.value,
```

#### 1296. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15216-L15217` → after: `L15216-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15216-L15217) · [Before (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15216-L15217)

```diff
-                       fromPlayers: ee.from.players,
-                       lost: ee.lost,
+                       fromPlayers: rr.from.players,
+                       lost: rr.lost,
```

#### 1297. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15220-L15224` → after: `L15220-L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15220-L15224) · [Before (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15220-L15224)

```diff
-                       selection: ge,
-                       group: Qe,
-                       share: ee.to.players / ee.from.players,
-                       players: ee.from.players * Math.min(1, Fe > 0 && Ee > 0 ? Ee / Fe : 1),
-                       later: Me
+                       selection: Sr,
+                       group: br,
+                       share: rr.to.players / rr.from.players,
+                       players: rr.from.players * Math.min(1, kr > 0 && Kr > 0 ? Kr / kr : 1),
+                       later: Lr
```

#### 1298. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15226-L15231` → after: `L15226-L15231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15226-L15231) · [Before (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15226-L15231)

```diff
-                     ke = [...Ue].sort(((ee, Me) => Me.lost - ee.lost))[0],
-                     ie = [...Ue].sort(((ee, Me) => ee.to.players / ee.from.players - Me.to.players / Me.from.players))[0];
-                   return [...new Set([ke, ie])].flatMap((ee => {
-                     if (void 0 === ee) return [];
-                     const Me = Ue.slice(Ue.indexOf(ee) + 1).map((ee => Ke(ee, [])));
-                     return [Ke(ee, Me)]
+                     yr = [...Rr].sort(((rr, Lr) => Lr.lost - rr.lost))[0],
+                     qr = [...Rr].sort(((rr, Lr) => rr.to.players / rr.from.players - Lr.to.players / Lr.from.players))[0];
+                   return [...new Set([yr, qr])].flatMap((rr => {
+                     if (void 0 === rr) return [];
+                     const Lr = Rr.slice(Rr.indexOf(rr) + 1).map((rr => Nr(rr, [])));
+                     return [Nr(rr, Lr)]
```

#### 1299. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15235` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15235) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15235)

```diff
-                 function Cr(ee, Me) {
+                 function Wj(rr, Lr) {
```

#### 1300. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15237-L15243` → after: `L15237-L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15237-L15243) · [Before (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15237-L15243)

```diff
-                     share: Pe,
-                     players: Be,
-                     later: fe,
-                     ...Ee
-                   } = ee, Ne = 1 - Pe - br;
-                   return Ne > 0 && Be >= Me && Ee.fromPlayers >= Me ? {
-                     ...Ee,
+                     share: tr,
+                     players: pr,
+                     later: sr,
+                     ...Kr
+                   } = rr, Cr = 1 - tr - gj;
+                   return Cr > 0 && pr >= Lr && Kr.fromPlayers >= Lr ? {
+                     ...Kr,
```

#### 1301. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15245` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15245) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15245)

```diff
-                     score: Ne * Be
+                     score: Cr * pr
```

#### 1302. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15249-L15254` → after: `L15249-L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15249-L15254) · [Before (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15249-L15254)

```diff
-                 function Wr(ee, Me, Pe, Be, fe, Ee) {
-                   if (Pe.length < Sr || Pe[0].players < Be) return null;
-                   const Ne = Pe.slice(1).flatMap(((ee, Me) => {
-                     const Ee = Pe[Me],
-                       Ne = fe > 0 ? Math.min(Ee.players, fe) : Ee.players;
-                     return Ee.players >= Be ? [(1 - Math.min(1, ee.players / Ee.players) - br) * Ne] : []
+                 function Pj(rr, Lr, tr, pr, sr, Kr) {
+                   if (tr.length < vj || tr[0].players < pr) return null;
+                   const Cr = tr.slice(1).flatMap(((rr, Lr) => {
+                     const Kr = tr[Lr],
+                       Cr = sr > 0 ? Math.min(Kr.players, sr) : Kr.players;
+                     return Kr.players >= pr ? [(1 - Math.min(1, rr.players / Kr.players) - gj) * Cr] : []
```

#### 1303. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15258-L15275` → after: `L15258-L15275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15258-L15275) · [Before (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15258-L15275)

```diff
-                     eventType: ee,
-                     order: Me,
-                     values: Pe.slice(0, rr),
-                     hasMore: Pe.length > rr,
-                     selection: Ee,
-                     score: Math.max(0, ...Ne)
-                   }
-                 }
- 
-                 function Yr(ee, Me, Pe) {
-                   var Be, fe, Ee, Ne;
-                   const Qe = null !== (Be = null === (fe = ee.stats) || void 0 === fe ? void 0 : fe.rankingWindow.uniquePlayers) && void 0 !== Be ? Be : 0,
-                     Fe = null !== (Ee = null === (Ne = Me.dropoff) || void 0 === Ne ? void 0 : Ne.mostAboveMedian) && void 0 !== Ee ? Ee : null;
-                   if (null === Fe || Qe < Pe) return null;
-                   const ge = Mm(Fe);
-                   if (null === ge.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: rr,
+                     order: Lr,
+                     values: tr.slice(0, wj),
+                     hasMore: tr.length > wj,
+                     selection: Kr,
+                     score: Math.max(0, ...Cr)
+                   }
+                 }
+ 
+                 function oj(rr, Lr, tr) {
+                   var pr, sr, Kr, Cr;
+                   const br = null !== (pr = null === (sr = rr.stats) || void 0 === sr ? void 0 : sr.rankingWindow.uniquePlayers) && void 0 !== pr ? pr : 0,
+                     kr = null !== (Kr = null === (Cr = Lr.dropoff) || void 0 === Cr ? void 0 : Cr.mostAboveMedian) && void 0 !== Kr ? Kr : null;
+                   if (null === kr || br < tr) return null;
+                   const Sr = UB(kr);
+                   if (null === Sr.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1304. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15277-L15280` → after: `L15277-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15277-L15280) · [Before (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15277-L15280)

```diff
-                     minute: ge.minute,
-                     ended: ge.endedPercent,
-                     typicalEnded: ge.medianEndedPercent,
-                     score: Ue / 100 * Qe
+                     minute: Sr.minute,
+                     ended: Sr.endedPercent,
+                     typicalEnded: Sr.medianEndedPercent,
+                     score: Rr / 100 * br
```

#### 1305. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15284-L15285` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15284-L15285) · [Before (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15284-L15285)

```diff
-                 function Tr(ee, Me) {
-                   const Pe = 1 === ee.events.filter((ee => ee.eventType === Me.eventType)).length;
+                 function Oj(rr, Lr) {
+                   const tr = 1 === rr.events.filter((rr => rr.eventType === Lr.eventType)).length;
```

#### 1306. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15287-L15289` → after: `L15287-L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15287-L15289) · [Before (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15287-L15289)

```diff
-                     gameCategory: ee.gameCategoryId,
-                     eventType: Me.eventType,
-                     eventValue: Pe ? null : Me.eventValue
+                     gameCategory: rr.gameCategoryId,
+                     eventType: Lr.eventType,
+                     eventValue: tr ? null : Lr.eventValue
```

#### 1307. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15293-L15297` → after: `L15293-L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15293-L15297) · [Before (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15293-L15297)

```diff
-                 function xr(ee, Me) {
-                   var Pe, Be;
-                   const fe = null !== (Pe = null === (Be = ee.stats) || void 0 === Be ? void 0 : Be.rankingWindow.uniquePlayers) && void 0 !== Pe ? Pe : 0,
-                     Ee = [...ee.heatmaps].sort(((ee, Me) => Me.players.totalCount - ee.players.totalCount))[0];
-                   if (void 0 === Ee || fe < Me) return null;
+                 function Aj(rr, Lr) {
+                   var tr, pr;
+                   const sr = null !== (tr = null === (pr = rr.stats) || void 0 === pr ? void 0 : pr.rankingWindow.uniquePlayers) && void 0 !== tr ? tr : 0,
+                     Kr = [...rr.heatmaps].sort(((rr, Lr) => Lr.players.totalCount - rr.players.totalCount))[0];
+                   if (void 0 === Kr || sr < Lr) return null;
```

#### 1308. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15299-L15306` → after: `L15299-L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15299-L15306) · [Before (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15299-L15306)

```diff
-                     areas: Ne,
-                     total: Qe
-                   } = rO(Ee.players), Fe = Ne[0];
-                   if (void 0 === Fe || Qe <= 0 || Fe.count / Qe < Ar) return null;
-                   const ge = ee => ({
-                       x: ee.x,
-                       z: ee.z,
-                       y: ee.busiestY
+                     areas: Cr,
+                     total: br
+                   } = ve(Kr.players), kr = Cr[0];
+                   if (void 0 === kr || br <= 0 || kr.count / br < fj) return null;
+                   const Sr = rr => ({
+                       x: rr.x,
+                       z: rr.z,
+                       y: rr.busiestY
```

#### 1309. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15308` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15308) · [Before (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15308)

```diff
-                     Ue = Fe.count / Qe;
+                     Rr = kr.count / br;
```

#### 1310. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15311-L15316` → after: `L15311-L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15311-L15316) · [Before (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15311-L15316)

```diff
-                     category: Ee.gameCategoryId,
-                     square: ge(Fe),
-                     share: Ue,
-                     next: Ne.slice(1, 1 + or).filter((ee => ee.count / Qe >= ar)).map((ee => ({
-                       square: ge(ee),
-                       share: ee.count / Qe
+                     category: Kr.gameCategoryId,
+                     square: Sr(kr),
+                     share: Rr,
+                     next: Cr.slice(1, 1 + Hj).filter((rr => rr.count / br >= uj)).map((rr => ({
+                       square: Sr(rr),
+                       share: rr.count / br
```

#### 1311. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15319)

```diff
-                       gameCategory: Ee.gameCategoryId,
+                       gameCategory: Kr.gameCategoryId,
```

#### 1312. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15323-L15338` → after: `L15323-L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15323-L15338) · [Before (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15323-L15338)

```diff
-                     score: (Ue - Ar) * fe
-                   }
-                 }
-                 const Hr = /^(?:checkpoint|wave|island|zone|level)s?$/, qr = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function zr(ee, Me) {
-                   var Pe, Be, fe, Ee;
-                   if (! function(ee) {
-                       var Me, Pe, Be, fe;
-                       const Ee = ee.worldCode;
-                       return [...(null !== (Me = null === Ee || void 0 === Ee ? void 0 : Ee.functions) && void 0 !== Me ? Me : []).map((ee => ee.name)), ...(null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.constants) && void 0 !== Pe ? Pe : []).map((ee => ee.name)), ...( … [truncated]
-                     }(ee)) return null;
-                   const Ne = ee.heatmaps.some((ee => ee.players.totalCount > 0 || ee.events.some((ee => ee.heatmap.totalCount > 0)))),
-                     Qe = ee.missing.some((ee => Dr.test(ee)));
-                   if ((null !== (Pe = null === (Be = ee.flow) || void 0 === Be ? void 0 : Be.edges.length) && void 0 !== Pe ? Pe : 0) > 0 || Me.progressions.length > 0 || Ne || Qe) return null;
-                   const Fe = Object.values(null !== (fe = null === (Ee = ee.playerTotals) || void 0 === Ee ? void 0 : Ee.playerTotals) && void 0 !== fe ? fe : {}).flatMap((ee => Object.keys(ee)));
+                     score: (Rr - fj) * sr
+                   }
+                 }
+                 const dj = /^(?:checkpoint|wave|island|zone|level)s?$/, Ij = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function Xj(rr, Lr) {
+                   var tr, pr, sr, Kr;
+                   if (! function(rr) {
+                       var Lr, tr, pr, sr;
+                       const Kr = rr.worldCode;
+                       return [...(null !== (Lr = null === Kr || void 0 === Kr ? void 0 : Kr.functions) && void 0 !== Lr ? Lr : []).map((rr => rr.name)), ...(null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.constants) && void 0 !== tr ? tr : []).map((rr => rr.name)), ...( … [truncated]
+                     }(rr)) return null;
+                   const Cr = rr.heatmaps.some((rr => rr.players.totalCount > 0 || rr.events.some((rr => rr.heatmap.totalCount > 0)))),
+                     br = rr.missing.some((rr => jj.test(rr)));
+                   if ((null !== (tr = null === (pr = rr.flow) || void 0 === pr ? void 0 : pr.edges.length) && void 0 !== tr ? tr : 0) > 0 || Lr.progressions.length > 0 || Cr || br) return null;
+                   const kr = Object.values(null !== (sr = null === (Kr = rr.playerTotals) || void 0 === Kr ? void 0 : Kr.playerTotals) && void 0 !== sr ? sr : {}).flatMap((rr => Object.keys(rr)));
```

#### 1313. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15341` → after: `L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15341) · [Before (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15341)

```diff
-                     line: Gd(ee.worldCode, Fe),
+                     line: nB(rr.worldCode, kr),
```

#### 1314. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15346-L15359` → after: `L15346-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15346-L15359) · [Before (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15346-L15359)

```diff
-                 function pr(ee) {
-                   var Me, Pe, Be, fe;
-                   const Ee = UO(ee),
-                     Ne = null !== (Me = null === (Pe = ee.stats) || void 0 === Pe ? void 0 : Pe.rankingWindow.uniquePlayers) && void 0 !== Me ? Me : 0,
-                     Qe = Ne >= Zr && Ne < ur,
-                     Fe = Qe ? Zr : ur,
-                     ge = function(ee, Me) {
-                       return ee.flatMap((ee => {
-                         const Pe = Cr(ee, Me);
-                         if (null === Pe) return [];
-                         const Be = ee.later.map((ee => Cr(ee, Me))).filter((ee => null !== ee && ee.lost >= Pe.lost * Jr)).sort(((ee, Me) => Me.lost - ee.lost))[0];
-                         return [void 0 === Be ? Pe : {
-                           ...Pe,
-                           next: Be
+                 function Mj(rr) {
+                   var Lr, tr, pr, sr;
+                   const Kr = be(rr),
+                     Cr = null !== (Lr = null === (tr = rr.stats) || void 0 === tr ? void 0 : tr.rankingWindow.uniquePlayers) && void 0 !== Lr ? Lr : 0,
+                     br = Cr >= Zj && Cr < ej,
+                     kr = br ? Zj : ej,
+                     Sr = function(rr, Lr) {
+                       return rr.flatMap((rr => {
+                         const tr = Wj(rr, Lr);
+                         if (null === tr) return [];
+                         const pr = rr.later.map((rr => Wj(rr, Lr))).filter((rr => null !== rr && rr.lost >= tr.lost * Yj)).sort(((rr, Lr) => Lr.lost - rr.lost))[0];
+                         return [void 0 === pr ? tr : {
+                           ...tr,
+                           next: pr
```

#### 1315. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15361-L15366` → after: `L15361-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15361-L15366) · [Before (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15361-L15366)

```diff
-                       })).sort(((ee, Me) => Me.score - ee.score)).slice(0, wr)
-                     }([...Vr(ee, Ee, Fe), ...Lr(ee, Fe)], Fe),
-                     Ue = null !== (Be = Qe ? function(ee, Me, Pe) {
-                       var Be, fe;
-                       const Ee = em(null !== (Be = null === (fe = ee.playerTotals) || void 0 === fe ? void 0 : fe.playerTotals) && void 0 !== Be ? Be : {}, Me)[0];
-                       if (void 0 === Ee) return null;
+                       })).sort(((rr, Lr) => Lr.score - rr.score)).slice(0, Ej)
+                     }([...Dj(rr, Kr, kr), ...Jj(rr, kr)], kr),
+                     Rr = null !== (pr = br ? function(rr, Lr, tr) {
+                       var pr, sr;
+                       const Kr = zB(null !== (pr = null === (sr = rr.playerTotals) || void 0 === sr ? void 0 : sr.playerTotals) && void 0 !== pr ? pr : {}, Lr)[0];
+                       if (void 0 === Kr) return null;
```

#### 1316. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15368-L15369` → after: `L15368-L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15368-L15369) · [Before (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15368-L15369)

```diff
-                         eventType: Ne
-                       } = Ee, Qe = Ee.values.map((ee => {
+                         eventType: Cr
+                       } = Kr, br = Kr.values.map((rr => {
```

#### 1317. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15371-L15373` → after: `L15371-L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15371-L15373) · [Before (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15371-L15373)

```diff
-                           value: Me,
-                           players: Pe
-                         } = ee;
+                           value: Lr,
+                           players: tr
+                         } = rr;
```

#### 1318. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15375-L15376` → after: `L15375-L15376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15375-L15376) · [Before (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15375-L15376)

```diff
-                           name: lr(Ne, Me),
-                           players: Pe
+                           name: ij(Cr, Lr),
+                           players: tr
```

#### 1319. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15378-L15380` → after: `L15378-L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15378-L15380) · [Before (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15378-L15380)

```diff
-                       })), Fe = {
-                         gameCategory: Ee.gameCategory,
-                         eventType: Ne,
+                       })), kr = {
+                         gameCategory: Kr.gameCategory,
+                         eventType: Cr,
```

#### 1320. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15382-L15384` → after: `L15382-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15382-L15384) · [Before (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15382-L15384)

```diff
-                       }, ge = Wr(Ne, "number", Qe, Me, Pe, Fe), Ue = Ee.steps.filter((ee => ee.from.players >= Xr && 1 - ee.share > br)).sort(((ee, Me) => ee.share - Me.share || Me.lost - ee.lost))[0];
-                       return "ladder" !== (null === ge || void 0 === ge ? void 0 : ge.kind) || void 0 === Ue ? ge : {
-                         ...ge,
+                       }, Sr = Pj(Cr, "number", br, Lr, tr, kr), Rr = Kr.steps.filter((rr => rr.from.players >= Fj && 1 - rr.share > gj)).sort(((rr, Lr) => rr.share - Lr.share || Lr.lost - rr.lost))[0];
+                       return "ladder" !== (null === Sr || void 0 === Sr ? void 0 : Sr.kind) || void 0 === Rr ? Sr : {
+                         ...Sr,
```

#### 1321. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15386-L15390` → after: `L15386-L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15386-L15390) · [Before (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15386-L15390)

```diff
-                           from: lr(Ne, Ue.from.value),
-                           to: lr(Ne, Ue.to.value),
-                           fromPlayers: Ue.from.players,
-                           reached: Ue.reached,
-                           isOrLater: Ue.reached > Ue.to.players
+                           from: ij(Cr, Rr.from.value),
+                           to: ij(Cr, Rr.to.value),
+                           fromPlayers: Rr.from.players,
+                           reached: Rr.reached,
+                           isOrLater: Rr.reached > Rr.to.players
```

#### 1322. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15393-L15399` → after: `L15393-L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15393-L15399) · [Before (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15393-L15399)

```diff
-                     }(ee, Fe, Ne) : null) && void 0 !== Be ? Be : 0 === ge.length ? function(ee, Me, Pe) {
-                       var Be, fe;
-                       let Ee = null;
-                       return tU(null !== (Be = null === (fe = ee.playerTotals) || void 0 === fe ? void 0 : fe.playerTotals) && void 0 !== Be ? Be : {}, ((ee, Be, fe) => {
-                         if (!Ir.test(Be)) return;
-                         const Ne = Wr(Be, "players", Object.entries(fe).map((ee => {
-                           let [Me, Pe] = ee;
+                     }(rr, kr, Cr) : null) && void 0 !== pr ? pr : 0 === Sr.length ? function(rr, Lr, tr) {
+                       var pr, sr;
+                       let Kr = null;
+                       return tN(null !== (pr = null === (sr = rr.playerTotals) || void 0 === sr ? void 0 : sr.playerTotals) && void 0 !== pr ? pr : {}, ((rr, pr, sr) => {
+                         if (!xj.test(pr)) return;
+                         const Cr = Pj(pr, "players", Object.entries(sr).map((rr => {
+                           let [Lr, tr] = rr;
```

#### 1323. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15401-L15402` → after: `L15401-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15401-L15402) · [Before (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15401-L15402)

```diff
-                             name: Me,
-                             players: Pe
+                             name: Lr,
+                             players: tr
```

#### 1324. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15404-L15406` → after: `L15404-L15406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15404-L15406) · [Before (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15404-L15406)

```diff
-                         })).sort(((ee, Me) => Me.players - ee.players)), Me, Pe, {
-                           gameCategory: ee,
-                           eventType: Be,
+                         })).sort(((rr, Lr) => Lr.players - rr.players)), Lr, tr, {
+                           gameCategory: rr,
+                           eventType: pr,
```

#### 1325. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15409-L15421` → after: `L15409-L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15409-L15421) · [Before (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15409-L15421)

```diff
-                         "ladder" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && (null === Ee || Ne.values[0].players > Ee.values[0].players) && (Ee = Ne)
-                       })), Ee
-                     }(ee, Fe, Ne) : null,
-                     Ke = null === Ue ? ge : [Ue],
-                     ke = Yr(ee, Ee, Fe),
-                     ie = null !== (fe = function(ee, Me) {
-                       var Pe, Be;
-                       const fe = null !== (Pe = null === (Be = ee.stats) || void 0 === Be ? void 0 : Be.rankingWindow.uniquePlayers) && void 0 !== Pe ? Pe : 0;
-                       if (fe < Me) return null;
-                       let Ee = null;
-                       for (const Ne of ee.heatmaps)
-                         for (const Pe of Ne.events) {
-                           if (!ii(Pe.eventType) || null !== WU(Pe.eventType, Pe.eventValue, ee.worldCode)) continue;
+                         "ladder" === (null === Cr || void 0 === Cr ? void 0 : Cr.kind) && (null === Kr || Cr.values[0].players > Kr.values[0].players) && (Kr = Cr)
+                       })), Kr
+                     }(rr, kr, Cr) : null,
+                     Nr = null === Rr ? Sr : [Rr],
+                     yr = oj(rr, Kr, kr),
+                     qr = null !== (sr = function(rr, Lr) {
+                       var tr, pr;
+                       const sr = null !== (tr = null === (pr = rr.stats) || void 0 === pr ? void 0 : pr.rankingWindow.uniquePlayers) && void 0 !== tr ? tr : 0;
+                       if (sr < Lr) return null;
+                       let Kr = null;
+                       for (const Cr of rr.heatmaps)
+                         for (const tr of Cr.events) {
+                           if (!aq(tr.eventType) || null !== IR(tr.eventType, tr.eventValue, rr.worldCode)) continue;
```

#### 1326. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15423-L15426` → after: `L15423-L15426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15423-L15426) · [Before (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15423-L15426)

```diff
-                             areas: Be,
-                             total: fe
-                           } = rO(Pe.heatmap), Qe = Be[0];
-                           void 0 === Qe || fe < Me || Qe.count / fe < Ar || null !== Ee && Qe.count <= Ee.count || (Ee = {
+                             areas: pr,
+                             total: sr
+                           } = ve(tr.heatmap), br = pr[0];
+                           void 0 === br || sr < Lr || br.count / sr < fj || null !== Kr && br.count <= Kr.count || (Kr = {
```

#### 1327. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15428)

```diff
-                             category: Ne.gameCategoryId,
+                             category: Cr.gameCategoryId,
```

#### 1328. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15430-L15432` → after: `L15430-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15430-L15432) · [Before (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15430-L15432)

```diff
-                               x: Qe.x,
-                               z: Qe.z,
-                               y: Qe.busiestY
+                               x: br.x,
+                               z: br.z,
+                               y: br.busiestY
```

#### 1329. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15434-L15437` → after: `L15434-L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15434-L15437) · [Before (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15434-L15437)

```diff
-                             count: Qe.count,
-                             total: fe,
-                             death: "" === Pe.eventValue ? null : `${Pe.eventType}: ${Pe.eventValue}`,
-                             selection: Tr(Ne, Pe)
+                             count: br.count,
+                             total: sr,
+                             death: "" === tr.eventValue ? null : `${tr.eventType}: ${tr.eventValue}`,
+                             selection: Oj(Cr, tr)
```

#### 1330. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15440-L15442` → after: `L15440-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15440-L15442) · [Before (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15440-L15442)

```diff
-                       return null === Ee ? null : {
-                         ...Ee,
-                         score: (Ee.count / Ee.total - Ar) * fe
+                       return null === Kr ? null : {
+                         ...Kr,
+                         score: (Kr.count / Kr.total - fj) * sr
```

#### 1331. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15444-L15455` → after: `L15444-L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15444-L15455) · [Before (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15444-L15455)

```diff
-                     }(ee, Fe)) && void 0 !== fe ? fe : xr(ee, Fe),
-                     de = null !== ke && (0 === Ke.length || ke.score > Ke[0].score) ? [ke, ...Ke] : Ke,
-                     me = (null === ie ? de : [...de, ie]).map((ee => Qe ? {
-                       ...ee,
-                       fewPlayers: Ne
-                     } : ee)),
-                     Oe = zr(ee, Ee);
-                   return null === Oe ? me : [...me, Oe]
-                 }
- 
-                 function cr(ee) {
-                   return ` ${ee.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const jr=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function sr(ee,Me){const Pe=cr(Me);switch(ee.kind){case"step":{const Me=function(ee){var Me,Pe;return nu … [truncated]
+                     }(rr, kr)) && void 0 !== sr ? sr : Aj(rr, kr),
+                     Br = null !== yr && (0 === Nr.length || yr.score > Nr[0].score) ? [yr, ...Nr] : Nr,
+                     ar = (null === qr ? Br : [...Br, qr]).map((rr => br ? {
+                       ...rr,
+                       fewPlayers: Cr
+                     } : rr)),
+                     er = Xj(rr, Kr);
+                   return null === er ? ar : [...ar, er]
+                 }
+ 
+                 function hj(rr) {
+                   return ` ${rr.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const mj=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Gj(rr,Lr){const tr=hj(Lr);switch(rr.kind){case"step":{const Lr=function(rr){var Lr,tr;return nu … [truncated]
```

#### 1332. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15457)

```diff
-                     Me[1]
+                     Lr[1]
```

#### 1333. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15460)

```diff
-                     Me[2]
+                     Lr[2]
```

#### 1334. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15462)

```diff
-                   `]}(ee).some((ee=>function(ee,Me){const Pe=cr(Me).trim();return""!==Pe&&ee.includes(`
+                   `]}(rr).some((rr=>function(rr,Lr){const tr=hj(Lr).trim();return""!==tr&&rr.includes(`
```

#### 1335. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15464)

```diff
-                     Pe
+                     tr
```

#### 1336. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15466)

```diff
-                   `)}(Pe,ee)));return Be(ee.to)||Be(ee.from)&&null!==Me&&Pe.includes(`
+                   `)}(tr,rr)));return pr(rr.to)||pr(rr.from)&&null!==Lr&&tr.includes(`
```

#### 1337. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15468` → after: `L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15468) · [Before (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15468)

```diff
-                     Me
+                     Lr
```

#### 1338. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15470) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15470)

```diff
-                   `)}case"deaths":case"place":{const{square:Pe}=ee;return function(ee){return[...ee.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ee=>({x:Number(ee[1]),z:Number(ee[2])})))}(Me).some((ee=>function(ee,Me){return ee.x>=Me.x&&ee.x<Me.x+RO& … [truncated]
+                   `)}case"deaths":case"place":{const{square:tr}=rr;return function(rr){return[...rr.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((rr=>({x:Number(rr[1]),z:Number(rr[2])})))}(Lr).some((rr=>function(rr,Lr){return rr.x>=Lr.x&&rr.x<Lr.x+Be& … [truncated]
```

#### 1339. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15472)

```diff
-                     Be
+                     pr
```

#### 1340. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15476)

```diff
-                     Be
+                     pr
```

#### 1341. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15480)

```diff
-                     Be
+                     pr
```

#### 1342. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15484` → after: `L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15484) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15484)

```diff
-                     Be
+                     pr
```

#### 1343. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15488` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15488) · [Before (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15488)

```diff
-                     ee
+                     rr
```

#### 1344. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15490)

```diff
-                   `)))}}}function hr(ee,Me,Pe){if("young"===Pe){var Be;const Pe=[ee.reduce(((ee,Me)=>"unseen"!==Me.kind&&(null===ee||Me.score>ee.score)?Me:ee),null),null!==(Be=ee.find((ee=>"unseen"===ee.kind)))&&void 0!==Be?Be:null].find((ee=>null!==ee&&!sr(ee,Me)));return void 0 … [truncated]
+                   `)))}}}function Qj(rr,Lr,tr){if("young"===tr){var pr;const tr=[rr.reduce(((rr,Lr)=>"unseen"!==Lr.kind&&(null===rr||Lr.score>rr.score)?Lr:rr),null),null!==(pr=rr.find((rr=>"unseen"===rr.kind)))&&void 0!==pr?pr:null].find((rr=>null!==rr&&!Gj(rr,Lr)));return void 0 … [truncated]
```

#### 1345. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15492)

```diff
-                     ee
+                     rr
```

#### 1346. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15495` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15495) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15495)

```diff
-                     Be[2]
+                     pr[2]
```

#### 1347. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15499)

```diff
-                     ee
+                     rr
```

#### 1348. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15502)

```diff
-                     Me
+                     Lr
```

#### 1349. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15506` → after: `L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15506) · [Before (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15506)

```diff
-                     ee.x
+                     rr.x
```

#### 1350. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15509` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15509) · [Before (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15509)

```diff
-                     ee.x + Pe
+                     rr.x + tr
```

#### 1351. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15511` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15511) · [Before (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15511)

```diff
-                     ee.z
+                     rr.z
```

#### 1352. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15514)

```diff
-                     ee.z + Pe
+                     rr.z + tr
```

#### 1353. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15517)

```diff
-                     Me ? ` (height y ${ee.y})` : ""
+                     Lr ? ` (height y ${rr.y})` : ""
```

#### 1354. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15521` → after: `L15521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15521) · [Before (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15521)

```diff
-                     ee.x + Me
+                     rr.x + Lr
```

#### 1355. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15523)

```diff
-                     ee.z + Me
+                     rr.z + Lr
```

#### 1356. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15527)

```diff
-                     Me("deaths")
+                     Lr("deaths")
```

#### 1357. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15529)

```diff
-                   `];const Pe=ee.indexOf(": "),Be=-1===Pe?null:function(ee){const Me=ee.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ee=>""!==ee));return Me.length>0&&Me.length<=3&&Me.every((ee=>/^[A-Za-z]+$/.test(ee)&&!/^[a-z]{3,}ed$/i.test(ee)&&!BI.test(ee.toLowe … [truncated]
+                   `];const tr=rr.indexOf(": "),pr=-1===tr?null:function(rr){const Lr=rr.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((rr=>""!==rr));return Lr.length>0&&Lr.length<=3&&Lr.every((rr=>/^[A-Za-z]+$/.test(rr)&&!/^[a-z]{3,}ed$/i.test(rr)&&!Lg.test(rr.toLowe … [truncated]
```

#### 1358. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15531` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15531) · [Before (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15531)

```diff
-                     Me("deaths logged as")
+                     Lr("deaths logged as")
```

#### 1359. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15535` → after: `L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15535) · [Before (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15535)

```diff
-                     Be
+                     pr
```

#### 1360. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15538` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15538) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15538)

```diff
-                     Me("deaths")
+                     Lr("deaths")
```

#### 1361. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15542` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15542) · [Before (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15542)

```diff
-                     ee.to
+                     rr.to
```

#### 1362. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15545)

```diff
-                     Pe("or later")
+                     tr("or later")
```

#### 1363. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15549` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15549) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15549)

```diff
-                     tE(ee.group)
+                     LC(rr.group)
```

#### 1364. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15551` → after: `L15551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15551) · [Before (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15551)

```diff
-                     ee.from
+                     rr.from
```

#### 1365. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15554)

```diff
-                     ee.to
+                     rr.to
```

#### 1366. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15558` → after: `L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15558) · [Before (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15558)

```diff
-                     eN(ee.lost)
+                     tC(rr.lost)
```

#### 1367. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15561)

```diff
-                     Pe("of the")
+                     tr("of the")
```

#### 1368. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15564)

```diff
-                     eN(ee.fromPlayers)
+                     tC(rr.fromPlayers)
```

#### 1369. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15567)

```diff
-                     Pe("players who reached")
+                     tr("players who reached")
```

#### 1370. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15570)

```diff
-                     ee.from
+                     rr.from
```

#### 1371. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15573` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15573) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15573)

```diff
-                     Pe("didn't reach")
+                     tr("didn't reach")
```

#### 1372. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15576` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15576) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15576)

```diff
-                     fe
+                     sr
```

#### 1373. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15578)

```diff
-                     Fe
+                     kr
```

#### 1374. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15581` → after: `L15581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15581) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15581)

```diff
-                     Ee
+                     Kr
```

#### 1375. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15584)

```diff
-                     Pe("in 100 players who get to")
+                     tr("in 100 players who get to")
```

#### 1376. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15587)

```diff
-                     ee.from
+                     rr.from
```

#### 1377. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15590` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15590) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15590)

```diff
-                     Pe("don't get to")
+                     tr("don't get to")
```

#### 1378. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15593) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15593)

```diff
-                     fe
+                     sr
```

#### 1379. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15597` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15597) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15597)

```diff
-                     Ee
+                     Kr
```

#### 1380. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15600)

```diff
-                     Pe("of every 100 players who reach")
+                     tr("of every 100 players who reach")
```

#### 1381. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15603) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15603)

```diff
-                     ee.from
+                     rr.from
```

#### 1382. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15605` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15605) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15605)

```diff
-                     eN(ee.fromPlayers)
+                     tC(rr.fromPlayers)
```

#### 1383. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15607` → after: `L15607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15607) · [Before (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15607)

```diff
-                     Pe("don't reach")
+                     tr("don't reach")
```

#### 1384. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15610` → after: `L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15610) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15610)

```diff
-                     fe
+                     sr
```

#### 1385. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15612)

```diff
-                     eN(ee.fromPlayers - ee.lost)
+                     tC(rr.fromPlayers - rr.lost)
```

#### 1386. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15614` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15614) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15614)

```diff
-                     Fe
+                     kr
```

#### 1387. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15618)

```diff
-                     Ee
+                     Kr
```

#### 1388. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15621` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15621) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15621)

```diff
-                     Pe("of every 100 players who reach")
+                     tr("of every 100 players who reach")
```

#### 1389. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15624` → after: `L15624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15624) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15624)

```diff
-                     ee.from
+                     rr.from
```

#### 1390. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15627` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15627) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15627)

```diff
-                     Pe("don't reach")
+                     tr("don't reach")
```

#### 1391. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15630)

```diff
-                     fe
+                     sr
```

#### 1392. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15632` → after: `L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15632) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15632)

```diff
-                       eN(ee.lost)
+                       tC(rr.lost)
```

#### 1393. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15635` → after: `L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15635) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15635)

```diff
-                       Pe("of")
+                       tr("of")
```

#### 1394. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15638` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15638) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15638)

```diff
-                       eN(ee.fromPlayers)
+                       tC(rr.fromPlayers)
```

#### 1395. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15640)

```diff
-                       Fe
+                       kr
```

#### 1396. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15643)

```diff
-                     Pe("in")
+                     tr("in")
```

#### 1397. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15646` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15646) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15646)

```diff
-                     ee.category
+                     rr.category
```

#### 1398. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15650)

```diff
-                     eN(ee.count)
+                     tC(rr.count)
```

#### 1399. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15653) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15653)

```diff
-                     Pe("of")
+                     tr("of")
```

#### 1400. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15656` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15656) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15656)

```diff
-                     eN(ee.total)
+                     tC(rr.total)
```

#### 1401. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15658)

```diff
-                   `:null,Ne=tr(ee.count,ee.total),Qe=fI(ee.death,Pe);return Me?{label:2*ee.count>ee.total?Pe("Most deaths"):Pe("Many deaths"),parts:[null!==Ee&&void 0!==Ee?Ee:`
+                   `:null,Cr=Vj(rr.count,rr.total),br=tg(rr.death,tr);return Lr?{label:2*rr.count>rr.total?tr("Most deaths"):tr("Many deaths"),parts:[null!==Kr&&void 0!==Kr?Kr:`
```

#### 1402. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15660)

```diff
-                     Ne
+                     Cr
```

#### 1403. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15663)

```diff
-                     Pe("in 100")
+                     tr("in 100")
```

#### 1404. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15667)

```diff
-                     Pe("happen near")
+                     tr("happen near")
```

#### 1405. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15670` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15670) · [Before (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15670)

```diff
-                     PI(ee.square)
+                     rg(rr.square)
```

#### 1406. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15673` → after: `L15673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15673) · [Before (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15673)

```diff
-                     fe
+                     sr
```

#### 1407. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15677` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15677) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15677)

```diff
-                     Pe("Death hotspot")
+                     tr("Death hotspot")
```

#### 1408. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15680` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15680) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15680)

```diff
-                     fe
+                     sr
```

#### 1409. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15682)

```diff
-                   `,parts:[null!==Ee&&void 0!==Ee?Ee:`
+                   `,parts:[null!==Kr&&void 0!==Kr?Kr:`
```

#### 1410. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15684)

```diff
-                     Ne
+                     Cr
```

#### 1411. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15687)

```diff
-                     Pe("of every 100")
+                     tr("of every 100")
```

#### 1412. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15691)

```diff
-                     fe
+                     sr
```

#### 1413. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15694)

```diff
-                     Pe("in the past week happened at")
+                     tr("in the past week happened at")
```

#### 1414. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15697)

```diff
-                     MI(ee.square)
+                     Uj(rr.square)
```

#### 1415. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15701)

```diff
-                     Pe("in")
+                     tr("in")
```

#### 1416. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15704)

```diff
-                     ee.category
+                     rr.category
```

#### 1417. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15708` → after: `L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15708) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15708)

```diff
-                     Pe("near")
+                     tr("near")
```

#### 1418. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15711` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15711) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15711)

```diff
-                     PI(ee.square)
+                     rg(rr.square)
```

#### 1419. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15714` → after: `L15714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15714) · [Before (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15714)

```diff
-                     Be
+                     pr
```

#### 1420. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15716` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15716) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15716)

```diff
-                     fe
+                     sr
```

#### 1421. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15719` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15719) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15719)

```diff
-                     Pe("in 100 minutes of play")
+                     tr("in 100 minutes of play")
```

#### 1422. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15723)

```diff
-                     MI(Me, !1)
+                     Uj(Lr, !1)
```

#### 1423. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15725)

```diff
-                       tr(Be, 1)
+                       Vj(pr, 1)
```

#### 1424. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15728)

```diff
-                       Pe("of 100")
+                       tr("of 100")
```

#### 1425. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15731` → after: `L15731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15731) · [Before (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15731)

```diff
-                     Pe("Busiest place")
+                     tr("Busiest place")
```

#### 1426. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15734)

```diff
-                     Be
+                     pr
```

#### 1427. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15738` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15738) · [Before (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15738)

```diff
-                     MI(ee.square)
+                     Uj(rr.square)
```

#### 1428. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15740)

```diff
-                     Pe("with")
+                     tr("with")
```

#### 1429. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15743)

```diff
-                     fe
+                     sr
```

#### 1430. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15746)

```diff
-                     Pe("of every 100 minutes played")
+                     tr("of every 100 minutes played")
```

#### 1431. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15749)

```diff
-                     0 === Ee.length ? "" : `; ${Pe("next busiest")}: ${Ee.join(", ")}`
+                     0 === Kr.length ? "" : `; ${tr("next busiest")}: ${Kr.join(", ")}`
```

#### 1432. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15753) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15753)

```diff
-                     Be
+                     pr
```

#### 1433. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15755)

```diff
-                     eN(fe)
+                     tC(sr)
```

#### 1434. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15758) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15758)

```diff
-                     0 === Me ? ` ${Pe("players")}` : ""
+                     0 === Lr ? ` ${tr("players")}` : ""
```

#### 1435. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15762)

```diff
-                     Pe("Players per")
+                     tr("Players per")
```

#### 1436. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15765` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15765) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15765)

```diff
-                     ee.eventType
+                     rr.eventType
```

#### 1437. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15768` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15768) · [Before (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15768)

```diff
-                     Pe("event")
+                     tr("event")
```

#### 1438. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15772)

```diff
-                     Pe("Players at each")
+                     tr("Players at each")
```

#### 1439. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15775` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15775) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15775)

```diff
-                     ee.eventType
+                     rr.eventType
```

#### 1440. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15778` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15778) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15778)

```diff
-                     eI(Ee.from, Ee.to)
+                     zj(Kr.from, Kr.to)
```

#### 1441. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15781` → after: `L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15781) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15781)

```diff
-                     Ee.isOrLater ? ` ${Pe("or later")}` : ""
+                     Kr.isOrLater ? ` ${tr("or later")}` : ""
```

#### 1442. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15784` → after: `L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15784) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15784)

```diff
-                     Pe("loses the most")
+                     tr("loses the most")
```

#### 1443. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15786)

```diff
-                     eN(Ee.fromPlayers)
+                     tC(Kr.fromPlayers)
```

#### 1444. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15789)

```diff
-                     eN(Ee.reached)
+                     tC(Kr.reached)
```

#### 1445. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15792` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15792) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15792)

```diff
-                     Pe("players")
+                     tr("players")
```

#### 1446. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15796) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15796)

```diff
-                     fe
+                     sr
```

#### 1447. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15798` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15798) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15798)

```diff
-                     Me.join(", ")
+                     Lr.join(", ")
```

#### 1448. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15801` → after: `L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15801) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15801)

```diff
-                     ee.hasMore ? ", \u2026" : ""
+                     rr.hasMore ? ", \u2026" : ""
```

#### 1449. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15804) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15804)

```diff
-                     Ne
+                     Cr
```

#### 1450. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15808` → after: `L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15808) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15808)

```diff
-                     fe
+                     sr
```

#### 1451. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15811` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15811) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15811)

```diff
-                     Pe("This line, first inside")
+                     tr("This line, first inside")
```

#### 1452. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15814)

```diff
-                     Pe("would log it")
+                     tr("would log it")
```

#### 1453. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15817)

```diff
-                     Pe("between minute")
+                     tr("between minute")
```

#### 1454. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15820)

```diff
-                     ee.minute - 1
+                     rr.minute - 1
```

#### 1455. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15823` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15823) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15823)

```diff
-                     Pe("and")
+                     tr("and")
```

#### 1456. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15826)

```diff
-                     ee.minute
+                     rr.minute
```

#### 1457. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15830)

```diff
-                     Pe("Minute")
+                     tr("Minute")
```

#### 1458. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15833)

```diff
-                     ee.minute
+                     rr.minute
```

#### 1459. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15837` → after: `L15837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15837) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15837)

```diff
-                     ee.ended
+                     rr.ended
```

#### 1460. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15840)

```diff
-                     Pe("in 100 plays end")
+                     tr("in 100 plays end")
```

#### 1461. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15843` → after: `L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15843) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15843)

```diff
-                     Be
+                     pr
```

#### 1462. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15845` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15845) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15845)

```diff
-                     Pe("most games")
+                     tr("most games")
```

#### 1463. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15847)

```diff
-                     ee.typicalEnded
+                     rr.typicalEnded
```

#### 1464. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15850) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15850)

```diff
-                     ee.ended
+                     rr.ended
```

#### 1465. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15853)

```diff
-                     Pe("of every 100 sessions end")
+                     tr("of every 100 sessions end")
```

#### 1466. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15856` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15856) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15856)

```diff
-                     Be
+                     pr
```

#### 1467. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15859` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15859) · [Before (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15859)

```diff
-                     Pe("in a typical Bloxd game")
+                     tr("in a typical Bloxd game")
```

#### 1468. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15861) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15861)

```diff
-                     ee.typicalEnded
+                     rr.typicalEnded
```

#### 1469. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15864` → after: `L15864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15864) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15864)

```diff
-                     Pe("do")
+                     tr("do")
```

#### 1470. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15868)

```diff
-                     Pe("Only")
+                     tr("Only")
```

#### 1471. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15871` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15871) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15871)

```diff
-                     eN(ee.fewPlayers)
+                     tC(rr.fewPlayers)
```

#### 1472. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15874)

```diff
-                     Pe("players this week, so this is a hint.")
+                     tr("players this week, so this is a hint.")
```

#### 1473. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15878` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15878) · [Before (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15878)

```diff
-                     Pe("Only")
+                     tr("Only")
```

#### 1474. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15881) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15881)

```diff
-                     eN(ee.fewPlayers)
+                     tC(rr.fewPlayers)
```

#### 1475. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15884) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15884)

```diff
-                     Pe("players this week, so this is a hint:")
+                     tr("players this week, so this is a hint:")
```

#### 1476. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15888) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15888)

```diff
-                     Ne
+                     Cr
```

#### 1477. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15891` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15891) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15891)

```diff
-                     fe
+                     sr
```

#### 1478. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15893` → after: `L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15893) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15893)

```diff
-                   `,...Ee]:[Ne,...Be.parts]}}function QI(ee,Me){var Pe,Be;const fe=null!==(Pe=null===(Be=ee.stats)||void 0===Be?void 0:Be.rankingWindow.uniquePlayers)&&void 0!==Pe?Pe:0;return ee.heatmaps.flatMap((Pe=>Pe.events.flatMap((Be=>{if(!ii(Be.eventType)||null!==WU(Be.even … [truncated]
+                   `,...Kr]:[Cr,...pr.parts]}}function Kg(rr,Lr){var tr,pr;const sr=null!==(tr=null===(pr=rr.stats)||void 0===pr?void 0:pr.rankingWindow.uniquePlayers)&&void 0!==tr?tr:0;return rr.heatmaps.flatMap((tr=>tr.events.flatMap((pr=>{if(!aq(pr.eventType)||null!==IR(pr.even … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15895)

```diff
-                     Be.eventType
+                     pr.eventType
```

#### 1480. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15897` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15897) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15897)

```diff
-                     Be.eventValue
+                     pr.eventValue
```

#### 1481. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15899` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15899) · [Before (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15899)

```diff
-                   `,selection:Tr(Pe,Be),score:(Qe.count/Ne-Ar)*fe}]}))))}function FI(ee){var Me,Pe;if((null!==(Me=null===(Pe=ee.stats)||void 0===Pe?void 0:Pe.rankingWindow.uniquePlayers)&&void 0!==Me?Me:0)<ur)return[];const Be=Yr(ee,UO(ee),ur),fe=xr(ee,ur);return[...null===Be?[]: … [truncated]
+                   `,selection:Oj(tr,pr),score:(br.count/Cr-fj)*sr}]}))))}function Cg(rr){var Lr,tr;if((null!==(Lr=null===(tr=rr.stats)||void 0===tr?void 0:tr.rankingWindow.uniquePlayers)&&void 0!==Lr?Lr:0)<ej)return[];const pr=oj(rr,be(rr),ej),sr=Aj(rr,ej);return[...null===pr?[]: … [truncated]
```

#### 1482. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15901` → after: `L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15901) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15901)

```diff
-                     Me[Pe - 1]
+                     Lr[tr - 1]
```

#### 1483. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15904` → after: `L15904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15904) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15904)

```diff
-                     ee
+                     rr
```

#### 1484. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15906` → after: `L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15906) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15906)

```diff
-                   `])).some((ee=>KI.test(ee)))&&!Me.some((ee=>kI.test(ee)))}(sU(ee.to))&&ee.players>=UI&&ee.players>=ee.fromPlayers*gI));if(1!==fe.length)return null;const[Ee]=fe;return{step:Me.from,fromPlayers:Ee.fromPlayers,event:sU(Ee.to),players:Ee.players}}function mI(ee){re … [truncated]
+                   `])).some((rr=>Sg.test(rr)))&&!Lr.some((rr=>Rg.test(rr)))}(rN(rr.to))&&rr.players>=kg&&rr.players>=rr.fromPlayers*bg));if(1!==sr.length)return null;const[Kr]=sr;return{step:Lr.from,fromPlayers:Kr.fromPlayers,event:rN(Kr.to),players:Kr.players}}function qg(rr){re … [truncated]
```

#### 1485. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15908-L15909` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15908-L15909) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15908-L15909)

```diff
-                     Ne.params[fe]
-                   })`;return wd(Ee,Ne.callback,Ne.params[Me],Pe,Qe,Be)}}function aI(ee){return Me=>{const Pe=Gd(Me,[]);return null!==Pe&&ee.test(Pe.code)?Pe:null}}const oI=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),wI=new … [truncated]
+                     Cr.params[sr]
+                   })`;return EB(Kr,Cr.callback,Cr.params[Lr],tr,br,pr)}}function ug(rr){return Lr=>{const tr=nB(Lr,[]);return null!==tr&&rr.test(tr.code)?tr:null}}const Hg=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Eg=new … [truncated]
```

#### 1486. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15911)

```diff
-                     Me("and")
+                     Lr("and")
```

#### 1487. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15915)

```diff
-                     ee
+                     rr
```

#### 1488. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15918` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15918) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15918)

```diff
-                     Me
+                     Lr
```

#### 1489. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15920) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15920)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function MD(ee,Me){return ee.filter((ee=>ee.fromPlayers>=Math.max(zI,Me*pI)&&1-ee.reached/ee.fromPlayers>qI)).sort(((ee,Me)=>ee.reached/ee.fromPlayers-Me.reached/Me.fromPlayers||Me.fromPlayers-Me.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Ug(rr,Lr){return rr.filter((rr=>rr.fromPlayers>=Math.max(Xg,Lr*Mg)&&1-rr.reached/rr.fromPlayers>Ig)).sort(((rr,Lr)=>rr.reached/rr.fromPlayers-Lr.reached/Lr.fromPlayers||Lr.fromPlayers-Lr.reached … [truncated]
```

#### 1490. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15922)

```diff
-                     Fe.from.split(" / ").slice(0, -1).join(" / ")
+                     kr.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1491. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15924)

```diff
-                     ee.type
+                     rr.type
```

#### 1492. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15926)

```diff
-                   `,Be=null!==(Ne=Ee.get(Pe))&&void 0!==Ne?Ne:{steps:[],firstPlayers:0,lastFrom:Fe.from,lastNumber:-1/0};Be.steps.push({from:tI(Fe.from),to:tI(Fe.to),fromPlayers:Fe.fromPlayers,reached:Fe.players,isEnd:!1}),Be.firstPlayers=Math.max(Be.firstPlayers,Fe.fromPlayers), … [truncated]
+                   `,pr=null!==(Cr=Kr.get(tr))&&void 0!==Cr?Cr:{steps:[],firstPlayers:0,lastFrom:kr.from,lastNumber:-1/0};pr.steps.push({from:Vg(kr.from),to:Vg(kr.to),fromPlayers:kr.fromPlayers,reached:kr.players,isEnd:!1}),pr.firstPlayers=Math.max(pr.firstPlayers,kr.fromPlayers), … [truncated]
```

#### 1493. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15928)

```diff
-                     Me.type
+                     Lr.type
```

#### 1494. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15931) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15931)

```diff
-                     Me.value
+                     Lr.value
```

#### 1495. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15933-L15934` → after: `L15933-L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15933-L15934) · [Before (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15933-L15934)

```diff
-                   `)})),Pe=void 0===ee?Fe.steps:[...Fe.steps,{from:tI(ee.from),to:tI(ee.to),fromPlayers:ee.fromPlayers,reached:ee.players,isEnd:!0}];Pe.length>=HI&&Fe.firstPlayers>=Me&&(null===Qe||Fe.firstPlayers>Qe.firstPlayers)&&(Qe={steps:Pe,firstPlayers:Fe.firstPlayers})}retu … [truncated]
-                     Me.toLocaleString("en-US")
+                   `)})),tr=void 0===rr?kr.steps:[...kr.steps,{from:Vg(rr.from),to:Vg(rr.to),fromPlayers:rr.fromPlayers,reached:rr.players,isEnd:!0}];tr.length>=dg&&kr.firstPlayers>=Lr&&(null===br||kr.firstPlayers>br.firstPlayers)&&(br={steps:tr,firstPlayers:kr.firstPlayers})}retu … [truncated]
+                     Lr.toLocaleString("en-US")
```

#### 1496. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15936)

```diff
-                     Me
+                     Lr
```

#### 1497. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15939` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15939) · [Before (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15939)

```diff
-                     Pe(ee.fromPlayers)
+                     tr(rr.fromPlayers)
```

#### 1498. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15942-L15943` → after: `L15942-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15942-L15943) · [Before (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15942-L15943)

```diff
-                     Pe(ee.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,YE.c)(Me,Be,(0,YE.e)("\\d,.")).length>0}(ee,Pe))).slice(0,"young"===Be?0:YO(Be)?sI:jI)}function gD(ee,Me,Pe,Be){const fe=YO(Pe),Ee=Me[0]===ee.steps[0],Ne=Be(Ee?"Hardest steps":"Next hardest steps"),Qe="week"===ee.since?Be("pas … [truncated]
+                     tr(rr.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,IK.e)(Lr,pr,(0,IK.l)("\\d,.")).length>0}(rr,tr))).slice(0,"young"===pr?0:Pe(pr)?Gg:mg)}function bc(rr,Lr,tr,pr){const sr=Pe(tr),Kr=Lr[0]===rr.steps[0],Cr=pr(Kr?"Hardest steps":"Next hardest steps"),br="week"===rr.since?pr("pas … [truncated]
```

#### 1499. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15945) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15945)

```diff
-                     Ne
+                     Cr
```

#### 1500. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15947` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15947) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15947)

```diff
-                     Qe
+                     br
```

#### 1501. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15950` → after: `L15950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15950) · [Before (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15950)

```diff
-                     Be("get to")
+                     pr("get to")
```

#### 1502. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15953` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15953) · [Before (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15953)

```diff
-                     Me.to
+                     Lr.to
```

#### 1503. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15957` → after: `L15957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15957) · [Before (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15957)

```diff
-                     ee.isFew ? `${eN(Ee)} ${Be("of the")} ${eN(Me.fromPlayers)}` : `${Ne=Ee,Qe=Me.fromPlayers,String(Ne>0?Math.max(1,Math.round(Ne/Qe*100)):0)} ${Be("in 100")}`
+                     rr.isFew ? `${tC(Kr)} ${pr("of the")} ${tC(Lr.fromPlayers)}` : `${Cr=Kr,br=Lr.fromPlayers,String(Cr>0?Math.max(1,Math.round(Cr/br*100)):0)} ${pr("in 100")}`
```

#### 1504. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15960` → after: `L15960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15960) · [Before (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15960)

```diff
-                     Be("players who get to")
+                     pr("players who get to")
```

#### 1505. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15963) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15963)

```diff
-                     Me.from
+                     Lr.from
```

#### 1506. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15966` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15966) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15966)

```diff
-                     Be("don't")
+                     pr("don't")
```

#### 1507. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15969)

```diff
-                     fe
+                     sr
```

#### 1508. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15973` → after: `L15973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15973) · [Before (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15973)

```diff
-                     Math.round(Ee / Me.fromPlayers * 100)
+                     Math.round(Kr / Lr.fromPlayers * 100)
```

#### 1509. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15976` → after: `L15976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15976) · [Before (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15976)

```diff
-                     eN(Me.fromPlayers)
+                     tC(Lr.fromPlayers)
```

#### 1510. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15979` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15979) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15979)

```diff
-                     eN(Me.reached)
+                     tC(Lr.reached)
```

#### 1511. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15982` → after: `L15982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15982) · [Before (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15982)

```diff
-                     Be("players")
+                     pr("players")
```

#### 1512. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15984` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15984) · [Before (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15984)

```diff
-                       ge
+                       Sr
```

#### 1513. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15987-L15988` → after: `L15987-L15988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15987-L15988) · [Before (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15987-L15988)

```diff
-                       Be("get no further")
-                     }) `,Fe]}}))}}const UD=10,KD=.25,kD=.9,iD=20,dD=.15,mD=5,OD=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,RD=3,uD=3,ZD=2,SD=5,rD=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       pr("get no further")
+                     }) `,kr]}}))}}const kc=10,Sc=.25,Rc=.9,Nc=20,yc=.15,qc=5,Bc=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,ac=3,ec=3,Zc=2,vc=5,wc=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1514. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15990)

```diff
-                     ee.eventType
+                     rr.eventType
```

#### 1515. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15993` → after: `L15993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15993) · [Before (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15993)

```diff
-                     Pe
+                     tr
```

#### 1516. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15995)

```diff
-                   `))})))return null;const Me=Object.fromEntries(ee.values.map((ee=>{let{value:Me,players:Pe}=ee;return[Me,Pe]}))),Pe=em({[ee.gameCategory]:{[ee.eventType]:Me}},mD)[0];if(void 0===Pe)return null;const Be=Pe.steps.filter((ee=>ee.from.players>=mD&&1-ee.share>dD)).so … [truncated]
+                   `))})))return null;const Lr=Object.fromEntries(rr.values.map((rr=>{let{value:Lr,players:tr}=rr;return[Lr,tr]}))),tr=zB({[rr.gameCategory]:{[rr.eventType]:Lr}},qc)[0];if(void 0===tr)return null;const pr=tr.steps.filter((rr=>rr.from.players>=qc&&1-rr.share>yc)).so … [truncated]
```

#### 1517. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15997` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15997) · [Before (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15997)

```diff
-                     de
+                     Br
```

#### 1518. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L15999` → after: `L15999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L15999) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L15999)

```diff
-                     me
+                     ar
```

#### 1519. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16003` → after: `L16003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16003) · [Before (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16003)

```diff
-                     EN(Me)
+                     bC(Lr)
```

#### 1520. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16007` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16007) · [Before (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16007)

```diff
-                     Me
+                     Lr
```

#### 1521. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16011)

```diff
-                     Me
+                     Lr
```

#### 1522. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16015` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16015) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16015)

```diff
-                     Me
+                     Lr
```

#### 1523. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16017` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16017) · [Before (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16017)

```diff
-                   es `))}))}function aD(ee,Me){const Pe=ee.valueKeys.length<=Me.valueKeys.length?ee:Me,Be=new Set(Pe===ee?Me.valueKeys:ee.valueKeys),fe=Pe.valueKeys.filter((ee=>Be.has(ee))).length;return fe>0&&2*fe>=Pe.valueKeys.length}function oD(ee,Me,Pe){const Be="young"===Me, … [truncated]
+                   es `))}))}function uc(rr,Lr){const tr=rr.valueKeys.length<=Lr.valueKeys.length?rr:Lr,pr=new Set(tr===rr?Lr.valueKeys:rr.valueKeys),sr=tr.valueKeys.filter((rr=>pr.has(rr))).length;return sr>0&&2*sr>=tr.valueKeys.length}function Hc(rr,Lr,tr){const pr="young"===Lr, … [truncated]
```

#### 1524. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16019)

```diff
-                     wD(ee, Be, Ee, Pe)
+                     Ec(rr, pr, Kr, tr)
```

#### 1525. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16023` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16023) · [Before (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16023)

```diff
-                     eN(fe.players)
+                     tC(sr.players)
```

#### 1526. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16026` → after: `L16026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16026) · [Before (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16026)

```diff
-                     Be("players so far")
+                     pr("players so far")
```

#### 1527. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16030` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16030) · [Before (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16030)

```diff
-                     eN(fe.players)
+                     tC(sr.players)
```

#### 1528. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16033` → after: `L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16033) · [Before (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16033)

```diff
-                     Be("players sent it")
+                     pr("players sent it")
```

#### 1529. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16036` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16036) · [Before (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16036)

```diff
-                     Pe
+                     tr
```

#### 1530. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16040` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16040) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16040)

```diff
-                     fe
+                     sr
```

#### 1531. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16042` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16042) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16042)

```diff
-                     eN(Ee)
+                     tC(Kr)
```

#### 1532. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16045` → after: `L16045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16045) · [Before (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16045)

```diff
-                     0 === Pe || Me ? ` ${Be("players")}` : ""
+                     0 === tr || Lr ? ` ${pr("players")}` : ""
```

#### 1533. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16049` → after: `L16049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16049) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16049)

```diff
-                     ee.join(", ")
+                     rr.join(", ")
```

#### 1534. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16052) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16052)

```diff
-                     fe.hasMore ? ", \u2026" : ""
+                     sr.hasMore ? ", \u2026" : ""
```

#### 1535. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16056` → after: `L16056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16056) · [Before (L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16056)

```diff
-                     Ee
+                     Kr
```

#### 1536. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16058` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16058) · [Before (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16058)

```diff
-                     Pe
+                     tr
```

#### 1537. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16061` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16061) · [Before (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16061)

```diff
-                     Ee
+                     Kr
```

#### 1538. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16063` → after: `L16063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16063) · [Before (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16063)

```diff
-                       Pe
+                       tr
```

#### 1539. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16066` → after: `L16066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16066) · [Before (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16066)

```diff
-                       fe.isFirstAndLast ? "" : `, ${Be("most first")}`
+                       sr.isFirstAndLast ? "" : `, ${pr("most first")}`
```

#### 1540. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16069` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16069) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16069)

```diff
-                     fe.to
+                     sr.to
```

#### 1541. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16072` → after: `L16072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16072) · [Before (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16072)

```diff
-                     Be("or later")
+                     pr("or later")
```

#### 1542. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16076` → after: `L16076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16076) · [Before (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16076)

```diff
-                     eN(fe.fromPlayers)
+                     tC(sr.fromPlayers)
```

#### 1543. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16079` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16079) · [Before (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16079)

```diff
-                     Be("players got to")
+                     pr("players got to")
```

#### 1544. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16082` → after: `L16082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16082) · [Before (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16082)

```diff
-                     fe.from
+                     sr.from
```

#### 1545. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16084` → after: `L16084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16084) · [Before (L16084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16084)

```diff
-                     Be("only")
+                     pr("only")
```

#### 1546. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16087` → after: `L16087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16087) · [Before (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16087)

```diff
-                     eN(fe.reached)
+                     tC(sr.reached)
```

#### 1547. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16090` → after: `L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16090) · [Before (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16090)

```diff
-                     Be("got to")
+                     pr("got to")
```

#### 1548. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16093` → after: `L16093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16093) · [Before (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16093)

```diff
-                     ee
+                     rr
```

#### 1549. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16095` → after: `L16095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16095) · [Before (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16095)

```diff
-                     Pe
+                     tr
```

#### 1550. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16098` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16098) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16098)

```diff
-                     fe.from
+                     sr.from
```

#### 1551. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16101` → after: `L16101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16101) · [Before (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16101)

```diff
-                     ee
+                     rr
```

#### 1552. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16104` → after: `L16104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16104) · [Before (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16104)

```diff
-                     Be("loses the most")
+                     pr("loses the most")
```

#### 1553. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16106` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16106) · [Before (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16106)

```diff
-                     eN(fe.fromPlayers)
+                     tC(sr.fromPlayers)
```

#### 1554. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16109` → after: `L16109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16109) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16109)

```diff
-                     eN(fe.reached)
+                     tC(sr.reached)
```

#### 1555. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16112` → after: `L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16112) · [Before (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16112)

```diff
-                     Be("players")
+                     pr("players")
```

#### 1556. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16114` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16114) · [Before (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16114)

```diff
-                     Pe
+                     tr
```

#### 1557. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16116` → after: `L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16116) · [Before (L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16116)

```diff
-                     Be("few players")
+                     pr("few players")
```

#### 1558. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16120` → after: `L16120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16120) · [Before (L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16120)

```diff
-                     Be("the usual number is about")
+                     pr("the usual number is about")
```

#### 1559. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16123` → after: `L16123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16123) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16123)

```diff
-                     eE(fe.median)
+                     tK(sr.median)
```

#### 1560. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16125` → after: `L16125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16125) · [Before (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16125)

```diff
-                     Be("this week")
+                     pr("this week")
```

#### 1561. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16128` → after: `L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16128) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16128)

```diff
-                     Be("the middle number this week is")
+                     pr("the middle number this week is")
```

#### 1562. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16131` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16131) · [Before (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16131)

```diff
-                     eE(fe.median)
+                     tK(sr.median)
```

#### 1563. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16133` → after: `L16133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16133) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16133)

```diff
-                     Be("and half are between")
+                     pr("and half are between")
```

#### 1564. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16136` → after: `L16136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16136) · [Before (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16136)

```diff
-                     eE(fe.p25)
+                     tK(sr.p25)
```

#### 1565. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16139` → after: `L16139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16139) · [Before (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16139)

```diff
-                     Be("and")
+                     pr("and")
```

#### 1566. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16142` → after: `L16142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16142) · [Before (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16142)

```diff
-                     eE(fe.p75)
+                     tK(sr.p75)
```

#### 1567. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16144` → after: `L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16144) · [Before (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16144)

```diff
-                       eN(fe.players)
+                       tC(sr.players)
```

#### 1568. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16147` → after: `L16147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16147) · [Before (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16147)

```diff
-                       Be("players")
+                       pr("players")
```

#### 1569. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16150` → after: `L16150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16150) · [Before (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16150)

```diff
-                       ee
+                       rr
```

#### 1570. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16153` → after: `L16153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16153) · [Before (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16153)

```diff
-                     2 * fe.count > fe.total ? Be("most happen near") : Be("lots happen near")
+                     2 * sr.count > sr.total ? pr("most happen near") : pr("lots happen near")
```

#### 1571. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16156` → after: `L16156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16156) · [Before (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16156)

```diff
-                     fe.x + ee
+                     sr.x + rr
```

#### 1572. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16158` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16158) · [Before (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16158)

```diff
-                     fe.z + ee
+                     sr.z + rr
```

#### 1573. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16160` → after: `L16160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16160) · [Before (L16160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16160)

```diff
-                     Be("this week")
+                     pr("this week")
```

#### 1574. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16163-L16166` → after: `L16163-L16166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16163-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16163-L16166) · [Before (L16163-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16163-L16166)

```diff
-                     function(ee, Me) {
-                       const Pe = Me > 0 ? Math.round(ee / Me * 100) : 0;
-                       return String(ee > 0 ? Math.max(1, Pe) : 0)
-                     }(fe.count, fe.total)
+                     function(rr, Lr) {
+                       const tr = Lr > 0 ? Math.round(rr / Lr * 100) : 0;
+                       return String(rr > 0 ? Math.max(1, tr) : 0)
+                     }(sr.count, sr.total)
```

#### 1575. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16169` → after: `L16169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16169) · [Before (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16169)

```diff
-                     Be("of every 100 in the past week happened at")
+                     pr("of every 100 in the past week happened at")
```

#### 1576. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16172` → after: `L16172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16172) · [Before (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16172)

```diff
-                     fe.x
+                     sr.x
```

#### 1577. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16175` → after: `L16175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16175) · [Before (L16175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16175)

```diff
-                     Be("to")
+                     pr("to")
```

#### 1578. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16178` → after: `L16178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16178) · [Before (L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16178)

```diff
-                     fe.x + ee
+                     sr.x + rr
```

#### 1579. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16180` → after: `L16180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16180) · [Before (L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16180)

```diff
-                     fe.z
+                     sr.z
```

#### 1580. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16183` → after: `L16183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16183) · [Before (L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16183)

```diff
-                     Be("to")
+                     pr("to")
```

#### 1581. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16186` → after: `L16186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16186) · [Before (L16186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16186)

```diff
-                     fe.z + ee
+                     sr.z + rr
```

#### 1582. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16188-L16190` → after: `L16188-L16190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16188-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16188-L16190) · [Before (L16188-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16188-L16190)

```diff
-                   `}}}Pe(7643);const JD=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,XD=/(\d+(?:\.\d+)?)\s?%/g,lD=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
-                     ",zD=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${qD}`,"
-                     g "),pD=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
+                   `}}}tr(7738);const Yc=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Fc=/(\d+(?:\.\d+)?)\s?%/g,ic=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
+                     ",Xc=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Ic}`,"
+                     g "),Mc=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
```

#### 1583. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16206` → after: `L16206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16206) · [Before (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16206)

```diff
-                     `]$/g,"")})),...(null!==(Me=ee.calls)&&void 0!==Me?Me:[]).flatMap((ee=>{let{strings:Me}=ee;return Me})),...(null!==(Pe=ee.messages)&&void 0!==Pe?Pe:[]).map((ee=>{let{text:Me}=ee;return Me})),...ee.playerText,...ee.events.flatMap((ee=>{let{eventType:Me,values:P … [truncated]
+                     `]$/g,"")})),...(null!==(Lr=rr.calls)&&void 0!==Lr?Lr:[]).flatMap((rr=>{let{strings:Lr}=rr;return Lr})),...(null!==(tr=rr.messages)&&void 0!==tr?tr:[]).map((rr=>{let{text:Lr}=rr;return Lr})),...rr.playerText,...rr.events.flatMap((rr=>{let{eventType:Lr,values:t … [truncated]
```

#### 1584. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16211` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16211) · [Before (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16211)

```diff
-                     }( ? ![\\w$])`).test(ee)||(0,YE.c)(ee,new RegExp(`
+                     }( ? ![\\w$])`).test(rr)||(0,IK.e)(rr,new RegExp(`
```

#### 1585. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16215` → after: `L16215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16215) · [Before (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16215)

```diff
-                     s *= ( ? ![ => ])`),YE.i).length>0||Fd(ee,Me)||new RegExp(`( ? : ^ | [{
+                     s *= ( ? ![ => ])`),IK.o).length>0||kB(rr,Lr)||new RegExp(`( ? : ^ | [{
```

#### 1586. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16221` → after: `L16221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16221) · [Before (L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16221)

```diff
-                         `,"m").test(ee)}const Eb=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Nb=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                         `,"m").test(rr)}const pl=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,sl=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1587. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16238` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16238) · [Before (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16238)

```diff
-                               const Be = [...Me.playerText, ...(null !== (Pe = Me.messages) && void 0 !== Pe ? Pe : []).map((ee => {
+                               const pr = [...Lr.playerText, ...(null !== (tr = Lr.messages) && void 0 !== tr ? tr : []).map((rr => {
```

#### 1588. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16247-L16248` → after: `L16247-L16248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16247-L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16247-L16248) · [Before (L16247-L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16247-L16248)

```diff
-                                 const ee = null !== (Ee = null !== (Ne = null !== (Qe = Fe[1]) && void 0 !== Qe ? Qe : Fe[2]) && void 0 !== Ne ? Ne : Fe[3]) && void 0 !== Ee ? Ee : Fe[4];
-                                 for (const [Me] of(0, YE.c)(ee, Eb, (0, YE.e)("\\w/:."))) {
+                                 const rr = null !== (Kr = null !== (Cr = null !== (br = kr[1]) && void 0 !== br ? br : kr[2]) && void 0 !== Cr ? Cr : kr[3]) && void 0 !== Kr ? Kr : kr[4];
+                                 for (const [Lr] of(0, IK.e)(rr, pl, (0, IK.l)("\\w/:."))) {
```

#### 1589. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16257` → after: `L16257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16257) · [Before (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16257)

```diff
-                               return `(?:${ee.split("|").map((ee=>`[${ee[0].toUpperCase()}${ee[0]}]${ee.slice(1)}`)).join("|")})`
+                               return `(?:${rr.split("|").map((rr=>`[${rr[0].toUpperCase()}${rr[0]}]${rr.slice(1)}`)).join("|")})`
```

#### 1590. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16262` → after: `L16262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16262) · [Before (L16262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16262)

```diff
-                               ib = `${kb}(?:\\s+(?:${kb}|\\d{1,3}))*`,
+                               Nl = `${Rl}(?:\\s+(?:${Rl}|\\d{1,3}))*`,
```

#### 1591. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16267-L16269` → after: `L16267-L16269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16267-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16267-L16269) · [Before (L16267-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16267-L16269)

```diff
-                               ub = new RegExp(`\\b${Ub}\\s+${Kb}the\\s+((?:(?:${Rb})\\s+){1,3}(?:[a-z]+\\s+)?(?:${db}))\\b`, "gi"),
-                               Zb = new RegExp(`\\b${Ub}\\s+${Kb}(?:(the|a|an)\\s+)?(${ib}(?:\\s+(?:${db}))?)(?![\\w'\u2019-])`, "g"),
-                               Sb = new RegExp(`\\b${gb("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${ib}(?:\\s+(?:${db}))?|(?:( … [truncated]
+                               el = new RegExp(`\\b${kl}\\s+${Sl}the\\s+((?:(?:${al})\\s+){1,3}(?:[a-z]+\\s+)?(?:${yl}))\\b`, "gi"),
+                               Zl = new RegExp(`\\b${kl}\\s+${Sl}(?:(the|a|an)\\s+)?(${Nl}(?:\\s+(?:${yl}))?)(?![\\w'\u2019-])`, "g"),
+                               vl = new RegExp(`\\b${bl("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${Nl}(?:\\s+(?:${yl}))?|(?:( … [truncated]
```

#### 1592. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16281` → after: `L16281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16281) · [Before (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16281)

```diff
-                               return (null !== (Me = null === (Pe = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ee)) || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Me ? Me : "").trim()
+                               return (null !== (Lr = null === (tr = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(rr)) || void 0 === tr ? void 0 : tr[1]) && void 0 !== Lr ? Lr : "").trim()
```

#### 1593. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16285` → after: `L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16285) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16285)

```diff
-                               return ee.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ee => "" !== ee)).map((ee => ee.length > 4 && ee.endsWith("ies") ? `${ee.slice(0,-3)}y` : ee.length > 3 && /[^s]s$/.test(ee) ? ee.slice(0, -1) : ee))
+                               return rr.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((rr => "" !== rr)).map((rr => rr.length > 4 && rr.endsWith("ies") ? `${rr.slice(0,-3)}y` : rr.length > 3 && /[^s]s$/.test(rr) ? rr.slice(0, -1) : rr))
```

#### 1594. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16289-L16290` → after: `L16289-L16290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16289-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16289-L16290) · [Before (L16289-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16289-L16290)

```diff
-                               const Pe = Me.map((ee => ee.length > 2 && /[^aeiou]y$/.test(ee) ? `${HE(ee.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ee) ? `${HE(ee.slice(0,-1))}(?:e?s|e)?` : `${HE(ee)}(?:e?s)?`)).join("[\\s_-]*");
-                               return (0, YE.c)(ee, new RegExp(`${Pe}(?![a-z\\d])`), (0, YE.e)("a-z\\d")).length > 0
+                               const tr = Lr.map((rr => rr.length > 2 && /[^aeiou]y$/.test(rr) ? `${hK(rr.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(rr) ? `${hK(rr.slice(0,-1))}(?:e?s|e)?` : `${hK(rr)}(?:e?s)?`)).join("[\\s_-]*");
+                               return (0, IK.e)(rr, new RegExp(`${tr}(?![a-z\\d])`), (0, IK.l)("a-z\\d")).length > 0
```

#### 1595. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16299` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16299) · [Before (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16299)

```diff
-                                 Ee = new RegExp(`^(?:${db})$`).test(fe) && Pe.length > 1 ? Pe.slice(0, -1) : Pe,
+                                 Kr = new RegExp(`^(?:${yl})$`).test(sr) && tr.length > 1 ? tr.slice(0, -1) : tr,
```

#### 1596. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16323` → after: `L16323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16323) · [Before (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16323)

```diff
-                               if ((null !== (Pe = ee.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Pe ? Pe : []).length >= 3 && ! function(ee) {
+                               if ((null !== (tr = rr.match(/[A-Za-z][\w'-]*/g)) && void 0 !== tr ? tr : []).length >= 3 && ! function(rr) {
```

#### 1597. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16325` → after: `L16325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16325) · [Before (L16325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16325)

```diff
-                                   const Pe = null !== (Me = ee.replace(vb, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Me ? Me : [],
+                                   const tr = null !== (Lr = rr.replace(cl, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Lr ? Lr : [],
```

#### 1598. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16332` → after: `L16332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16332) · [Before (L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16332)

```diff
-                                   if ((!/^[A-Z]/.test(Ne[0]) || nb.test(ee.slice(0, Ne.index))) && lb(Me)) fe(Me, Ne.index + Ne[0].length - Me.length, null !== (Ee = Ne[1]) && void 0 !== Ee ? Ee : null)
+                                   if ((!/^[A-Z]/.test(Cr[0]) || ll.test(rr.slice(0, Cr.index))) && il(Lr)) sr(Lr, Cr.index + Cr[0].length - Lr.length, null !== (Kr = Cr[1]) && void 0 !== Kr ? Kr : null)
```

#### 1599. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16339` → after: `L16339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16339) · [Before (L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16339)

```diff
-                               const Pe = null !== (Me = wb(ee).pop()) && void 0 !== Me ? Me : "";
+                               const tr = null !== (Lr = El(rr).pop()) && void 0 !== Lr ? Lr : "";
```

#### 1600. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16348` → after: `L16348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16348) · [Before (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16348)

```diff
-                                   Pe.push(null !== (Be = null !== (fe = Me[1]) && void 0 !== fe ? fe : Me[2]) && void 0 !== Be ? Be : Me[3])
+                                   tr.push(null !== (pr = null !== (sr = Lr[1]) && void 0 !== sr ? sr : Lr[2]) && void 0 !== pr ? pr : Lr[3])
```

#### 1601. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16354` → after: `L16354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16354) · [Before (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16354)

```diff
-                                 Pe.push(null !== (Ee = Ne[1]) && void 0 !== Ee ? Ee : Ne[2])
+                                 tr.push(null !== (Kr = Cr[1]) && void 0 !== Kr ? Kr : Cr[2])
```

#### 1602. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16386` → after: `L16386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16386) · [Before (L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16386)

```diff
-                               const Pe = null !== (Me = wb(ee).pop()) && void 0 !== Me ? Me : "";
+                               const tr = null !== (Lr = El(rr).pop()) && void 0 !== Lr ? Lr : "";
```

#### 1603. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16402-L16403` → after: `L16402-L16403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16402-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16402-L16403) · [Before (L16402-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16402-L16403)

```diff
-                                 ke = null === (Be = null === Ue ? null !== (fe = null === Ke || void 0 === Ke ? void 0 : Ke[2]) && void 0 !== fe ? fe : null === Ke || void 0 === Ke ? void 0 : Ke[3] : null !== (Ee = null !== (Ne = Ue[1]) && void 0 !== Ne ? Ne : Ue[2]) && void 0 != … [truncated]
-                                 ie = (null !== (Qe = null !== (Fe = null === Ue || void 0 === Ue ? void 0 : Ue[4]) && void 0 !== Fe ? Fe : null === Ke || void 0 === Ke ? void 0 : Ke[1]) && void 0 !== Qe ? Qe : "").toLowerCase();
+                                 yr = null === (pr = null === Rr ? null !== (sr = null === Nr || void 0 === Nr ? void 0 : Nr[2]) && void 0 !== sr ? sr : null === Nr || void 0 === Nr ? void 0 : Nr[3] : null !== (Kr = null !== (Cr = Rr[1]) && void 0 !== Cr ? Cr : Rr[2]) && void 0 != … [truncated]
+                                 qr = (null !== (br = null !== (kr = null === Rr || void 0 === Rr ? void 0 : Rr[4]) && void 0 !== kr ? kr : null === Nr || void 0 === Nr ? void 0 : Nr[1]) && void 0 !== br ? br : "").toLowerCase();
```

#### 1604. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16409` → after: `L16409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16409) · [Before (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16409)

```diff
-                                 return [...Me.names.filter((ee => (0, YE.c)(Me.gameText, new RegExp(`${HE(ee.toLowerCase())}(?![\\w$])`), (0, YE.e)("\\w$")).length > 0)), ...(null !== (me = null === Pe || void 0 === Pe ? void 0 : Pe.events) && void 0 !== me ? me : []).flatMap((ee … [truncated]
+                                 return [...Lr.names.filter((rr => (0, IK.e)(Lr.gameText, new RegExp(`${hK(rr.toLowerCase())}(?![\\w$])`), (0, IK.l)("\\w$")).length > 0)), ...(null !== (ar = null === tr || void 0 === tr ? void 0 : tr.events) && void 0 !== ar ? ar : []).flatMap((rr … [truncated]
```

#### 1605. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L16414` → after: `L16414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/106.js#L16414) · [Before (L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/106.js#L16414)

```diff
-                                 })), ...(null !== (Oe = null === Pe || void 0 === Pe ? void 0 : Pe.calls) && void 0 !== Oe ? Oe : []).flatMap((ee => {
+                                 })), ...(null !== (er = null === tr || void 0 === tr ? void 0 : tr.calls) && void 0 !== er ? er : []).flatMap((rr => {
```
