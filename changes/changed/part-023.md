# Changed — Bundle Modifications Report (Part 023 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `23 / 127` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (2793 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1199. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14679-L14682` → after: `L14774-L14777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14774-L14777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14774-L14777) · [Before (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14679-L14682)

```diff
-                 function Mv(ee) {
-                   if (ee.length < yc) return null;
-                   const Qe = ee.slice(1).reduce(((Qe, je, le) => Qe + (je - ee[le]) ** 2), 0) / (2 * (ee.length - 1)),
-                     je = ee.slice(-Jc);
+                 function eQ(tt) {
+                   if (tt.length < wI) return null;
+                   const pt = tt.slice(1).reduce(((pt, ht, Lt) => pt + (ht - tt[Lt]) ** 2), 0) / (2 * (tt.length - 1)),
+                     ht = tt.slice(-ZI);
```

#### 1200. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14684-L14686` → after: `L14779-L14781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14779-L14781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14779-L14781) · [Before (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14684-L14686)

```diff
-                     low: Math.min(...je),
-                     high: Math.max(...je),
-                     averageMargin: Ic * Math.sqrt(Qe / Jc)
+                     low: Math.min(...ht),
+                     high: Math.max(...ht),
+                     averageMargin: xI * Math.sqrt(pt / ZI)
```

#### 1201. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14690-L14691` → after: `L14785-L14786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14785-L14786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14785-L14786) · [Before (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14690-L14691)

```diff
-                 function av(ee, Qe) {
-                   return null === ee || ee <= 0 || ee * Jc < Bc ? null : null !== Qe ? {
+                 function kQ(tt, pt) {
+                   return null === tt || tt <= 0 || tt * ZI < uI ? null : null !== pt ? {
```

#### 1202. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14693` → after: `L14788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14788) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14693)

```diff
-                     days: Jc,
+                     days: ZI,
```

#### 1203. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14695-L14696` → after: `L14790-L14791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14790-L14791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14790-L14791) · [Before (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14695-L14696)

```diff
-                       low: Qe.low,
-                       high: Qe.high
+                       low: pt.low,
+                       high: pt.high
```

#### 1204. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14700` → after: `L14795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14795) · [Before (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14700)

```diff
-                     days: Math.min(Jc, Math.max(qc, Math.ceil(Bc / ee))),
+                     days: Math.min(ZI, Math.max(vI, Math.ceil(uI / tt))),
```

#### 1205. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14705-L14715` → after: `L14800-L14810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14800-L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14800-L14810) · [Before (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14705-L14715)

```diff
-                 function Rv(ee, Qe) {
-                   var je, le;
-                   const Me = (null !== ee && void 0 !== ee ? ee : "").split("\n").filter((ee => "" !== ee.trim())),
-                     ae = 1 === Me.length ? Dr(Me[0]) : null;
-                   if (null === ae || null === Qe) return null;
-                   let Re = ae.path,
-                     ne = null !== (je = Qe.get(Re)) && void 0 !== je ? je : null;
-                   if (null === ne && !Re.includes(".")) {
-                     const ee = [...Qe].filter((ee => {
-                       let [Qe] = ee;
-                       return Qe.endsWith(`.${ae.path}`)
+                 function mQ(tt, pt) {
+                   var ht, Lt;
+                   const Rt = (null !== tt && void 0 !== tt ? tt : "").split("\n").filter((tt => "" !== tt.trim())),
+                     At = 1 === Rt.length ? Ak(Rt[0]) : null;
+                   if (null === At || null === pt) return null;
+                   let bt = At.path,
+                     Ut = null !== (ht = pt.get(bt)) && void 0 !== ht ? ht : null;
+                   if (null === Ut && !bt.includes(".")) {
+                     const tt = [...pt].filter((tt => {
+                       let [pt] = tt;
+                       return pt.endsWith(`.${At.path}`)
```

#### 1206. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14717` → after: `L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14812) · [Before (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14717)

```diff
-                     Re = 1 === ee.length ? ee[0][0] : Re, ne = 1 === ee.length ? ee[0][1] : null
+                     bt = 1 === tt.length ? tt[0][0] : bt, Ut = 1 === tt.length ? tt[0][1] : null
```

#### 1207. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14719-L14722` → after: `L14814-L14817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14814-L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14814-L14817) · [Before (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14719-L14722)

```diff
-                   const Ye = null === ne ? null : null === (le = Dr(ne)) || void 0 === le ? void 0 : le.value,
-                     re = ee => ee.replace(/\s+/g, "");
-                   if (null === ne || void 0 === Ye || null === Ye || re(Ye) === re(ae.value)) return null;
-                   const oe = Re.lastIndexOf(".");
+                   const Gt = null === Ut ? null : null === (Lt = Ak(Ut)) || void 0 === Lt ? void 0 : Lt.value,
+                     et = tt => tt.replace(/\s+/g, "");
+                   if (null === Ut || void 0 === Gt || null === Gt || et(Gt) === et(At.value)) return null;
+                   const kt = bt.lastIndexOf(".");
```

#### 1208. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14724-L14725` → after: `L14819-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14819-L14820) · [Before (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14724-L14725)

```diff
-                     line: ne,
-                     inside: -1 === oe ? null : Re.slice(0, oe)
+                     line: Ut,
+                     inside: -1 === kt ? null : bt.slice(0, kt)
```

#### 1209. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14729-L14734` → after: `L14824-L14829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14824-L14829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14824-L14829) · [Before (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14729-L14734)

```diff
-                 function nv(ee) {
-                   var Qe, je;
-                   const le = null === ee ? null : null !== (Qe = null !== (je = (0, Ia.g)(ee, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Ia.o)("\\w.,"))[0]) && void 0 !== je ? je : (0, Ia.g)(ee, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
-                   return null === le ? null : {
-                     now: Number(le[1].replace(/,/g, "")),
-                     target: Number(le[2].replace(/,/g, ""))
+                 function TQ(tt) {
+                   var pt, ht;
+                   const Lt = null === tt ? null : null !== (pt = null !== (ht = (0, zA.g)(tt, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, zA.k)("\\w.,"))[0]) && void 0 !== ht ? ht : (0, zA.g)(tt, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
+                   return null === Lt ? null : {
+                     now: Number(Lt[1].replace(/,/g, "")),
+                     target: Number(Lt[2].replace(/,/g, ""))
```

#### 1210. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14738-L14739` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14833-L14834) · [Before (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14738-L14739)

```diff
-                 function Yv(ee) {
-                   return "playersStillPlaying" === ee ? "sessionDropoff" : ee
+                 function OQ(tt) {
+                   return "playersStillPlaying" === tt ? "sessionDropoff" : tt
```

#### 1211. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14742-L14744` → after: `L14837-L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14837-L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14837-L14839) · [Before (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14742-L14744)

```diff
-                 function rv(ee, Qe, je, le) {
-                   let Me = null;
-                   if (null !== Qe) Me = Yv(Qe.statKey) === Yv(je) ? nv(Qe.change) : null;
+                 function rQ(tt, pt, ht, Lt) {
+                   let Rt = null;
+                   if (null !== pt) Rt = OQ(pt.statKey) === OQ(ht) ? TQ(pt.change) : null;
```

#### 1212. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14746-L14766` → after: `L14841-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14841-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14841-L14861) · [Before (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14746-L14766)

```diff
-                     var ae;
-                     const Qe = bc(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && null !== nv(ee)));
-                     Me = null !== (ae = nv(ee.target)) && void 0 !== ae ? ae : nv(null !== Qe && void 0 !== Qe ? Qe : null)
-                   }
-                   return null === Me || ! function(ee, Qe) {
-                     return Math.abs(ee - Qe) <= (Qe >= 10 ? Math.max(.5, .01 * Qe) : .05) + 1e-9
-                   }(Me.now, le) || Me.target <= le ? null : Me.target
-                 }
- 
-                 function ov(ee, Qe, je, le) {
-                   var Me, ae, Re;
-                   const ne = function(ee, Qe) {
-                     const je = null === ee.target ? void 0 : sc(ee.target)[0];
-                     if (void 0 !== je) return je;
-                     if (null !== Qe) return Qe.statKey;
-                     const le = bc(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && sc(ee).length > 0));
- ... (5 more removed lines; see GitHub link above)
+                     var At;
+                     const pt = cI(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && null !== TQ(tt)));
+                     Rt = null !== (At = TQ(tt.target)) && void 0 !== At ? At : TQ(null !== pt && void 0 !== pt ? pt : null)
+                   }
+                   return null === Rt || ! function(tt, pt) {
+                     return Math.abs(tt - pt) <= (pt >= 10 ? Math.max(.5, .01 * pt) : .05) + 1e-9
+                   }(Rt.now, Lt) || Rt.target <= Lt ? null : Rt.target
+                 }
+ 
+                 function fQ(tt, pt, ht, Lt) {
+                   var Rt, At, bt;
+                   const Ut = function(tt, pt) {
+                     const ht = null === tt.target ? void 0 : VI(tt.target)[0];
+                     if (void 0 !== ht) return ht;
+                     if (null !== pt) return pt.statKey;
+                     const Lt = cI(tt).find((tt => /\b(check|target|aim)\b/i.test(tt) && VI(tt).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1213. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14769-L14788` → after: `L14864-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14864-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14864-L14883) · [Before (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14769-L14788)

```diff
-                         var Me, ae, Re;
-                         const ee = le.sessions;
-                         if (null === ee) return null;
-                         const je = function(ee) {
-                             var Qe;
-                             if (null === ee) return null;
-                             if (/\bfirst minute\b/i.test(ee)) return 1;
-                             const je = ee.replace(/\[\[[^\]]*\]\]/g, ""),
-                               le = null !== (Qe = (0, Ia.g)(je, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Ia.o)("\\w."))[0]) && void 0 !== Qe ? Qe : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(je);
-                             return null === le ? null : Number(le[1])
-                           }(Qe.target),
-                           ne = null === je ? function(ee, Qe) {
-                             var je;
-                             if (null === ee) return null;
-                             const le = ee => ee >= 1 && void 0 !== Qe[ee],
-                               Me = ev.exec(ee);
- ... (4 more removed lines; see GitHub link above)
+                         var Rt, At, bt;
+                         const tt = Lt.sessions;
+                         if (null === tt) return null;
+                         const ht = function(tt) {
+                             var pt;
+                             if (null === tt) return null;
+                             if (/\bfirst minute\b/i.test(tt)) return 1;
+                             const ht = tt.replace(/\[\[[^\]]*\]\]/g, ""),
+                               Lt = null !== (pt = (0, zA.g)(ht, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, zA.k)("\\w."))[0]) && void 0 !== pt ? pt : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(ht);
+                             return null === Lt ? null : Number(Lt[1])
+                           }(pt.target),
+                           Ut = null === ht ? function(tt, pt) {
+                             var ht;
+                             if (null === tt) return null;
+                             const Lt = tt => tt >= 1 && void 0 !== pt[tt],
+                               Rt = AQ.exec(tt);
+ ... (4 more added lines; see GitHub link above)
```

#### 1214. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14792-L14799` → after: `L14887-L14894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14887-L14894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14887-L14894) · [Before (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14792-L14799)

```diff
-                             for (const ne of Zc) {
-                               const Qe = ne.exec(ee);
-                               if (null !== Qe) {
-                                 const ee = jv(Qe[1]),
-                                   je = Qv.find((Qe => Qe > ee && le(Qe)));
-                                 return void 0 === je ? null : {
-                                   minutes: je,
-                                   after: ee
+                             for (const Ut of LQ) {
+                               const pt = Ut.exec(tt);
+                               if (null !== pt) {
+                                 const tt = UQ(pt[1]),
+                                   ht = bQ.find((pt => pt > tt && Lt(pt)));
+                                 return void 0 === ht ? null : {
+                                   minutes: ht,
+                                   after: tt
```

#### 1215. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14803-L14806` → after: `L14898-L14901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14898-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14898-L14901) · [Before (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14803-L14806)

```diff
-                             const ae = Dc.exec(ee),
-                               Re = null === ae ? null : jv(null !== (je = ae[1]) && void 0 !== je ? je : ae[2]);
-                             return null !== Re && le(Re) ? {
-                               minutes: Re,
+                             const At = RQ.exec(tt),
+                               bt = null === At ? null : UQ(null !== (ht = At[1]) && void 0 !== ht ? ht : At[2]);
+                             return null !== bt && Lt(bt) ? {
+                               minutes: bt,
```

#### 1216. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14809-L14814` → after: `L14904-L14909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14904-L14909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14904-L14909) · [Before (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14809-L14814)

```diff
-                           }(Qe.title, ee.percents) : null,
-                           Ye = null !== (Me = null !== je && void 0 !== je ? je : null === ne || void 0 === ne ? void 0 : ne.minutes) && void 0 !== Me ? Me : "dropoff" === (null === (ae = le.problem) || void 0 === ae ? void 0 : ae.kind) ? le.problem.minute : MQ.m,
-                           re = ee.percents[Ye],
-                           oe = lv(ee.days, le.dailyPlays);
-                         return void 0 === re || Ye < 1 || null === oe ? null : {
-                           measure: null === ne || null === ne.after ? {
+                           }(pt.title, tt.percents) : null,
+                           Gt = null !== (Rt = null !== ht && void 0 !== ht ? ht : null === Ut || void 0 === Ut ? void 0 : Ut.minutes) && void 0 !== Rt ? Rt : "dropoff" === (null === (At = Lt.problem) || void 0 === At ? void 0 : At.kind) ? Lt.problem.minute : Ap.k,
+                           et = tt.percents[Gt],
+                           kt = GQ(tt.days, Lt.dailyPlays);
+                         return void 0 === et || Gt < 1 || null === kt ? null : {
+                           measure: null === Ut || null === Ut.after ? {
```

#### 1217. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14816` → after: `L14911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14911) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14816)

```diff
-                             minutes: Ye
+                             minutes: Gt
```

#### 1218. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14819-L14820` → after: `L14914-L14915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14914-L14915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14914-L14915) · [Before (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14819-L14820)

```diff
-                             minutes: Ye,
-                             after: ne.after
+                             minutes: Gt,
+                             after: Ut.after
```

#### 1219. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14822-L14824` → after: `L14917-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14917-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14917-L14919) · [Before (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14822-L14824)

```diff
-                           now: Math.round(re),
-                           helped: xc(re, null !== (Re = ee.typicalPercents[Ye]) && void 0 !== Re ? Re : null),
-                           wait: oe
+                           now: Math.round(et),
+                           helped: JI(et, null !== (bt = tt.typicalPercents[Gt]) && void 0 !== bt ? bt : null),
+                           wait: kt
```

#### 1220. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14828-L14833` → after: `L14923-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14923-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14923-L14928) · [Before (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14828-L14833)

```diff
-                         const ee = kc(le.flowSteps, je, le.problem);
-                         if (null === ee || ee.fromPlayers < zc) return null;
-                         const Qe = function(ee, Qe, je) {
-                             const le = Math.max(Qe.fromPlayers, ...ee.filter((ee => ee.group === Qe.group)).map((ee => ee.fromPlayers)));
-                             return null === je || je <= 0 || le <= je ? {
-                               players: Qe.fromPlayers,
+                         const tt = aI(Lt.flowSteps, ht, Lt.problem);
+                         if (null === tt || tt.fromPlayers < PI) return null;
+                         const pt = function(tt, pt, ht) {
+                             const Lt = Math.max(pt.fromPlayers, ...tt.filter((tt => tt.group === pt.group)).map((tt => tt.fromPlayers)));
+                             return null === ht || ht <= 0 || Lt <= ht ? {
+                               players: pt.fromPlayers,
```

#### 1221. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14836` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14931) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14836)

```diff
-                               players: Qe.fromPlayers * je / le,
+                               players: pt.fromPlayers * ht / Lt,
```

#### 1222. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14839-L14841` → after: `L14934-L14936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14934-L14936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14934-L14936) · [Before (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14839-L14841)

```diff
-                           }(le.flowSteps, ee, le.weeklyPlayers),
-                           Me = Qe.isScaled && Qe.players < 100 ? Math.round(Qe.players) : Oc(Qe.players),
-                           ae = {
+                           }(Lt.flowSteps, tt, Lt.weeklyPlayers),
+                           Rt = pt.isScaled && pt.players < 100 ? Math.round(pt.players) : EI(pt.players),
+                           At = {
```

#### 1223. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14843-L14844` → after: `L14938-L14939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14938-L14939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14938-L14939) · [Before (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14843-L14844)

```diff
-                             days: Wc,
-                             count: Me,
+                             days: yI,
+                             count: Rt,
```

#### 1224. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14850-L14852` → after: `L14945-L14947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14945-L14947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14945-L14947) · [Before (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14850-L14852)

```diff
-                             from: ee.from,
-                             to: ee.to,
-                             isOrLater: ee.isOrLater
+                             from: tt.from,
+                             to: tt.to,
+                             isOrLater: tt.isOrLater
```

#### 1225. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14854-L14856` → after: `L14949-L14951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14949-L14951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14949-L14951) · [Before (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14854-L14856)

```diff
-                           now: Math.round(ee.share),
-                           helped: xc(ee.share, iv(le.flowSteps, ee)),
-                           wait: ae
+                           now: Math.round(tt.share),
+                           helped: JI(tt.share, iQ(Lt.flowSteps, tt)),
+                           wait: At
```

#### 1226. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14860-L14864` → after: `L14955-L14959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14955-L14959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14955-L14959) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14860-L14864)

```diff
-                         const ee = kc(le.progressSteps, je, le.problem);
-                         if (null === ee || ee.fromPlayers < zc) return null;
-                         const Qe = xc(ee.share, iv(le.progressSteps, ee)),
-                           Me = null !== le.weeklyPlayers ? 2 * le.weeklyPlayers / Wc : null === le.dailyPlays ? 1 / 0 : 2 * le.dailyPlays,
-                           ae = Oc(Math.max(Bc, Math.min(.1 * ee.fromPlayers, Me)));
+                         const tt = aI(Lt.progressSteps, ht, Lt.problem);
+                         if (null === tt || tt.fromPlayers < PI) return null;
+                         const pt = JI(tt.share, iQ(Lt.progressSteps, tt)),
+                           Rt = null !== Lt.weeklyPlayers ? 2 * Lt.weeklyPlayers / yI : null === Lt.dailyPlays ? 1 / 0 : 2 * Lt.dailyPlays,
+                           At = EI(Math.max(uI, Math.min(.1 * tt.fromPlayers, Rt)));
```

#### 1227. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14868-L14871` → after: `L14963-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14963-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14963-L14966) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14868-L14871)

```diff
-                             from: ee.from,
-                             to: ee.to,
-                             fromPlayers: ee.fromPlayers,
-                             toPlayers: ee.toPlayers
+                             from: tt.from,
+                             to: tt.to,
+                             fromPlayers: tt.fromPlayers,
+                             toPlayers: tt.toPlayers
```

#### 1228. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14873-L14875` → after: `L14968-L14970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14968-L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14968-L14970) · [Before (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14873-L14875)

```diff
-                           selection: ee.selection,
-                           now: Math.round(ee.share),
-                           helped: Qe,
+                           selection: tt.selection,
+                           now: Math.round(tt.share),
+                           helped: pt,
```

#### 1229. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14878-L14882` → after: `L14973-L14977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14973-L14977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14973-L14977) · [Before (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14878-L14882)

```diff
-                             at: ee.from,
-                             players: ee.fromPlayers + ae,
-                             more: ae,
-                             helpedAt: ee.to,
-                             helpedPlayers: Kv(ee.toPlayers, Qe, ae)
+                             at: tt.from,
+                             players: tt.fromPlayers + At,
+                             more: At,
+                             helpedAt: tt.to,
+                             helpedPlayers: KQ(tt.toPlayers, pt, At)
```

#### 1230. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14887-L14892` → after: `L14982-L14987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14982-L14987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14982-L14987) · [Before (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14887-L14892)

```diff
-                         var ne;
-                         const ee = le.playsPerDay,
-                           Qe = Mv(le.dailySeries.plays),
-                           je = av(le.dailyPlays, Qe);
-                         if (null === ee || null === je) return null;
-                         const Me = Math.max(Ec(ee.now, ee.typical, 1), ee.now + (null !== (ne = null === Qe || void 0 === Qe ? void 0 : Qe.averageMargin) && void 0 !== ne ? ne : 0));
+                         var Ut;
+                         const tt = Lt.playsPerDay,
+                           pt = eQ(Lt.dailySeries.plays),
+                           ht = kQ(Lt.dailyPlays, pt);
+                         if (null === tt || null === ht) return null;
+                         const Rt = Math.max(tQ(tt.now, tt.typical, 1), tt.now + (null !== (Ut = null === pt || void 0 === pt ? void 0 : pt.averageMargin) && void 0 !== Ut ? Ut : 0));
```

#### 1231. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14897-L14900` → after: `L14992-L14995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14992-L14995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14992-L14995) · [Before (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14897-L14900)

```diff
-                           now: Math.round(ee.now),
-                           helped: Me < 1e3 ? Math.round(Me) : Number(Me.toPrecision(3)),
-                           wait: "days" === je.kind && null !== je.swing ? {
-                             ...je,
+                           now: Math.round(tt.now),
+                           helped: Rt < 1e3 ? Math.round(Rt) : Number(Rt.toPrecision(3)),
+                           wait: "days" === ht.kind && null !== ht.swing ? {
+                             ...ht,
```

#### 1232. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14902-L14903` → after: `L14997-L14998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14997-L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L14997-L14998) · [Before (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14902-L14903)

```diff
-                               low: Xc(je.swing.low),
-                               high: Xc(je.swing.high)
+                               low: SI(ht.swing.low),
+                               high: SI(ht.swing.high)
```

#### 1233. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14905` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15000) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14905)

```diff
-                           } : je
+                           } : ht
```

#### 1234. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14909-L14914` → after: `L15004-L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15004-L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15004-L15009) · [Before (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14909-L14914)

```diff
-                         var Ye;
-                         const ee = le.averageSessionMinutes,
-                           Qe = Mv(le.dailySeries.sessionMinutes),
-                           je = av(le.dailyPlays, Qe);
-                         if (null === ee || null === je) return null;
-                         const Me = ee => Math.round(10 * ee) / 10;
+                         var Gt;
+                         const tt = Lt.averageSessionMinutes,
+                           pt = eQ(Lt.dailySeries.sessionMinutes),
+                           ht = kQ(Lt.dailyPlays, pt);
+                         if (null === tt || null === ht) return null;
+                         const Rt = tt => Math.round(10 * tt) / 10;
```

#### 1235. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14919-L14922` → after: `L15014-L15017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15014-L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15014-L15017) · [Before (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14919-L14922)

```diff
-                           now: Me(ee.now),
-                           helped: Me(Math.max(Ec(ee.now, ee.typical, .1), ee.now + (null !== (Ye = null === Qe || void 0 === Qe ? void 0 : Qe.averageMargin) && void 0 !== Ye ? Ye : 0))),
-                           wait: "days" === je.kind && null !== je.swing ? {
-                             ...je,
+                           now: Rt(tt.now),
+                           helped: Rt(Math.max(tQ(tt.now, tt.typical, .1), tt.now + (null !== (Gt = null === pt || void 0 === pt ? void 0 : pt.averageMargin) && void 0 !== Gt ? Gt : 0))),
+                           wait: "days" === ht.kind && null !== ht.swing ? {
+                             ...ht,
```

#### 1236. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14924-L14925` → after: `L15019-L15020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15019-L15020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15019-L15020) · [Before (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14924-L14925)

```diff
-                               low: Me(je.swing.low),
-                               high: Me(je.swing.high)
+                               low: Rt(ht.swing.low),
+                               high: Rt(ht.swing.high)
```

#### 1237. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14927` → after: `L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15022) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14927)

```diff
-                           } : je
+                           } : ht
```

#### 1238. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14931-L14934` → after: `L15026-L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15026-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15026-L15029) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14931-L14934)

```diff
-                         const ee = le.sessionsPerPlayer,
-                           Qe = null === ee ? null : lv(ee.days, le.dailyPlays);
-                         if (null === ee || null === Qe) return null;
-                         const je = ee => Math.round(100 * ee) / 100;
+                         const tt = Lt.sessionsPerPlayer,
+                           pt = null === tt ? null : GQ(tt.days, Lt.dailyPlays);
+                         if (null === tt || null === pt) return null;
+                         const ht = tt => Math.round(100 * tt) / 100;
```

#### 1239. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14938` → after: `L15033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15033) · [Before (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14938)

```diff
-                             days: ee.days
+                             days: tt.days
```

#### 1240. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14940-L14942` → after: `L15035-L15037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15035-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15035-L15037) · [Before (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14940-L14942)

```diff
-                           now: je(ee.now),
-                           helped: je(ee.now + Math.max(.05, null === ee.typical ? 0 : (ee.typical - ee.now) * Tc)),
-                           wait: Qe
+                           now: ht(tt.now),
+                           helped: ht(tt.now + Math.max(.05, null === tt.typical ? 0 : (tt.typical - tt.now) * FI)),
+                           wait: pt
```

#### 1241. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14948-L14952` → after: `L15043-L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15043-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15043-L15047) · [Before (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14948-L14952)

```diff
-                   }(ne, ee, [null !== (Me = ee.title) && void 0 !== Me ? Me : "", ...bc(ee), null !== (ae = ee.target) && void 0 !== ae ? ae : ""].join("\n"), Qe);
-                   if (null === Ye) return null;
-                   const re = rv(ee, je, ne, Ye.now);
-                   let oe = null === re ? Ye.helped : Math.min(Ye.helped, re);
-                   if (null !== re && re - oe < (oe - Ye.now) / 2 && (oe = re), oe <= Ye.now) return null;
+                   }(Ut, tt, [null !== (Rt = tt.title) && void 0 !== Rt ? Rt : "", ...cI(tt), null !== (At = tt.target) && void 0 !== At ? At : ""].join("\n"), pt);
+                   if (null === Gt) return null;
+                   const et = rQ(tt, ht, Ut, Gt.now);
+                   let kt = null === et ? Gt.helped : Math.min(Gt.helped, et);
+                   if (null !== et && et - kt < (kt - Gt.now) / 2 && (kt = et), kt <= Gt.now) return null;
```

#### 1242. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14954-L14958` → after: `L15049-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15049-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15049-L15053) · [Before (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14954-L14958)

```diff
-                     measure: Ke
-                   } = Ye, ie = "players" === Ye.wait.kind && "progressStep" === Ke.kind ? {
-                     ...Ye.wait,
-                     helpedPlayers: Kv(Ke.toPlayers, oe, Ye.wait.more)
-                   } : Ye.wait;
+                     measure: mt
+                   } = Gt, Tt = "players" === Gt.wait.kind && "progressStep" === mt.kind ? {
+                     ...Gt.wait,
+                     helpedPlayers: KQ(mt.toPlayers, kt, Gt.wait.more)
+                   } : Gt.wait;
```

#### 1243. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14960-L14966` → after: `L15055-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15055-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15055-L15061) · [Before (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14960-L14966)

```diff
-                     statKey: ne,
-                     ...Ye,
-                     selection: null !== (Re = Ye.selection) && void 0 !== Re ? Re : null,
-                     helped: oe,
-                     goal: re,
-                     wait: ie,
-                     undo: Rv(ee.code, le)
+                     statKey: Ut,
+                     ...Gt,
+                     selection: null !== (bt = Gt.selection) && void 0 !== bt ? bt : null,
+                     helped: kt,
+                     goal: et,
+                     wait: Tt,
+                     undo: mQ(tt.code, Lt)
```

#### 1244. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14970-L14971` → after: `L15065-L15066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15065-L15066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15065-L15066) · [Before (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14970-L14971)

```diff
-                 function Kv(ee, Qe, je) {
-                   return Math.round(ee + Qe / 100 * je)
+                 function KQ(tt, pt, ht) {
+                   return Math.round(tt + pt / 100 * ht)
```

#### 1245. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14974-L14980` → after: `L15069-L15075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15069-L15075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15069-L15075) · [Before (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14974-L14980)

```diff
-                 function iv(ee, Qe) {
-                   return function(ee) {
-                     if (0 === ee.length) return null;
-                     const Qe = [...ee].sort(((ee, Qe) => ee - Qe)),
-                       je = Math.floor(Qe.length / 2);
-                     return Qe.length % 2 === 1 ? Qe[je] : (Qe[je - 1] + Qe[je]) / 2
-                   }(ee.filter((ee => ee !== Qe && ee.group === Qe.group && !ee.isBranch && ee.fromPlayers >= zc)).map((ee => ee.share)))
+                 function iQ(tt, pt) {
+                   return function(tt) {
+                     if (0 === tt.length) return null;
+                     const pt = [...tt].sort(((tt, pt) => tt - pt)),
+                       ht = Math.floor(pt.length / 2);
+                     return pt.length % 2 === 1 ? pt[ht] : (pt[ht - 1] + pt[ht]) / 2
+                   }(tt.filter((tt => tt !== pt && tt.group === pt.group && !tt.isBranch && tt.fromPlayers >= PI)).map((tt => tt.share)))
```

#### 1246. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14983-L14984` → after: `L15078-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15078-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15078-L15079) · [Before (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14983-L14984)

```diff
-                 function Av(ee) {
-                   return ee.toLocaleString("en-US", {
+                 function qQ(tt) {
+                   return tt.toLocaleString("en-US", {
```

#### 1247. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14989-L14990` → after: `L15084-L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15084-L15085) · [Before (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14989-L14990)

```diff
-                 function wv(ee, Qe) {
-                   return 1 === ee ? Qe("last 1 minute or more") : `${Qe("last")} ${ee} ${Qe("minutes or more")}`
+                 function oQ(tt, pt) {
+                   return 1 === tt ? pt("last 1 minute or more") : `${pt("last")} ${tt} ${pt("minutes or more")}`
```

#### 1248. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14993` → after: `L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15088) · [Before (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14993)

```diff
-                 function fv(ee) {
+                 function IQ(tt) {
```

#### 1249. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14995-L14996` → after: `L15090-L15091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15090-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15090-L15091) · [Before (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L14995-L14996)

```diff
-                     stat: ee.statKey,
-                     selection: ee.selection
+                     stat: tt.statKey,
+                     selection: tt.selection
```

#### 1250. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15000` → after: `L15095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15095) · [Before (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15000)

```diff
-                 function Nv(ee, Qe) {
+                 function QQ(tt, pt) {
```

#### 1251. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15002-L15007` → after: `L15097-L15102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15097-L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15097-L15102) · [Before (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15002-L15007)

```diff
-                     measure: je,
-                     now: le,
-                     wait: Me
-                   } = ee, ae = "players" === Me.kind || 7 === Me.days ? Qe("in a week") : `${Qe("in")} ${Me.days} ${Qe("days")}`;
-                   let Re;
-                   switch (je.kind) {
+                     measure: ht,
+                     now: Lt,
+                     wait: Rt
+                   } = tt, At = "players" === Rt.kind || 7 === Rt.days ? pt("in a week") : `${pt("in")} ${Rt.days} ${pt("days")}`;
+                   let bt;
+                   switch (ht.kind) {
```

#### 1252. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15009` → after: `L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15104) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15009)

```diff
-                       Re = [`${Qe("if more than")} ${le} ${Qe("in 100")} ${Qe("sessions")} ${wv(je.minutes,Qe)}`];
+                       bt = [`${pt("if more than")} ${Lt} ${pt("in 100")} ${pt("sessions")} ${oQ(ht.minutes,pt)}`];
```

#### 1253. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15012-L15016` → after: `L15107-L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15107-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15107-L15111) · [Before (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15012-L15016)

```diff
-                       Re = [`${Qe("if more players at")} `, {
-                         code: je.from
-                       }, ` ${Qe("reach")} `, {
-                         code: je.to
-                       }, je.isOrLater ? ` ${Qe("or a later one")}` : "", ` ${Qe("than now")} (${le} ${Qe("in 100")})`];
+                       bt = [`${pt("if more players at")} `, {
+                         code: ht.from
+                       }, ` ${pt("reach")} `, {
+                         code: ht.to
+                       }, ht.isOrLater ? ` ${pt("or a later one")}` : "", ` ${pt("than now")} (${Lt} ${pt("in 100")})`];
```

#### 1254. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15019` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15114) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15019)

```diff
-                       Re = [`${Qe("if more players at")} ${je.from} ${Qe("reach")} ${je.to} ${Qe("than now")} (${le} ${Qe("in 100")})`];
+                       bt = [`${pt("if more players at")} ${ht.from} ${pt("reach")} ${ht.to} ${pt("than now")} (${Lt} ${pt("in 100")})`];
```

#### 1255. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15022` → after: `L15117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15117) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15022)

```diff
-                       Re = [Qe("if most days have more plays than now")];
+                       bt = [pt("if most days have more plays than now")];
```

#### 1256. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15025` → after: `L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15120) · [Before (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15025)

```diff
-                       Re = [`${Qe("if sessions last longer than now")} (${Av(le)} ${Qe("minutes")})`];
+                       bt = [`${pt("if sessions last longer than now")} (${qQ(Lt)} ${pt("minutes")})`];
```

#### 1257. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15028` → after: `L15123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15123) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15028)

```diff
-                       Re = [Qe("if players come back more often than now")]
+                       bt = [pt("if players come back more often than now")]
```

#### 1258. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15030` → after: `L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15125) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15030)

```diff
-                   return [`${Qe("Check")} `, fv(ee), ` ${ae}: `, ...Re, `, ${Qe("it helped")}.`]
+                   return [`${pt("Check")} `, IQ(tt), ` ${At}: `, ...bt, `, ${pt("it helped")}.`]
```

#### 1259. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15032` → after: `L15127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15127) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15032)

```diff
-                 const Pv = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, mv = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, pv = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
+                 const YQ = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, BQ = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, DQ = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
```

#### 1260. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15034-L15035` → after: `L15129-L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15129-L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15129-L15130) · [Before (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15034-L15035)

```diff
-                 function cv(ee) {
-                   return Pv.test(ee) || mv.test(ee) && !pv.test(ee)
+                 function MQ(tt) {
+                   return YQ.test(tt) || BQ.test(tt) && !DQ.test(tt)
```

#### 1261. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15038-L15049` → after: `L15133-L15144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15133-L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15133-L15144) · [Before (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15038-L15049)

```diff
-                 function vv(ee) {
-                   let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-                   const je = ee.steps.filter((ee => cv(ee.text))),
-                     le = new Set(Qe ? je.slice(1) : je);
-                   if (0 === le.size) return ee;
-                   const Me = ee => !le.has(ee),
-                     ae = ee.blocks.flatMap((ee => {
-                       if ("list" !== ee.kind) return [ee];
-                       const Qe = ee.items.filter(Me);
-                       return 0 === Qe.length ? [] : [{
-                         ...ee,
-                         items: Qe
+                 function CQ(tt) {
+                   let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+                   const ht = tt.steps.filter((tt => MQ(tt.text))),
+                     Lt = new Set(pt ? ht.slice(1) : ht);
+                   if (0 === Lt.size) return tt;
+                   const Rt = tt => !Lt.has(tt),
+                     At = tt.blocks.flatMap((tt => {
+                       if ("list" !== tt.kind) return [tt];
+                       const pt = tt.items.filter(Rt);
+                       return 0 === pt.length ? [] : [{
+                         ...tt,
+                         items: pt
```

#### 1262. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15053-L15055` → after: `L15148-L15150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15148-L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15148-L15150) · [Before (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15053-L15055)

```diff
-                     ...ee,
-                     blocks: ae,
-                     steps: ee.steps.filter(Me)
+                     ...tt,
+                     blocks: At,
+                     steps: tt.steps.filter(Rt)
```

#### 1263. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15058` → after: `L15153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15153) · [Before (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15058)

```diff
-                 const Sv = UK, hv = 10, Gv = 3, Fv = 8, gv = /tutorial|onboarding/i, tv = /event|flow|heatmap|order players/i, Bv = .15, zv = .1, Lv = 3, Tv = .25, Uv = .1, qv = 2, Jv = 3, Wv = .7, Cv = 5;
+                 const jQ = nm, lQ = 10, XQ = 3, sQ = 8, dQ = /tutorial|onboarding/i, WQ = /event|flow|heatmap|order players/i, uQ = .15, PQ = .1, gQ = 3, FQ = .25, nQ = .1, vQ = 2, ZQ = 3, yQ = .7, NQ = 5;
```

#### 1264. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15060-L15061` → after: `L15155-L15156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15155-L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15155-L15156) · [Before (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15060-L15061)

```diff
-                 function yv(ee, Qe) {
-                   return "" === Qe ? ee : /^-?\d+$/.test(Qe) ? `${ee} ${Qe}` : /\d/.test(Qe) ? Qe : `${ee}: ${Qe}`
+                 function wQ(tt, pt) {
+                   return "" === pt ? tt : /^-?\d+$/.test(pt) ? `${tt} ${pt}` : /\d/.test(pt) ? pt : `${tt}: ${pt}`
```

#### 1265. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15064-L15067` → after: `L15159-L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15159-L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15159-L15162) · [Before (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15064-L15067)

```diff
-                 function Iv(ee) {
-                   const Qe = eK(ee),
-                     je = Qe.lastIndexOf(": ");
-                   return -1 === je ? Qe : yv(Qe.slice(0, je), Qe.slice(je + 2))
+                 function xQ(tt) {
+                   const pt = Am(tt),
+                     ht = pt.lastIndexOf(": ");
+                   return -1 === ht ? pt : wQ(pt.slice(0, ht), pt.slice(ht + 2))
```

#### 1266. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15070-L15079` → after: `L15165-L15174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15165-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15165-L15174) · [Before (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15070-L15079)

```diff
-                 function Hv(ee, Qe, je) {
-                   var le, Me;
-                   const ae = ff(Qe.flow, Qe.progressions, null, null, je),
-                     Re = null !== (le = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== le ? le : 0;
-                   if ("flowStep" === (null === ae || void 0 === ae ? void 0 : ae.kind)) {
-                     const ee = Qe.flow,
-                       je = Math.max(0, ...ee.steps.map((ee => ee.fromPlayers))),
-                       le = ee.steps.filter((ee => {
-                         var Qe, le;
-                         return ee.isChain && ee.fromPlayers >= (null !== (Qe = null === (le = ee.start) || void 0 === le ? void 0 : le.players) && void 0 !== Qe ? Qe : je) * zv
+                 function HQ(tt, pt, ht) {
+                   var Lt, Rt;
+                   const At = qf(pt.flow, pt.progressions, null, null, ht),
+                     bt = null !== (Lt = null === (Rt = tt.stats) || void 0 === Rt ? void 0 : Rt.rankingWindow.uniquePlayers) && void 0 !== Lt ? Lt : 0;
+                   if ("flowStep" === (null === At || void 0 === At ? void 0 : At.kind)) {
+                     const tt = pt.flow,
+                       ht = Math.max(0, ...tt.steps.map((tt => tt.fromPlayers))),
+                       Lt = tt.steps.filter((tt => {
+                         var pt, Lt;
+                         return tt.isChain && tt.fromPlayers >= (null !== (pt = null === (Lt = tt.start) || void 0 === Lt ? void 0 : Lt.players) && void 0 !== pt ? pt : ht) * PQ
```

#### 1267. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15081` → after: `L15176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15176) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15081)

```diff
-                       Me = (ee, Qe) => {
+                       Rt = (tt, pt) => {
```

#### 1268. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15083-L15087` → after: `L15178-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15178-L15182) · [Before (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15083-L15087)

```diff
-                           from: Iv(ee.from),
-                           to: Iv(ee.to),
-                           isOrLater: ee.isOrLater,
-                           fromPlayers: ee.fromPlayers,
-                           lost: ee.lost,
+                           from: xQ(tt.from),
+                           to: xQ(tt.to),
+                           isOrLater: tt.isOrLater,
+                           fromPlayers: tt.fromPlayers,
+                           lost: tt.lost,
```

#### 1269. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15091-L15093` → after: `L15186-L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15186-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15186-L15188) · [Before (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15091-L15093)

```diff
-                           share: ee.share,
-                           players: (je = ee.fromPlayers, Re > 0 ? Math.min(je, Re) : je),
-                           later: Qe
+                           share: tt.share,
+                           players: (ht = tt.fromPlayers, bt > 0 ? Math.min(ht, bt) : ht),
+                           later: pt
```

#### 1270. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15095` → after: `L15190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15190) · [Before (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15095)

```diff
-                         var je
+                         var ht
```

#### 1271. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15097-L15104` → after: `L15192-L15199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15192-L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15192-L15199) · [Before (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15097-L15104)

```diff
-                       ne = [ae.step, ae.mostLost, ee.lowestShare].filter((ee => null !== ee && le.includes(ee)));
-                     return [...new Set(ne)].map((Qe => {
-                       const je = function(ee, Qe) {
-                           const je = new Set([Qe]),
-                             le = [Qe];
-                           for (; le.length > 0;) {
-                             const Qe = le.shift();
-                             for (const Me of ee) Me.from !== Qe || je.has(Me.to) || (je.add(Me.to), le.push(Me.to))
+                       Ut = [At.step, At.mostLost, tt.lowestShare].filter((tt => null !== tt && Lt.includes(tt)));
+                     return [...new Set(Ut)].map((pt => {
+                       const ht = function(tt, pt) {
+                           const ht = new Set([pt]),
+                             Lt = [pt];
+                           for (; Lt.length > 0;) {
+                             const pt = Lt.shift();
+                             for (const Rt of tt) Rt.from !== pt || ht.has(Rt.to) || (ht.add(Rt.to), Lt.push(Rt.to))
```

#### 1272. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15106-L15109` → after: `L15201-L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15201-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15201-L15204) · [Before (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15106-L15109)

```diff
-                           return je
-                         }(ee.steps, Qe.to),
-                         ae = le.filter((ee => ee !== Qe && je.has(ee.from)));
-                       return Me(Qe, ae.map((ee => Me(ee, []))))
+                           return ht
+                         }(tt.steps, pt.to),
+                         At = Lt.filter((tt => tt !== pt && ht.has(tt.from)));
+                       return Rt(pt, At.map((tt => Rt(tt, []))))
```

#### 1273. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15112` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15207) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15112)

```diff
-                   if ("progressStep" === (null === ae || void 0 === ae ? void 0 : ae.kind)) {
+                   if ("progressStep" === (null === At || void 0 === At ? void 0 : At.kind)) {
```

#### 1274. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15114-L15120` → after: `L15209-L15215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15209-L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15209-L15215) · [Before (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15114-L15120)

```diff
-                       progression: ee
-                     } = ae, Qe = ee.values[0].players, je = ee.steps.filter((ee => ee.from.players >= Qe * zv)), le = (je, le) => ({
-                       from: yv(ee.eventType, je.from.value),
-                       to: yv(ee.eventType, je.to.value),
-                       isOrLater: je.reached > je.to.players,
-                       fromPlayers: je.from.players,
-                       lost: je.lost,
+                       progression: tt
+                     } = At, pt = tt.values[0].players, ht = tt.steps.filter((tt => tt.from.players >= pt * PQ)), Lt = (ht, Lt) => ({
+                       from: wQ(tt.eventType, ht.from.value),
+                       to: wQ(tt.eventType, ht.to.value),
+                       isOrLater: ht.reached > ht.to.players,
+                       fromPlayers: ht.from.players,
+                       lost: ht.lost,
```

#### 1275. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15124-L15125` → after: `L15219-L15220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15219-L15220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15219-L15220) · [Before (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15124-L15125)

```diff
-                         gameCategory: ee.gameCategory,
-                         eventType: ee.eventType,
+                         gameCategory: tt.gameCategory,
+                         eventType: tt.eventType,
```

#### 1276. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15128-L15132` → after: `L15223-L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15223-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15223-L15227) · [Before (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15128-L15132)

```diff
-                       share: je.share,
-                       players: je.from.players * Math.min(1, Qe > 0 && Re > 0 ? Re / Qe : 1),
-                       later: le
-                     }), Me = [ae.step, ae.mostLost, ee.lowestShare].filter((ee => null !== ee && je.includes(ee)));
-                     return [...new Set(Me)].map((ee => le(ee, je.slice(je.indexOf(ee) + 1).map((ee => le(ee, []))))))
+                       share: ht.share,
+                       players: ht.from.players * Math.min(1, pt > 0 && bt > 0 ? bt / pt : 1),
+                       later: Lt
+                     }), Rt = [At.step, At.mostLost, tt.lowestShare].filter((tt => null !== tt && ht.includes(tt)));
+                     return [...new Set(Rt)].map((tt => Lt(tt, ht.slice(ht.indexOf(tt) + 1).map((tt => Lt(tt, []))))))
```

#### 1277. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15137-L15154` → after: `L15232-L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15232-L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15232-L15249) · [Before (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15137-L15154)

```diff
-                 function sv(ee, Qe) {
-                   const je = eK(ee);
-                   return je.startsWith(`${Qe}: `) ? je.slice(Qe.length + 2) : null
-                 }
- 
-                 function bv(ee, Qe) {
-                   var je, le;
-                   const Me = function(ee) {
-                     var Qe, je, le, Me;
-                     const ae = null !== (Qe = null === (je = ee.playerTotals) || void 0 === je ? void 0 : je.playerTotals) && void 0 !== Qe ? Qe : {},
-                       Re = null !== (le = null === (Me = ee.flow) || void 0 === Me ? void 0 : Me.edges) && void 0 !== le ? le : [];
-                     let ne = null;
-                     return jK(ae, ((Qe, je, le) => {
-                       var Me;
-                       const ae = null === (Me = ee.worldCode) || void 0 === Me ? void 0 : Me.events.find((ee => ee.isLiteralType && ee.eventType === je));
-                       if (!gv.test(je) || void 0 === ae || null !== ae.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function VQ(tt, pt) {
+                   const ht = Am(tt);
+                   return ht.startsWith(`${pt}: `) ? ht.slice(pt.length + 2) : null
+                 }
+ 
+                 function cQ(tt, pt) {
+                   var ht, Lt;
+                   const Rt = function(tt) {
+                     var pt, ht, Lt, Rt;
+                     const At = null !== (pt = null === (ht = tt.playerTotals) || void 0 === ht ? void 0 : ht.playerTotals) && void 0 !== pt ? pt : {},
+                       bt = null !== (Lt = null === (Rt = tt.flow) || void 0 === Rt ? void 0 : Rt.edges) && void 0 !== Lt ? Lt : [];
+                     let Ut = null;
+                     return Um(At, ((pt, ht, Lt) => {
+                       var Rt;
+                       const At = null === (Rt = tt.worldCode) || void 0 === Rt ? void 0 : Rt.events.find((tt => tt.isLiteralType && tt.eventType === ht));
+                       if (!dQ.test(ht) || void 0 === At || null !== At.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1278. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15156-L15157` → after: `L15251-L15252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15251-L15252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15251-L15252) · [Before (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15156-L15157)

```diff
-                             value: Qe,
-                             players: je
+                             value: pt,
+                             players: ht
```

#### 1279. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15159-L15160` → after: `L15254-L15255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15254-L15255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15254-L15255) · [Before (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15159-L15160)

```diff
-                         })).sort(((ee, Qe) => Qe.players - ee.players)),
-                         re = new Map(Ye.map(((ee, Qe) => {
+                         })).sort(((tt, pt) => pt.players - tt.players)),
+                         et = new Map(Gt.map(((tt, pt) => {
```

#### 1280. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15162-L15164` → after: `L15257-L15259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15257-L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15257-L15259) · [Before (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15162-L15164)

```diff
-                             value: je
-                           } = ee;
-                           return [je, Qe]
+                             value: ht
+                           } = tt;
+                           return [ht, pt]
```

#### 1281. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15166` → after: `L15261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15261) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15166)

```diff
-                         oe = Ye.every((ee => {
+                         kt = Gt.every((tt => {
```

#### 1282. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15168-L15170` → after: `L15263-L15265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15263-L15265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15263-L15265) · [Before (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15168-L15170)

```diff
-                             value: Qe
-                           } = ee;
-                           return ae.values.includes(Qe)
+                             value: pt
+                           } = tt;
+                           return At.values.includes(pt)
```

#### 1283. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15172` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15267) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15172)

```diff
-                         Ke = Ye.slice(1).every(((ee, Qe) => {
+                         mt = Gt.slice(1).every(((tt, pt) => {
```

#### 1284. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15174-L15176` → after: `L15269-L15271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15269-L15271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15269-L15271) · [Before (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15174-L15176)

```diff
-                             players: je
-                           } = ee;
-                           return je < Ye[Qe].players
+                             players: ht
+                           } = tt;
+                           return ht < Gt[pt].players
```

#### 1285. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15178-L15182` → after: `L15273-L15277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15273-L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15273-L15277) · [Before (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15178-L15182)

```diff
-                         ie = Re.some((ee => {
-                           var Qe, le;
-                           const Me = re.get(null !== (Qe = sv(ee.from, je)) && void 0 !== Qe ? Qe : ""),
-                             ae = re.get(null !== (le = sv(ee.to, je)) && void 0 !== le ? le : "");
-                           return void 0 !== Me && void 0 !== ae && Me > ae
+                         Tt = bt.some((tt => {
+                           var pt, Lt;
+                           const Rt = et.get(null !== (pt = VQ(tt.from, ht)) && void 0 !== pt ? pt : ""),
+                             At = et.get(null !== (Lt = VQ(tt.to, ht)) && void 0 !== Lt ? Lt : "");
+                           return void 0 !== Rt && void 0 !== At && Rt > At
```

#### 1286. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15184-L15188` → after: `L15279-L15283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15279-L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15279-L15283) · [Before (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15184-L15188)

```diff
-                         Ae = null === ne || Ye[0].players > ne.values[0].players;
-                       Ye.length >= Gv && oe && Ke && !ie && Ae && (ne = {
-                         gameCategory: Qe,
-                         eventType: je,
-                         values: Ye
+                         Ot = null === Ut || Gt[0].players > Ut.values[0].players;
+                       Gt.length >= XQ && kt && mt && !Tt && Ot && (Ut = {
+                         gameCategory: pt,
+                         eventType: ht,
+                         values: Gt
```

#### 1287. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15190-L15193` → after: `L15285-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15285-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15285-L15288) · [Before (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15190-L15193)

```diff
-                     })), ne
-                   }(ee);
-                   if (null === Me) return [];
-                   const ae = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0,
+                     })), Ut
+                   }(tt);
+                   if (null === Rt) return [];
+                   const At = null !== (ht = null === (Lt = tt.stats) || void 0 === Lt ? void 0 : Lt.rankingWindow.uniquePlayers) && void 0 !== ht ? ht : 0,
```

#### 1288. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15195-L15201` → after: `L15290-L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15290-L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15290-L15296) · [Before (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15195-L15201)

```diff
-                       values: Re,
-                       eventType: ne
-                     } = Me,
-                     Ye = Re[0].players,
-                     re = {
-                       gameCategory: Me.gameCategory,
-                       eventType: ne,
+                       values: bt,
+                       eventType: Ut
+                     } = Rt,
+                     Gt = bt[0].players,
+                     et = {
+                       gameCategory: Rt.gameCategory,
+                       eventType: Ut,
```

#### 1289. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15204-L15209` → after: `L15299-L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15299-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15299-L15304) · [Before (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15204-L15209)

```diff
-                     oe = Re.slice(1).flatMap(((ee, je) => {
-                       const le = Re[je];
-                       return le.players >= Qe && le.players >= Ye * zv ? [{
-                         from: le,
-                         to: ee,
-                         lost: le.players - ee.players
+                     kt = bt.slice(1).flatMap(((tt, ht) => {
+                       const Lt = bt[ht];
+                       return Lt.players >= pt && Lt.players >= Gt * PQ ? [{
+                         from: Lt,
+                         to: tt,
+                         lost: Lt.players - tt.players
```

#### 1290. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15212-L15214` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15307-L15309) · [Before (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15212-L15214)

```diff
-                     Ke = (ee, Qe) => ({
-                       from: ee.from.value,
-                       to: ee.to.value,
+                     mt = (tt, pt) => ({
+                       from: tt.from.value,
+                       to: tt.to.value,
```

#### 1291. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15216-L15217` → after: `L15311-L15312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15311-L15312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15311-L15312) · [Before (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15216-L15217)

```diff
-                       fromPlayers: ee.from.players,
-                       lost: ee.lost,
+                       fromPlayers: tt.from.players,
+                       lost: tt.lost,
```

#### 1292. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15220-L15224` → after: `L15315-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15315-L15319) · [Before (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15220-L15224)

```diff
-                       selection: re,
-                       group: ne,
-                       share: ee.to.players / ee.from.players,
-                       players: ee.from.players * Math.min(1, Ye > 0 && ae > 0 ? ae / Ye : 1),
-                       later: Qe
+                       selection: et,
+                       group: Ut,
+                       share: tt.to.players / tt.from.players,
+                       players: tt.from.players * Math.min(1, Gt > 0 && At > 0 ? At / Gt : 1),
+                       later: pt
```

#### 1293. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15226-L15231` → after: `L15321-L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15321-L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15321-L15326) · [Before (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15226-L15231)

```diff
-                     ie = [...oe].sort(((ee, Qe) => Qe.lost - ee.lost))[0],
-                     Ae = [...oe].sort(((ee, Qe) => ee.to.players / ee.from.players - Qe.to.players / Qe.from.players))[0];
-                   return [...new Set([ie, Ae])].flatMap((ee => {
-                     if (void 0 === ee) return [];
-                     const Qe = oe.slice(oe.indexOf(ee) + 1).map((ee => Ke(ee, [])));
-                     return [Ke(ee, Qe)]
+                     Tt = [...kt].sort(((tt, pt) => pt.lost - tt.lost))[0],
+                     Ot = [...kt].sort(((tt, pt) => tt.to.players / tt.from.players - pt.to.players / pt.from.players))[0];
+                   return [...new Set([Tt, Ot])].flatMap((tt => {
+                     if (void 0 === tt) return [];
+                     const pt = kt.slice(kt.indexOf(tt) + 1).map((tt => mt(tt, [])));
+                     return [mt(tt, pt)]
```

#### 1294. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15235` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15330) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15235)

```diff
-                 function dv(ee, Qe) {
+                 function zQ(tt, pt) {
```

#### 1295. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15237-L15243` → after: `L15332-L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15332-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15332-L15338) · [Before (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15237-L15243)

```diff
-                     share: je,
-                     players: le,
-                     later: Me,
-                     ...ae
-                   } = ee, Re = 1 - je - Bv;
-                   return Re > 0 && le >= Qe && ae.fromPlayers >= Qe ? {
-                     ...ae,
+                     share: ht,
+                     players: Lt,
+                     later: Rt,
+                     ...At
+                   } = tt, bt = 1 - ht - uQ;
+                   return bt > 0 && Lt >= pt && At.fromPlayers >= pt ? {
+                     ...At,
```

#### 1296. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15245` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15340) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15245)

```diff
-                     score: Re * le
+                     score: bt * Lt
```

#### 1297. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15249-L15254` → after: `L15344-L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15344-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15344-L15349) · [Before (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15249-L15254)

```diff
-                 function kv(ee, Qe, je, le, Me, ae) {
-                   if (je.length < Gv || je[0].players < le) return null;
-                   const Re = je.slice(1).flatMap(((ee, Qe) => {
-                     const ae = je[Qe],
-                       Re = Me > 0 ? Math.min(ae.players, Me) : ae.players;
-                     return ae.players >= le ? [(1 - Math.min(1, ee.players / ae.players) - Bv) * Re] : []
+                 function aQ(tt, pt, ht, Lt, Rt, At) {
+                   if (ht.length < XQ || ht[0].players < Lt) return null;
+                   const bt = ht.slice(1).flatMap(((tt, pt) => {
+                     const At = ht[pt],
+                       bt = Rt > 0 ? Math.min(At.players, Rt) : At.players;
+                     return At.players >= Lt ? [(1 - Math.min(1, tt.players / At.players) - uQ) * bt] : []
```

#### 1298. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15258-L15275` → after: `L15353-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15353-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15353-L15370) · [Before (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15258-L15275)

```diff
-                     eventType: ee,
-                     order: Qe,
-                     values: je.slice(0, Fv),
-                     hasMore: je.length > Fv,
-                     selection: ae,
-                     score: Math.max(0, ...Re)
-                   }
-                 }
- 
-                 function Ov(ee, Qe, je) {
-                   var le, Me, ae, Re;
-                   const ne = null !== (le = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== le ? le : 0,
-                     Ye = null !== (ae = null === (Re = Qe.dropoff) || void 0 === Re ? void 0 : Re.mostAboveMedian) && void 0 !== ae ? ae : null;
-                   if (null === Ye || ne < je) return null;
-                   const re = jf(Ye);
-                   if (null === re.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: tt,
+                     order: pt,
+                     values: ht.slice(0, sQ),
+                     hasMore: ht.length > sQ,
+                     selection: At,
+                     score: Math.max(0, ...bt)
+                   }
+                 }
+ 
+                 function EQ(tt, pt, ht) {
+                   var Lt, Rt, At, bt;
+                   const Ut = null !== (Lt = null === (Rt = tt.stats) || void 0 === Rt ? void 0 : Rt.rankingWindow.uniquePlayers) && void 0 !== Lt ? Lt : 0,
+                     Gt = null !== (At = null === (bt = pt.dropoff) || void 0 === bt ? void 0 : bt.mostAboveMedian) && void 0 !== At ? At : null;
+                   if (null === Gt || Ut < ht) return null;
+                   const et = Af(Gt);
+                   if (null === et.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1299. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15277-L15280` → after: `L15372-L15375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15372-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15372-L15375) · [Before (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15277-L15280)

```diff
-                     minute: re.minute,
-                     ended: re.endedPercent,
-                     typicalEnded: re.medianEndedPercent,
-                     score: oe / 100 * ne
+                     minute: et.minute,
+                     ended: et.endedPercent,
+                     typicalEnded: et.medianEndedPercent,
+                     score: kt / 100 * Ut
```

#### 1300. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15284-L15285` → after: `L15379-L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15379-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15379-L15380) · [Before (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15284-L15285)

```diff
-                 function Xv(ee, Qe) {
-                   const je = 1 === ee.events.filter((ee => ee.eventType === Qe.eventType)).length;
+                 function SQ(tt, pt) {
+                   const ht = 1 === tt.events.filter((tt => tt.eventType === pt.eventType)).length;
```

#### 1301. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15287-L15289` → after: `L15382-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15382-L15384) · [Before (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15287-L15289)

```diff
-                     gameCategory: ee.gameCategoryId,
-                     eventType: Qe.eventType,
-                     eventValue: je ? null : Qe.eventValue
+                     gameCategory: tt.gameCategoryId,
+                     eventType: pt.eventType,
+                     eventValue: ht ? null : pt.eventValue
```

#### 1302. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15293-L15297` → after: `L15388-L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15388-L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15388-L15392) · [Before (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15293-L15297)

```diff
-                 function xv(ee, Qe) {
-                   var je, le;
-                   const Me = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0,
-                     ae = [...ee.heatmaps].sort(((ee, Qe) => Qe.players.totalCount - ee.players.totalCount))[0];
-                   if (void 0 === ae || Me < Qe) return null;
+                 function JQ(tt, pt) {
+                   var ht, Lt;
+                   const Rt = null !== (ht = null === (Lt = tt.stats) || void 0 === Lt ? void 0 : Lt.rankingWindow.uniquePlayers) && void 0 !== ht ? ht : 0,
+                     At = [...tt.heatmaps].sort(((tt, pt) => pt.players.totalCount - tt.players.totalCount))[0];
+                   if (void 0 === At || Rt < pt) return null;
```

#### 1303. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15299-L15306` → after: `L15394-L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15394-L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15394-L15401) · [Before (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15299-L15306)

```diff
-                     areas: Re,
-                     total: ne
-                   } = hN(ae.players), Ye = Re[0];
-                   if (void 0 === Ye || ne <= 0 || Ye.count / ne < Tv) return null;
-                   const re = ee => ({
-                       x: ee.x,
-                       z: ee.z,
-                       y: ee.busiestY
+                     areas: bt,
+                     total: Ut
+                   } = CK(At.players), Gt = bt[0];
+                   if (void 0 === Gt || Ut <= 0 || Gt.count / Ut < FQ) return null;
+                   const et = tt => ({
+                       x: tt.x,
+                       z: tt.z,
+                       y: tt.busiestY
```

#### 1304. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15308` → after: `L15403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15403) · [Before (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15308)

```diff
-                     oe = Ye.count / ne;
+                     kt = Gt.count / Ut;
```

#### 1305. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15311-L15316` → after: `L15406-L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15406-L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15406-L15411) · [Before (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15311-L15316)

```diff
-                     category: ae.gameCategoryId,
-                     square: re(Ye),
-                     share: oe,
-                     next: Re.slice(1, 1 + qv).filter((ee => ee.count / ne >= Uv)).map((ee => ({
-                       square: re(ee),
-                       share: ee.count / ne
+                     category: At.gameCategoryId,
+                     square: et(Gt),
+                     share: kt,
+                     next: bt.slice(1, 1 + vQ).filter((tt => tt.count / Ut >= nQ)).map((tt => ({
+                       square: et(tt),
+                       share: tt.count / Ut
```

#### 1306. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15319` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15414) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15319)

```diff
-                       gameCategory: ae.gameCategoryId,
+                       gameCategory: At.gameCategoryId,
```

#### 1307. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15323-L15338` → after: `L15418-L15433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15418-L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15418-L15433) · [Before (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15323-L15338)

```diff
-                     score: (oe - Tv) * Me
-                   }
-                 }
-                 const Ev = /^(?:checkpoint|wave|island|zone|level)s?$/, Vv = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function uv(ee, Qe) {
-                   var je, le, Me, ae;
-                   if (! function(ee) {
-                       var Qe, je, le, Me;
-                       const ae = ee.worldCode;
-                       return [...(null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.functions) && void 0 !== Qe ? Qe : []).map((ee => ee.name)), ...(null !== (je = null === ae || void 0 === ae ? void 0 : ae.constants) && void 0 !== je ? je : []).map((ee => ee.name)), ...( … [truncated]
-                     }(ee)) return null;
-                   const Re = ee.heatmaps.some((ee => ee.players.totalCount > 0 || ee.events.some((ee => ee.heatmap.totalCount > 0)))),
-                     ne = ee.missing.some((ee => tv.test(ee)));
-                   if ((null !== (je = null === (le = ee.flow) || void 0 === le ? void 0 : le.edges.length) && void 0 !== je ? je : 0) > 0 || Qe.progressions.length > 0 || Re || ne) return null;
-                   const Ye = Object.values(null !== (Me = null === (ae = ee.playerTotals) || void 0 === ae ? void 0 : ae.playerTotals) && void 0 !== Me ? Me : {}).flatMap((ee => Object.keys(ee)));
+                     score: (kt - FQ) * Rt
+                   }
+                 }
+                 const tY = /^(?:checkpoint|wave|island|zone|level)s?$/, pY = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function hY(tt, pt) {
+                   var ht, Lt, Rt, At;
+                   if (! function(tt) {
+                       var pt, ht, Lt, Rt;
+                       const At = tt.worldCode;
+                       return [...(null !== (pt = null === At || void 0 === At ? void 0 : At.functions) && void 0 !== pt ? pt : []).map((tt => tt.name)), ...(null !== (ht = null === At || void 0 === At ? void 0 : At.constants) && void 0 !== ht ? ht : []).map((tt => tt.name)), ...( … [truncated]
+                     }(tt)) return null;
+                   const bt = tt.heatmaps.some((tt => tt.players.totalCount > 0 || tt.events.some((tt => tt.heatmap.totalCount > 0)))),
+                     Ut = tt.missing.some((tt => WQ.test(tt)));
+                   if ((null !== (ht = null === (Lt = tt.flow) || void 0 === Lt ? void 0 : Lt.edges.length) && void 0 !== ht ? ht : 0) > 0 || pt.progressions.length > 0 || bt || Ut) return null;
+                   const Gt = Object.values(null !== (Rt = null === (At = tt.playerTotals) || void 0 === At ? void 0 : At.playerTotals) && void 0 !== Rt ? Rt : {}).flatMap((tt => Object.keys(tt)));
```

#### 1308. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15341` → after: `L15436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15436) · [Before (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15341)

```diff
-                     line: Ww(ee.worldCode, Ye),
+                     line: vr(tt.worldCode, Gt),
```

#### 1309. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15346-L15359` → after: `L15441-L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15441-L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15441-L15454) · [Before (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15346-L15359)

```diff
-                 function Zv(ee) {
-                   var Qe, je, le, Me;
-                   const ae = iN(ee),
-                     Re = null !== (Qe = null === (je = ee.stats) || void 0 === je ? void 0 : je.rankingWindow.uniquePlayers) && void 0 !== Qe ? Qe : 0,
-                     ne = Re >= hv && Re < Sv,
-                     Ye = ne ? hv : Sv,
-                     re = function(ee, Qe) {
-                       return ee.flatMap((ee => {
-                         const je = dv(ee, Qe);
-                         if (null === je) return [];
-                         const le = ee.later.map((ee => dv(ee, Qe))).filter((ee => null !== ee && ee.lost >= je.lost * Wv)).sort(((ee, Qe) => Qe.lost - ee.lost))[0];
-                         return [void 0 === le ? je : {
-                           ...je,
-                           next: le
+                 function LY(tt) {
+                   var pt, ht, Lt, Rt;
+                   const At = fK(tt),
+                     bt = null !== (pt = null === (ht = tt.stats) || void 0 === ht ? void 0 : ht.rankingWindow.uniquePlayers) && void 0 !== pt ? pt : 0,
+                     Ut = bt >= lQ && bt < jQ,
+                     Gt = Ut ? lQ : jQ,
+                     et = function(tt, pt) {
+                       return tt.flatMap((tt => {
+                         const ht = zQ(tt, pt);
+                         if (null === ht) return [];
+                         const Lt = tt.later.map((tt => zQ(tt, pt))).filter((tt => null !== tt && tt.lost >= ht.lost * yQ)).sort(((tt, pt) => pt.lost - tt.lost))[0];
+                         return [void 0 === Lt ? ht : {
+                           ...ht,
+                           next: Lt
```

#### 1310. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15361-L15366` → after: `L15456-L15461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15456-L15461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15456-L15461) · [Before (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15361-L15366)

```diff
-                       })).sort(((ee, Qe) => Qe.score - ee.score)).slice(0, Jv)
-                     }([...Hv(ee, ae, Ye), ...bv(ee, Ye)], Ye),
-                     oe = null !== (le = ne ? function(ee, Qe, je) {
-                       var le, Me;
-                       const ae = Qf(null !== (le = null === (Me = ee.playerTotals) || void 0 === Me ? void 0 : Me.playerTotals) && void 0 !== le ? le : {}, Qe)[0];
-                       if (void 0 === ae) return null;
+                       })).sort(((tt, pt) => pt.score - tt.score)).slice(0, ZQ)
+                     }([...HQ(tt, At, Gt), ...cQ(tt, Gt)], Gt),
+                     kt = null !== (Lt = Ut ? function(tt, pt, ht) {
+                       var Lt, Rt;
+                       const At = Rf(null !== (Lt = null === (Rt = tt.playerTotals) || void 0 === Rt ? void 0 : Rt.playerTotals) && void 0 !== Lt ? Lt : {}, pt)[0];
+                       if (void 0 === At) return null;
```

#### 1311. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15368-L15369` → after: `L15463-L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15463-L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15463-L15464) · [Before (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15368-L15369)

```diff
-                         eventType: Re
-                       } = ae, ne = ae.values.map((ee => {
+                         eventType: bt
+                       } = At, Ut = At.values.map((tt => {
```

#### 1312. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15371-L15373` → after: `L15466-L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15466-L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15466-L15468) · [Before (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15371-L15373)

```diff
-                           value: Qe,
-                           players: je
-                         } = ee;
+                           value: pt,
+                           players: ht
+                         } = tt;
```

#### 1313. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15375-L15376` → after: `L15470-L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15470-L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15470-L15471) · [Before (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15375-L15376)

```diff
-                           name: yv(Re, Qe),
-                           players: je
+                           name: wQ(bt, pt),
+                           players: ht
```

#### 1314. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15378-L15380` → after: `L15473-L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15473-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15473-L15475) · [Before (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15378-L15380)

```diff
-                       })), Ye = {
-                         gameCategory: ae.gameCategory,
-                         eventType: Re,
+                       })), Gt = {
+                         gameCategory: At.gameCategory,
+                         eventType: bt,
```

#### 1315. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15382-L15384` → after: `L15477-L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15477-L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15477-L15479) · [Before (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15382-L15384)

```diff
-                       }, re = kv(Re, "number", ne, Qe, je, Ye), oe = ae.steps.filter((ee => ee.from.players >= Cv && 1 - ee.share > Bv)).sort(((ee, Qe) => ee.share - Qe.share || Qe.lost - ee.lost))[0];
-                       return "ladder" !== (null === re || void 0 === re ? void 0 : re.kind) || void 0 === oe ? re : {
-                         ...re,
+                       }, et = aQ(bt, "number", Ut, pt, ht, Gt), kt = At.steps.filter((tt => tt.from.players >= NQ && 1 - tt.share > uQ)).sort(((tt, pt) => tt.share - pt.share || pt.lost - tt.lost))[0];
+                       return "ladder" !== (null === et || void 0 === et ? void 0 : et.kind) || void 0 === kt ? et : {
+                         ...et,
```

#### 1316. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15386-L15390` → after: `L15481-L15485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15481-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15481-L15485) · [Before (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15386-L15390)

```diff
-                           from: yv(Re, oe.from.value),
-                           to: yv(Re, oe.to.value),
-                           fromPlayers: oe.from.players,
-                           reached: oe.reached,
-                           isOrLater: oe.reached > oe.to.players
+                           from: wQ(bt, kt.from.value),
+                           to: wQ(bt, kt.to.value),
+                           fromPlayers: kt.from.players,
+                           reached: kt.reached,
+                           isOrLater: kt.reached > kt.to.players
```

#### 1317. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15393-L15399` → after: `L15488-L15494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15488-L15494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15488-L15494) · [Before (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15393-L15399)

```diff
-                     }(ee, Ye, Re) : null) && void 0 !== le ? le : 0 === re.length ? function(ee, Qe, je) {
-                       var le, Me;
-                       let ae = null;
-                       return jK(null !== (le = null === (Me = ee.playerTotals) || void 0 === Me ? void 0 : Me.playerTotals) && void 0 !== le ? le : {}, ((ee, le, Me) => {
-                         if (!gv.test(le)) return;
-                         const Re = kv(le, "players", Object.entries(Me).map((ee => {
-                           let [Qe, je] = ee;
+                     }(tt, Gt, bt) : null) && void 0 !== Lt ? Lt : 0 === et.length ? function(tt, pt, ht) {
+                       var Lt, Rt;
+                       let At = null;
+                       return Um(null !== (Lt = null === (Rt = tt.playerTotals) || void 0 === Rt ? void 0 : Rt.playerTotals) && void 0 !== Lt ? Lt : {}, ((tt, Lt, Rt) => {
+                         if (!dQ.test(Lt)) return;
+                         const bt = aQ(Lt, "players", Object.entries(Rt).map((tt => {
+                           let [pt, ht] = tt;
```

#### 1318. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15401-L15402` → after: `L15496-L15497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15496-L15497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15496-L15497) · [Before (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15401-L15402)

```diff
-                             name: Qe,
-                             players: je
+                             name: pt,
+                             players: ht
```

#### 1319. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15404-L15406` → after: `L15499-L15501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15499-L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15499-L15501) · [Before (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15404-L15406)

```diff
-                         })).sort(((ee, Qe) => Qe.players - ee.players)), Qe, je, {
-                           gameCategory: ee,
-                           eventType: le,
+                         })).sort(((tt, pt) => pt.players - tt.players)), pt, ht, {
+                           gameCategory: tt,
+                           eventType: Lt,
```

#### 1320. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15409-L15421` → after: `L15504-L15516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15504-L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15504-L15516) · [Before (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15409-L15421)

```diff
-                         "ladder" === (null === Re || void 0 === Re ? void 0 : Re.kind) && (null === ae || Re.values[0].players > ae.values[0].players) && (ae = Re)
-                       })), ae
-                     }(ee, Ye, Re) : null,
-                     Ke = null === oe ? re : [oe],
-                     ie = Ov(ee, ae, Ye),
-                     Ae = null !== (Me = function(ee, Qe) {
-                       var je, le;
-                       const Me = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0;
-                       if (Me < Qe) return null;
-                       let ae = null;
-                       for (const Re of ee.heatmaps)
-                         for (const je of Re.events) {
-                           if (!PA(je.eventType) || null !== bo(je.eventType, je.eventValue, ee.worldCode)) continue;
+                         "ladder" === (null === bt || void 0 === bt ? void 0 : bt.kind) && (null === At || bt.values[0].players > At.values[0].players) && (At = bt)
+                       })), At
+                     }(tt, Gt, bt) : null,
+                     mt = null === kt ? et : [kt],
+                     Tt = EQ(tt, At, Gt),
+                     Ot = null !== (Rt = function(tt, pt) {
+                       var ht, Lt;
+                       const Rt = null !== (ht = null === (Lt = tt.stats) || void 0 === Lt ? void 0 : Lt.rankingWindow.uniquePlayers) && void 0 !== ht ? ht : 0;
+                       if (Rt < pt) return null;
+                       let At = null;
+                       for (const bt of tt.heatmaps)
+                         for (const ht of bt.events) {
+                           if (!QO(ht.eventType) || null !== zk(ht.eventType, ht.eventValue, tt.worldCode)) continue;
```

#### 1321. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15423-L15426` → after: `L15518-L15521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15518-L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15518-L15521) · [Before (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15423-L15426)

```diff
-                             areas: le,
-                             total: Me
-                           } = hN(je.heatmap), ne = le[0];
-                           void 0 === ne || Me < Qe || ne.count / Me < Tv || null !== ae && ne.count <= ae.count || (ae = {
+                             areas: Lt,
+                             total: Rt
+                           } = CK(ht.heatmap), Ut = Lt[0];
+                           void 0 === Ut || Rt < pt || Ut.count / Rt < FQ || null !== At && Ut.count <= At.count || (At = {
```

#### 1322. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15428` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15523) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15428)

```diff
-                             category: Re.gameCategoryId,
+                             category: bt.gameCategoryId,
```

#### 1323. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15430-L15432` → after: `L15525-L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15525-L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15525-L15527) · [Before (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15430-L15432)

```diff
-                               x: ne.x,
-                               z: ne.z,
-                               y: ne.busiestY
+                               x: Ut.x,
+                               z: Ut.z,
+                               y: Ut.busiestY
```

#### 1324. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15434-L15437` → after: `L15529-L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15529-L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15529-L15532) · [Before (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15434-L15437)

```diff
-                             count: ne.count,
-                             total: Me,
-                             death: "" === je.eventValue ? null : `${je.eventType}: ${je.eventValue}`,
-                             selection: Xv(Re, je)
+                             count: Ut.count,
+                             total: Rt,
+                             death: "" === ht.eventValue ? null : `${ht.eventType}: ${ht.eventValue}`,
+                             selection: SQ(bt, ht)
```

#### 1325. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15440-L15442` → after: `L15535-L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15535-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15535-L15537) · [Before (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15440-L15442)

```diff
-                       return null === ae ? null : {
-                         ...ae,
-                         score: (ae.count / ae.total - Tv) * Me
+                       return null === At ? null : {
+                         ...At,
+                         score: (At.count / At.total - FQ) * Rt
```

#### 1326. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15444-L15455` → after: `L15539-L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15539-L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15539-L15550) · [Before (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15444-L15455)

```diff
-                     }(ee, Ye)) && void 0 !== Me ? Me : xv(ee, Ye),
-                     we = null !== ie && (0 === Ke.length || ie.score > Ke[0].score) ? [ie, ...Ke] : Ke,
-                     fe = (null === Ae ? we : [...we, Ae]).map((ee => ne ? {
-                       ...ee,
-                       fewPlayers: Re
-                     } : ee)),
-                     Ne = uv(ee, ae);
-                   return null === Ne ? fe : [...fe, Ne]
-                 }
- 
-                 function Dv(ee) {
-                   return ` ${ee.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const eS=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function QS(ee,Qe){const je=Dv(Qe);switch(ee.kind){case"step":{const Qe=function(ee){var Qe,je;return nu … [truncated]
+                     }(tt, Gt)) && void 0 !== Rt ? Rt : JQ(tt, Gt),
+                     rt = null !== Tt && (0 === mt.length || Tt.score > mt[0].score) ? [Tt, ...mt] : mt,
+                     ft = (null === Ot ? rt : [...rt, Ot]).map((tt => Ut ? {
+                       ...tt,
+                       fewPlayers: bt
+                     } : tt)),
+                     Kt = hY(tt, At);
+                   return null === Kt ? ft : [...ft, Kt]
+                 }
+ 
+                 function RY(tt) {
+                   return ` ${tt.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const AY=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function bY(tt,pt){const ht=RY(pt);switch(tt.kind){case"step":{const pt=function(tt){var pt,ht;return nu … [truncated]
```

#### 1327. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15457` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15552) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15457)

```diff
-                     Qe[1]
+                     pt[1]
```

#### 1328. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15460` → after: `L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15555) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15460)

```diff
-                     Qe[2]
+                     pt[2]
```

#### 1329. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15462` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15557) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15462)

```diff
-                   `]}(ee).some((ee=>function(ee,Qe){const je=Dv(Qe).trim();return""!==je&&ee.includes(`
+                   `]}(tt).some((tt=>function(tt,pt){const ht=RY(pt).trim();return""!==ht&&tt.includes(`
```

#### 1330. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15464` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15559) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15464)

```diff
-                     je
+                     ht
```

#### 1331. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15466` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15561) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15466)

```diff
-                   `)}(je,ee)));return le(ee.to)||le(ee.from)&&null!==Qe&&je.includes(`
+                   `)}(ht,tt)));return Lt(tt.to)||Lt(tt.from)&&null!==pt&&ht.includes(`
```

#### 1332. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15468` → after: `L15563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15563) · [Before (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15468)

```diff
-                     Qe
+                     pt
```

#### 1333. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15470` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15565) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15470)

```diff
-                   `)}case"deaths":case"place":{const{square:je}=ee;return function(ee){return[...ee.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ee=>({x:Number(ee[1]),z:Number(ee[2])})))}(Qe).some((ee=>function(ee,Qe){return ee.x>=Qe.x&&ee.x<Qe.x+pN& … [truncated]
+                   `)}case"deaths":case"place":{const{square:ht}=tt;return function(tt){return[...tt.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((tt=>({x:Number(tt[1]),z:Number(tt[2])})))}(pt).some((tt=>function(tt,pt){return tt.x>=pt.x&&tt.x<pt.x+YK& … [truncated]
```

#### 1334. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15472` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15567) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15472)

```diff
-                     le
+                     Lt
```

#### 1335. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15476` → after: `L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15571) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15476)

```diff
-                     le
+                     Lt
```

#### 1336. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15480` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15575) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15480)

```diff
-                     le
+                     Lt
```

#### 1337. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15484` → after: `L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15579) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15484)

```diff
-                     le
+                     Lt
```

#### 1338. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15488` → after: `L15583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15583) · [Before (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15488)

```diff
-                     ee
+                     tt
```

#### 1339. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15490` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15585) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15490)

```diff
-                   `)))}}}function jS(ee,Qe,je){if("young"===je){var le;const je=[ee.reduce(((ee,Qe)=>"unseen"!==Qe.kind&&(null===ee||Qe.score>ee.score)?Qe:ee),null),null!==(le=ee.find((ee=>"unseen"===ee.kind)))&&void 0!==le?le:null].find((ee=>null!==ee&&!QS(ee,Qe)));return void 0 … [truncated]
+                   `)))}}}function UY(tt,pt,ht){if("young"===ht){var Lt;const ht=[tt.reduce(((tt,pt)=>"unseen"!==pt.kind&&(null===tt||pt.score>tt.score)?pt:tt),null),null!==(Lt=tt.find((tt=>"unseen"===tt.kind)))&&void 0!==Lt?Lt:null].find((tt=>null!==tt&&!bY(tt,pt)));return void 0 … [truncated]
```

#### 1340. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15492` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15587) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15492)

```diff
-                     ee
+                     tt
```

#### 1341. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15495` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15590) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15495)

```diff
-                     le[2]
+                     Lt[2]
```

#### 1342. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15499` → after: `L15594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15594) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15499)

```diff
-                     ee
+                     tt
```

#### 1343. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15502` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15597) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15502)

```diff
-                     Qe
+                     pt
```

#### 1344. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15506` → after: `L15601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15601) · [Before (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15506)

```diff
-                     ee.x
+                     tt.x
```

#### 1345. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15509` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15604) · [Before (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15509)

```diff
-                     ee.x + je
+                     tt.x + ht
```

#### 1346. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15511` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15606) · [Before (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15511)

```diff
-                     ee.z
+                     tt.z
```

#### 1347. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15514` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15609) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15514)

```diff
-                     ee.z + je
+                     tt.z + ht
```

#### 1348. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15517` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15612) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15517)

```diff
-                     Qe ? ` (height y ${ee.y})` : ""
+                     pt ? ` (height y ${tt.y})` : ""
```

#### 1349. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15521` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15616) · [Before (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15521)

```diff
-                     ee.x + Qe
+                     tt.x + pt
```

#### 1350. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15523` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15618) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15523)

```diff
-                     ee.z + Qe
+                     tt.z + pt
```

#### 1351. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15527` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15622) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15527)

```diff
-                     Qe("deaths")
+                     pt("deaths")
```

#### 1352. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15529` → after: `L15624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15624) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15529)

```diff
-                   `];const je=ee.indexOf(": "),le=-1===je?null:function(ee){const Qe=ee.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ee=>""!==ee));return Qe.length>0&&Qe.length<=3&&Qe.every((ee=>/^[A-Za-z]+$/.test(ee)&&!/^[a-z]{3,}ed$/i.test(ee)&&!nS.test(ee.toLowe … [truncated]
+                   `];const ht=tt.indexOf(": "),Lt=-1===ht?null:function(tt){const pt=tt.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((tt=>""!==tt));return pt.length>0&&pt.length<=3&&pt.every((tt=>/^[A-Za-z]+$/.test(tt)&&!/^[a-z]{3,}ed$/i.test(tt)&&!TY.test(tt.toLowe … [truncated]
```

#### 1353. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15531` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15626) · [Before (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15531)

```diff
-                     Qe("deaths logged as")
+                     pt("deaths logged as")
```

#### 1354. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15535` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15630) · [Before (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15535)

```diff
-                     le
+                     Lt
```

#### 1355. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15538` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15633) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15538)

```diff
-                     Qe("deaths")
+                     pt("deaths")
```

#### 1356. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15542` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15637) · [Before (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15542)

```diff
-                     ee.to
+                     tt.to
```

#### 1357. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15545` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15640) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15545)

```diff
-                     je("or later")
+                     ht("or later")
```

#### 1358. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15549` → after: `L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15644) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15549)

```diff
-                     ua(ee.group)
+                     bb(tt.group)
```

#### 1359. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15551` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15646) · [Before (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15551)

```diff
-                     ee.from
+                     tt.from
```

#### 1360. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15554` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15649) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15554)

```diff
-                     ee.to
+                     tt.to
```

#### 1361. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15558` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15653) · [Before (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15558)

```diff
-                     Za(ee.lost)
+                     Ub(tt.lost)
```

#### 1362. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15561` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15656) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15561)

```diff
-                     je("of the")
+                     ht("of the")
```

#### 1363. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15564` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15659) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15564)

```diff
-                     Za(ee.fromPlayers)
+                     Ub(tt.fromPlayers)
```

#### 1364. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15567` → after: `L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15662) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15567)

```diff
-                     je("players who reached")
+                     ht("players who reached")
```

#### 1365. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15570` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15665) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15570)

```diff
-                     ee.from
+                     tt.from
```

#### 1366. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15573` → after: `L15668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15668) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15573)

```diff
-                     je("didn't reach")
+                     ht("didn't reach")
```

#### 1367. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15576` → after: `L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15671) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15576)

```diff
-                     Me
+                     Rt
```

#### 1368. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15578` → after: `L15673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15673) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15578)

```diff
-                     Ye
+                     Gt
```

#### 1369. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15581` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15676) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15581)

```diff
-                     ae
+                     At
```

#### 1370. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15584` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15679) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15584)

```diff
-                     je("in 100 players who get to")
+                     ht("in 100 players who get to")
```

#### 1371. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15587` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15682) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15587)

```diff
-                     ee.from
+                     tt.from
```

#### 1372. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15590` → after: `L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15685) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15590)

```diff
-                     je("don't get to")
+                     ht("don't get to")
```

#### 1373. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15593` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15688) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15593)

```diff
-                     Me
+                     Rt
```

#### 1374. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15597` → after: `L15692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15692) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15597)

```diff
-                     ae
+                     At
```

#### 1375. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15600` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15695) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15600)

```diff
-                     je("of every 100 players who reach")
+                     ht("of every 100 players who reach")
```

#### 1376. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15603` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15698) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15603)

```diff
-                     ee.from
+                     tt.from
```

#### 1377. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15605` → after: `L15700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15700) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15605)

```diff
-                     Za(ee.fromPlayers)
+                     Ub(tt.fromPlayers)
```

#### 1378. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15607` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15702) · [Before (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15607)

```diff
-                     je("don't reach")
+                     ht("don't reach")
```

#### 1379. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15610` → after: `L15705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15705) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15610)

```diff
-                     Me
+                     Rt
```

#### 1380. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15612` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15707) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15612)

```diff
-                     Za(ee.fromPlayers - ee.lost)
+                     Ub(tt.fromPlayers - tt.lost)
```

#### 1381. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15614` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15709) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15614)

```diff
-                     Ye
+                     Gt
```

#### 1382. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15618` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15713) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15618)

```diff
-                     ae
+                     At
```

#### 1383. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15621` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15716) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15621)

```diff
-                     je("of every 100 players who reach")
+                     ht("of every 100 players who reach")
```

#### 1384. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15624` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15719) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15624)

```diff
-                     ee.from
+                     tt.from
```

#### 1385. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15627` → after: `L15722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15722) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15627)

```diff
-                     je("don't reach")
+                     ht("don't reach")
```

#### 1386. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15630` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15725) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15630)

```diff
-                     Me
+                     Rt
```

#### 1387. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15632` → after: `L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15727) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15632)

```diff
-                       Za(ee.lost)
+                       Ub(tt.lost)
```

#### 1388. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15635` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15730) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15635)

```diff
-                       je("of")
+                       ht("of")
```

#### 1389. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15638` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15733) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15638)

```diff
-                       Za(ee.fromPlayers)
+                       Ub(tt.fromPlayers)
```

#### 1390. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15640` → after: `L15735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15735) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15640)

```diff
-                       Ye
+                       Gt
```

#### 1391. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15643` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15738) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15643)

```diff
-                     je("in")
+                     ht("in")
```

#### 1392. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15646` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15741) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15646)

```diff
-                     ee.category
+                     tt.category
```

#### 1393. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15650` → after: `L15745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15745) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15650)

```diff
-                     Za(ee.count)
+                     Ub(tt.count)
```

#### 1394. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15653` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15748) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15653)

```diff
-                     je("of")
+                     ht("of")
```

#### 1395. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15656` → after: `L15751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15751) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15656)

```diff
-                     Za(ee.total)
+                     Ub(tt.total)
```

#### 1396. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15658` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15753) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15658)

```diff
-                   `:null,Re=lS(ee.count,ee.total),ne=YS(ee.death,je);return Qe?{label:2*ee.count>ee.total?je("Most deaths"):je("Many deaths"),parts:[null!==ae&&void 0!==ae?ae:`
+                   `:null,bt=GY(tt.count,tt.total),Ut=OY(tt.death,ht);return pt?{label:2*tt.count>tt.total?ht("Most deaths"):ht("Many deaths"),parts:[null!==At&&void 0!==At?At:`
```

#### 1397. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15660` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15755) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15660)

```diff
-                     Re
+                     bt
```

#### 1398. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15663` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15758) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15663)

```diff
-                     je("in 100")
+                     ht("in 100")
```

#### 1399. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15667` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15762) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15667)

```diff
-                     je("happen near")
+                     ht("happen near")
```

#### 1400. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15670` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15765) · [Before (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15670)

```diff
-                     RS(ee.square)
+                     mY(tt.square)
```

#### 1401. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15673` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15768) · [Before (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15673)

```diff
-                     Me
+                     Rt
```

#### 1402. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15677` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15772) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15677)

```diff
-                     je("Death hotspot")
+                     ht("Death hotspot")
```

#### 1403. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15680` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15775) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15680)

```diff
-                     Me
+                     Rt
```

#### 1404. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15682` → after: `L15777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15777) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15682)

```diff
-                   `,parts:[null!==ae&&void 0!==ae?ae:`
+                   `,parts:[null!==At&&void 0!==At?At:`
```

#### 1405. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15684` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15779) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15684)

```diff
-                     Re
+                     bt
```

#### 1406. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15687` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15782) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15687)

```diff
-                     je("of every 100")
+                     ht("of every 100")
```

#### 1407. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15691` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15786) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15691)

```diff
-                     Me
+                     Rt
```

#### 1408. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15694` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15789) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15694)

```diff
-                     je("in the past week happened at")
+                     ht("in the past week happened at")
```

#### 1409. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15697` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15792) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15697)

```diff
-                     aS(ee.square)
+                     kY(tt.square)
```

#### 1410. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15701` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15796) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15701)

```diff
-                     je("in")
+                     ht("in")
```

#### 1411. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15704` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15799) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15704)

```diff
-                     ee.category
+                     tt.category
```

#### 1412. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15708` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15803) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15708)

```diff
-                     je("near")
+                     ht("near")
```

#### 1413. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15711` → after: `L15806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15806) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15711)

```diff
-                     RS(ee.square)
+                     mY(tt.square)
```

#### 1414. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15714` → after: `L15809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15809) · [Before (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15714)

```diff
-                     le
+                     Lt
```

#### 1415. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15716` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15811) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15716)

```diff
-                     Me
+                     Rt
```

#### 1416. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15719` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15814) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15719)

```diff
-                     je("in 100 minutes of play")
+                     ht("in 100 minutes of play")
```

#### 1417. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15723` → after: `L15818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15818) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15723)

```diff
-                     aS(Qe, !1)
+                     kY(pt, !1)
```

#### 1418. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15725` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15820) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15725)

```diff
-                       lS(le, 1)
+                       GY(Lt, 1)
```

#### 1419. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15728` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15823) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15728)

```diff
-                       je("of 100")
+                       ht("of 100")
```

#### 1420. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15731` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15826) · [Before (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15731)

```diff
-                     je("Busiest place")
+                     ht("Busiest place")
```

#### 1421. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15734` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15829) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15734)

```diff
-                     le
+                     Lt
```

#### 1422. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15738` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15833) · [Before (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15738)

```diff
-                     aS(ee.square)
+                     kY(tt.square)
```

#### 1423. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15740` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15835) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15740)

```diff
-                     je("with")
+                     ht("with")
```

#### 1424. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15743` → after: `L15838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15838) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15743)

```diff
-                     Me
+                     Rt
```

#### 1425. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15746` → after: `L15841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15841) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15746)

```diff
-                     je("of every 100 minutes played")
+                     ht("of every 100 minutes played")
```

#### 1426. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15749` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15844) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15749)

```diff
-                     0 === ae.length ? "" : `; ${je("next busiest")}: ${ae.join(", ")}`
+                     0 === At.length ? "" : `; ${ht("next busiest")}: ${At.join(", ")}`
```

#### 1427. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15753` → after: `L15848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15848) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15753)

```diff
-                     le
+                     Lt
```

#### 1428. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15755` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15850) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15755)

```diff
-                     Za(Me)
+                     Ub(Rt)
```

#### 1429. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15758` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15853) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15758)

```diff
-                     0 === Qe ? ` ${je("players")}` : ""
+                     0 === pt ? ` ${ht("players")}` : ""
```

#### 1430. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15762` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15857) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15762)

```diff
-                     je("Players per")
+                     ht("Players per")
```

#### 1431. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15765` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15860) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15765)

```diff
-                     ee.eventType
+                     tt.eventType
```

#### 1432. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15768` → after: `L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15863) · [Before (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15768)

```diff
-                     je("event")
+                     ht("event")
```

#### 1433. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15772` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15867) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15772)

```diff
-                     je("Players at each")
+                     ht("Players at each")
```

#### 1434. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15775` → after: `L15870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15870) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15775)

```diff
-                     ee.eventType
+                     tt.eventType
```

#### 1435. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15778` → after: `L15873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15873) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15778)

```diff
-                     MS(ae.from, ae.to)
+                     eY(At.from, At.to)
```

#### 1436. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15781` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15876) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15781)

```diff
-                     ae.isOrLater ? ` ${je("or later")}` : ""
+                     At.isOrLater ? ` ${ht("or later")}` : ""
```

#### 1437. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15784` → after: `L15879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15879) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15784)

```diff
-                     je("loses the most")
+                     ht("loses the most")
```

#### 1438. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15786` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15881) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15786)

```diff
-                     Za(ae.fromPlayers)
+                     Ub(At.fromPlayers)
```

#### 1439. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15789` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15884) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15789)

```diff
-                     Za(ae.reached)
+                     Ub(At.reached)
```

#### 1440. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15792` → after: `L15887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15887) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15792)

```diff
-                     je("players")
+                     ht("players")
```

#### 1441. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15796` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15891) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15796)

```diff
-                     Me
+                     Rt
```

#### 1442. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15798` → after: `L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15893) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15798)

```diff
-                     Qe.join(", ")
+                     pt.join(", ")
```

#### 1443. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15801` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15896) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15801)

```diff
-                     ee.hasMore ? ", \u2026" : ""
+                     tt.hasMore ? ", \u2026" : ""
```

#### 1444. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15804` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15899) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15804)

```diff
-                     Re
+                     bt
```

#### 1445. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15808` → after: `L15903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15903) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15808)

```diff
-                     Me
+                     Rt
```

#### 1446. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15811` → after: `L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15906) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15811)

```diff
-                     je("This line, first inside")
+                     ht("This line, first inside")
```

#### 1447. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15814` → after: `L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15909) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15814)

```diff
-                     je("would log it")
+                     ht("would log it")
```

#### 1448. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15817` → after: `L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15912) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15817)

```diff
-                     je("between minute")
+                     ht("between minute")
```

#### 1449. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15820` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15915) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15820)

```diff
-                     ee.minute - 1
+                     tt.minute - 1
```

#### 1450. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15823` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15918) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15823)

```diff
-                     je("and")
+                     ht("and")
```

#### 1451. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15826` → after: `L15921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15921) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15826)

```diff
-                     ee.minute
+                     tt.minute
```

#### 1452. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15830` → after: `L15925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15925) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15830)

```diff
-                     je("Minute")
+                     ht("Minute")
```

#### 1453. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15833` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15928) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15833)

```diff
-                     ee.minute
+                     tt.minute
```

#### 1454. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15837` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15932) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15837)

```diff
-                     ee.ended
+                     tt.ended
```

#### 1455. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15840` → after: `L15935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15935) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15840)

```diff
-                     je("in 100 plays end")
+                     ht("in 100 plays end")
```

#### 1456. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15843` → after: `L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15938) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15843)

```diff
-                     le
+                     Lt
```

#### 1457. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15845` → after: `L15940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15940) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15845)

```diff
-                     je("most games")
+                     ht("most games")
```

#### 1458. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15847` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15942) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15847)

```diff
-                     ee.typicalEnded
+                     tt.typicalEnded
```

#### 1459. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15850` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15945) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15850)

```diff
-                     ee.ended
+                     tt.ended
```

#### 1460. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15853` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15948) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15853)

```diff
-                     je("of every 100 sessions end")
+                     ht("of every 100 sessions end")
```

#### 1461. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15856` → after: `L15951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15951) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15856)

```diff
-                     le
+                     Lt
```

#### 1462. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15859` → after: `L15954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15954) · [Before (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15859)

```diff
-                     je("in a typical Bloxd game")
+                     ht("in a typical Bloxd game")
```

#### 1463. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15861` → after: `L15956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15956) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15861)

```diff
-                     ee.typicalEnded
+                     tt.typicalEnded
```

#### 1464. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15864` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15959) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15864)

```diff
-                     je("do")
+                     ht("do")
```

#### 1465. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15868` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15963) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15868)

```diff
-                     je("Only")
+                     ht("Only")
```

#### 1466. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15871` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15966) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15871)

```diff
-                     Za(ee.fewPlayers)
+                     Ub(tt.fewPlayers)
```

#### 1467. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15874` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15969) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15874)

```diff
-                     je("players this week, so this is a hint.")
+                     ht("players this week, so this is a hint.")
```

#### 1468. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15878` → after: `L15973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15973) · [Before (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15878)

```diff
-                     je("Only")
+                     ht("Only")
```

#### 1469. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15881` → after: `L15976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15976) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15881)

```diff
-                     Za(ee.fewPlayers)
+                     Ub(tt.fewPlayers)
```

#### 1470. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15884` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15979) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15884)

```diff
-                     je("players this week, so this is a hint:")
+                     ht("players this week, so this is a hint:")
```

#### 1471. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15888` → after: `L15983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15983) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15888)

```diff
-                     Re
+                     bt
```

#### 1472. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15891` → after: `L15986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15986) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15891)

```diff
-                     Me
+                     Rt
```

#### 1473. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15893` → after: `L15988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15988) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15893)

```diff
-                   `,...ae]:[Re,...le.parts]}}function KS(ee,Qe){var je,le;const Me=null!==(je=null===(le=ee.stats)||void 0===le?void 0:le.rankingWindow.uniquePlayers)&&void 0!==je?je:0;return ee.heatmaps.flatMap((je=>je.events.flatMap((le=>{if(!PA(le.eventType)||null!==bo(le.even … [truncated]
+                   `,...At]:[bt,...Lt.parts]}}function KY(tt,pt){var ht,Lt;const Rt=null!==(ht=null===(Lt=tt.stats)||void 0===Lt?void 0:Lt.rankingWindow.uniquePlayers)&&void 0!==ht?ht:0;return tt.heatmaps.flatMap((ht=>ht.events.flatMap((Lt=>{if(!QO(Lt.eventType)||null!==zk(Lt.even … [truncated]
```

#### 1474. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15895` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15990) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15895)

```diff
-                     le.eventType
+                     Lt.eventType
```

#### 1475. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15897` → after: `L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15992) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15897)

```diff
-                     le.eventValue
+                     Lt.eventValue
```

#### 1476. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15899` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15994) · [Before (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15899)

```diff
-                   `,selection:Xv(je,le),score:(ne.count/Re-Tv)*Me}]}))))}function iS(ee){var Qe,je;if((null!==(Qe=null===(je=ee.stats)||void 0===je?void 0:je.rankingWindow.uniquePlayers)&&void 0!==Qe?Qe:0)<Sv)return[];const le=Ov(ee,iN(ee),Sv),Me=xv(ee,Sv);return[...null===le?[]: … [truncated]
+                   `,selection:SQ(ht,Lt),score:(Ut.count/bt-FQ)*Rt}]}))))}function iY(tt){var pt,ht;if((null!==(pt=null===(ht=tt.stats)||void 0===ht?void 0:ht.rankingWindow.uniquePlayers)&&void 0!==pt?pt:0)<jQ)return[];const Lt=EQ(tt,fK(tt),jQ),Rt=JQ(tt,jQ);return[...null===Lt?[]: … [truncated]
```

#### 1477. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15901` → after: `L15996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15996) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15901)

```diff
-                     Qe[je - 1]
+                     pt[ht - 1]
```

#### 1478. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15904` → after: `L15999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L15999) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15904)

```diff
-                     ee
+                     tt
```

#### 1479. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15906` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16001) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15906)

```diff
-                   `])).some((ee=>fS.test(ee)))&&!Qe.some((ee=>NS.test(ee)))}(eK(ee.to))&&ee.players>=wS&&ee.players>=ee.fromPlayers*AS));if(1!==Me.length)return null;const[ae]=Me;return{step:Qe.from,fromPlayers:ae.fromPlayers,event:eK(ae.to),players:ae.players}}function pS(ee){re … [truncated]
+                   `])).some((tt=>IY.test(tt)))&&!pt.some((tt=>QY.test(tt)))}(Am(tt.to))&&tt.players>=oY&&tt.players>=tt.fromPlayers*qY));if(1!==Rt.length)return null;const[At]=Rt;return{step:pt.from,fromPlayers:At.fromPlayers,event:Am(At.to),players:At.players}}function DY(tt){re … [truncated]
```

#### 1480. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15908-L15909` → after: `L16003-L16004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16003-L16004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16003-L16004) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15908-L15909)

```diff
-                     Re.params[Me]
-                   })`;return Tw(ae,Re.callback,Re.params[Qe],je,ne,le)}}function US(ee){return Qe=>{const je=Ww(Qe,[]);return null!==je&&ee.test(je.code)?je:null}}const qS=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),JS=new … [truncated]
+                     bt.params[Rt]
+                   })`;return Pr(At,bt.callback,bt.params[pt],ht,Ut,Lt)}}function nY(tt){return pt=>{const ht=vr(pt,[]);return null!==ht&&tt.test(ht.code)?ht:null}}const vY=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),ZY=new … [truncated]
```

#### 1481. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15911` → after: `L16006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16006) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15911)

```diff
-                     Qe("and")
+                     pt("and")
```

#### 1482. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15915` → after: `L16010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16010) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15915)

```diff
-                     ee
+                     tt
```

#### 1483. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15918` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16013) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15918)

```diff
-                     Qe
+                     pt
```

#### 1484. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15920` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16015) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15920)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ah(ee,Qe){return ee.filter((ee=>ee.fromPlayers>=Math.max(uS,Qe*ZS)&&1-ee.reached/ee.fromPlayers>VS)).sort(((ee,Qe)=>ee.reached/ee.fromPlayers-Qe.reached/Qe.fromPlayers||Qe.fromPlayers-Qe.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function kB(tt,pt){return tt.filter((tt=>tt.fromPlayers>=Math.max(hB,pt*LB)&&1-tt.reached/tt.fromPlayers>pB)).sort(((tt,pt)=>tt.reached/tt.fromPlayers-pt.reached/pt.fromPlayers||pt.fromPlayers-pt.reached … [truncated]
```

#### 1485. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15922` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16017) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15922)

```diff
-                     Ye.from.split(" / ").slice(0, -1).join(" / ")
+                     Gt.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1486. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15924` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16019) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15924)

```diff
-                     ee.type
+                     tt.type
```

#### 1487. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15926` → after: `L16021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16021) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15926)

```diff
-                   `,le=null!==(Re=ae.get(je))&&void 0!==Re?Re:{steps:[],firstPlayers:0,lastFrom:Ye.from,lastNumber:-1/0};le.steps.push({from:lh(Ye.from),to:lh(Ye.to),fromPlayers:Ye.fromPlayers,reached:Ye.players,isEnd:!1}),le.firstPlayers=Math.max(le.firstPlayers,Ye.fromPlayers), … [truncated]
+                   `,Lt=null!==(bt=At.get(ht))&&void 0!==bt?bt:{steps:[],firstPlayers:0,lastFrom:Gt.from,lastNumber:-1/0};Lt.steps.push({from:GB(Gt.from),to:GB(Gt.to),fromPlayers:Gt.fromPlayers,reached:Gt.players,isEnd:!1}),Lt.firstPlayers=Math.max(Lt.firstPlayers,Gt.fromPlayers), … [truncated]
```

#### 1488. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15928` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16023) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15928)

```diff
-                     Qe.type
+                     pt.type
```

#### 1489. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15931` → after: `L16026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16026) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15931)

```diff
-                     Qe.value
+                     pt.value
```

#### 1490. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15933-L15934` → after: `L16028-L16029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16028-L16029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16028-L16029) · [Before (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15933-L15934)

```diff
-                   `)})),je=void 0===ee?Ye.steps:[...Ye.steps,{from:lh(ee.from),to:lh(ee.to),fromPlayers:ee.fromPlayers,reached:ee.players,isEnd:!0}];je.length>=ES&&Ye.firstPlayers>=Qe&&(null===ne||Ye.firstPlayers>ne.firstPlayers)&&(ne={steps:je,firstPlayers:Ye.firstPlayers})}retu … [truncated]
-                     Qe.toLocaleString("en-US")
+                   `)})),ht=void 0===tt?Gt.steps:[...Gt.steps,{from:GB(tt.from),to:GB(tt.to),fromPlayers:tt.fromPlayers,reached:tt.players,isEnd:!0}];ht.length>=tB&&Gt.firstPlayers>=pt&&(null===Ut||Gt.firstPlayers>Ut.firstPlayers)&&(Ut={steps:ht,firstPlayers:Gt.firstPlayers})}retu … [truncated]
+                     pt.toLocaleString("en-US")
```

#### 1491. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15936` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16031) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15936)

```diff
-                     Qe
+                     pt
```

#### 1492. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15939` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16034) · [Before (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15939)

```diff
-                     je(ee.fromPlayers)
+                     ht(tt.fromPlayers)
```

#### 1493. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15942-L15943` → after: `L16037-L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16037-L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16037-L16038) · [Before (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15942-L15943)

```diff
-                     je(ee.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,Ia.g)(Qe,le,(0,Ia.o)("\\d,.")).length>0}(ee,je))).slice(0,"young"===le?0:dN(le)?Qh:eh)}function Ah(ee,Qe,je,le){const Me=dN(je),ae=Qe[0]===ee.steps[0],Re=le(ae?"Hardest steps":"Next hardest steps"),ne="week"===ee.since?le("pas … [truncated]
+                     ht(tt.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,zA.g)(pt,Lt,(0,zA.k)("\\d,.")).length>0}(tt,ht))).slice(0,"young"===Lt?0:VK(Lt)?bB:AB)}function qB(tt,pt,ht,Lt){const Rt=VK(ht),At=pt[0]===tt.steps[0],bt=Lt(At?"Hardest steps":"Next hardest steps"),Ut="week"===tt.since?Lt("pas … [truncated]
```

#### 1494. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15945` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16040) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15945)

```diff
-                     Re
+                     bt
```

#### 1495. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15947` → after: `L16042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16042) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15947)

```diff
-                     ne
+                     Ut
```

#### 1496. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15950` → after: `L16045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16045) · [Before (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15950)

```diff
-                     le("get to")
+                     Lt("get to")
```

#### 1497. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15953` → after: `L16048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16048) · [Before (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15953)

```diff
-                     Qe.to
+                     pt.to
```

#### 1498. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15957` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16052) · [Before (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15957)

```diff
-                     ee.isFew ? `${Za(ae)} ${le("of the")} ${Za(Qe.fromPlayers)}` : `${Re=ae,ne=Qe.fromPlayers,String(Re>0?Math.max(1,Math.round(Re/ne*100)):0)} ${le("in 100")}`
+                     tt.isFew ? `${Ub(At)} ${Lt("of the")} ${Ub(pt.fromPlayers)}` : `${bt=At,Ut=pt.fromPlayers,String(bt>0?Math.max(1,Math.round(bt/Ut*100)):0)} ${Lt("in 100")}`
```

#### 1499. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15960` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16055) · [Before (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15960)

```diff
-                     le("players who get to")
+                     Lt("players who get to")
```

#### 1500. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15963` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16058) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15963)

```diff
-                     Qe.from
+                     pt.from
```

#### 1501. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15966` → after: `L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16061) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15966)

```diff
-                     le("don't")
+                     Lt("don't")
```

#### 1502. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15969` → after: `L16064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16064) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15969)

```diff
-                     Me
+                     Rt
```

#### 1503. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15973` → after: `L16068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16068) · [Before (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15973)

```diff
-                     Math.round(ae / Qe.fromPlayers * 100)
+                     Math.round(At / pt.fromPlayers * 100)
```

#### 1504. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15976` → after: `L16071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16071) · [Before (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15976)

```diff
-                     Za(Qe.fromPlayers)
+                     Ub(pt.fromPlayers)
```

#### 1505. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15979` → after: `L16074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16074) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15979)

```diff
-                     Za(Qe.reached)
+                     Ub(pt.reached)
```

#### 1506. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15982` → after: `L16077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16077) · [Before (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15982)

```diff
-                     le("players")
+                     Lt("players")
```

#### 1507. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15984` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16079) · [Before (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15984)

```diff
-                       re
+                       et
```

#### 1508. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15987-L15988` → after: `L16082-L16083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16082-L16083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16082-L16083) · [Before (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15987-L15988)

```diff
-                       le("get no further")
-                     }) `,Ye]}}))}}const wh=10,fh=.25,Nh=.9,Ph=20,mh=.15,ph=5,ch=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,vh=3,Sh=3,hh=2,Gh=5,Fh=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       Lt("get no further")
+                     }) `,Gt]}}))}}const oB=10,IB=.25,QB=.9,YB=20,BB=.15,DB=5,MB=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,CB=3,jB=3,lB=2,XB=5,sB=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1509. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15990` → after: `L16085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16085) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15990)

```diff
-                     ee.eventType
+                     tt.eventType
```

#### 1510. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15993` → after: `L16088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16088) · [Before (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15993)

```diff
-                     je
+                     ht
```

#### 1511. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15995` → after: `L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16090) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15995)

```diff
-                   `))})))return null;const Qe=Object.fromEntries(ee.values.map((ee=>{let{value:Qe,players:je}=ee;return[Qe,je]}))),je=Qf({[ee.gameCategory]:{[ee.eventType]:Qe}},ph)[0];if(void 0===je)return null;const le=je.steps.filter((ee=>ee.from.players>=ph&&1-ee.share>mh)).so … [truncated]
+                   `))})))return null;const pt=Object.fromEntries(tt.values.map((tt=>{let{value:pt,players:ht}=tt;return[pt,ht]}))),ht=Rf({[tt.gameCategory]:{[tt.eventType]:pt}},DB)[0];if(void 0===ht)return null;const Lt=ht.steps.filter((tt=>tt.from.players>=DB&&1-tt.share>BB)).so … [truncated]
```

#### 1512. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15997` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16092) · [Before (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15997)

```diff
-                     we
+                     rt
```

#### 1513. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15999` → after: `L16094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16094) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L15999)

```diff
-                     fe
+                     ft
```

#### 1514. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16003` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16098) · [Before (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16003)

```diff
-                     lR(Qe)
+                     Tb(pt)
```

#### 1515. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16007` → after: `L16102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16102) · [Before (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16007)

```diff
-                     Qe
+                     pt
```

#### 1516. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16011` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16106) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16011)

```diff
-                     Qe
+                     pt
```

#### 1517. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16015` → after: `L16110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16110) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16015)

```diff
-                     Qe
+                     pt
```

#### 1518. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16017` → after: `L16112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16112) · [Before (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16017)

```diff
-                   es `))}))}function Uh(ee,Qe){const je=ee.valueKeys.length<=Qe.valueKeys.length?ee:Qe,le=new Set(je===ee?Qe.valueKeys:ee.valueKeys),Me=je.valueKeys.filter((ee=>le.has(ee))).length;return Me>0&&2*Me>=je.valueKeys.length}function qh(ee,Qe,je){const le="young"===Qe, … [truncated]
+                   es `))}))}function nB(tt,pt){const ht=tt.valueKeys.length<=pt.valueKeys.length?tt:pt,Lt=new Set(ht===tt?pt.valueKeys:tt.valueKeys),Rt=ht.valueKeys.filter((tt=>Lt.has(tt))).length;return Rt>0&&2*Rt>=ht.valueKeys.length}function vB(tt,pt,ht){const Lt="young"===pt, … [truncated]
```

#### 1519. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16019` → after: `L16114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16114) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16019)

```diff
-                     Jh(ee, le, ae, je)
+                     ZB(tt, Lt, At, ht)
```

#### 1520. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16023` → after: `L16118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16118) · [Before (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16023)

```diff
-                     Za(Me.players)
+                     Ub(Rt.players)
```

#### 1521. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16026` → after: `L16121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16121) · [Before (L16026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16026)

```diff
-                     le("players so far")
+                     Lt("players so far")
```

#### 1522. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16030` → after: `L16125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16125) · [Before (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16030)

```diff
-                     Za(Me.players)
+                     Ub(Rt.players)
```

#### 1523. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16033` → after: `L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16128) · [Before (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16033)

```diff
-                     le("players sent it")
+                     Lt("players sent it")
```

#### 1524. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16036` → after: `L16131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16131) · [Before (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16036)

```diff
-                     je
+                     ht
```

#### 1525. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16040` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16135) · [Before (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16040)

```diff
-                     Me
+                     Rt
```

#### 1526. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16042` → after: `L16137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16137) · [Before (L16042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16042)

```diff
-                     Za(ae)
+                     Ub(At)
```

#### 1527. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16045` → after: `L16140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16140) · [Before (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16045)

```diff
-                     0 === je || Qe ? ` ${le("players")}` : ""
+                     0 === ht || pt ? ` ${Lt("players")}` : ""
```

#### 1528. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16049` → after: `L16144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16144) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16049)

```diff
-                     ee.join(", ")
+                     tt.join(", ")
```

#### 1529. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16052` → after: `L16147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16147) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16052)

```diff
-                     Me.hasMore ? ", \u2026" : ""
+                     Rt.hasMore ? ", \u2026" : ""
```

#### 1530. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16056` → after: `L16151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16151) · [Before (L16056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16056)

```diff
-                     ae
+                     At
```

#### 1531. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16058` → after: `L16153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16153) · [Before (L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16058)

```diff
-                     je
+                     ht
```

#### 1532. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16061` → after: `L16156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16156) · [Before (L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16061)

```diff
-                     ae
+                     At
```

#### 1533. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16063` → after: `L16158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16158) · [Before (L16063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16063)

```diff
-                       je
+                       ht
```

#### 1534. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16066` → after: `L16161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16161) · [Before (L16066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16066)

```diff
-                       Me.isFirstAndLast ? "" : `, ${le("most first")}`
+                       Rt.isFirstAndLast ? "" : `, ${Lt("most first")}`
```

#### 1535. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16069` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16164) · [Before (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16069)

```diff
-                     Me.to
+                     Rt.to
```

#### 1536. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16072` → after: `L16167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16167) · [Before (L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16072)

```diff
-                     le("or later")
+                     Lt("or later")
```

#### 1537. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16076` → after: `L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16171) · [Before (L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16076)

```diff
-                     Za(Me.fromPlayers)
+                     Ub(Rt.fromPlayers)
```

#### 1538. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16079` → after: `L16174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16174) · [Before (L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16079)

```diff
-                     le("players got to")
+                     Lt("players got to")
```

#### 1539. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16082` → after: `L16177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16177) · [Before (L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16082)

```diff
-                     Me.from
+                     Rt.from
```

#### 1540. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16084` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16179) · [Before (L16084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16084)

```diff
-                     le("only")
+                     Lt("only")
```

#### 1541. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16087` → after: `L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16182) · [Before (L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16087)

```diff
-                     Za(Me.reached)
+                     Ub(Rt.reached)
```

#### 1542. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16090` → after: `L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16185) · [Before (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16090)

```diff
-                     le("got to")
+                     Lt("got to")
```

#### 1543. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16093` → after: `L16188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16188) · [Before (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16093)

```diff
-                     ee
+                     tt
```

#### 1544. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16095` → after: `L16190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16190) · [Before (L16095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16095)

```diff
-                     je
+                     ht
```

#### 1545. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16098` → after: `L16193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16193) · [Before (L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16098)

```diff
-                     Me.from
+                     Rt.from
```

#### 1546. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16101` → after: `L16196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16196) · [Before (L16101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16101)

```diff
-                     ee
+                     tt
```

#### 1547. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16104` → after: `L16199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16199) · [Before (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16104)

```diff
-                     le("loses the most")
+                     Lt("loses the most")
```

#### 1548. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16106` → after: `L16201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16201) · [Before (L16106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16106)

```diff
-                     Za(Me.fromPlayers)
+                     Ub(Rt.fromPlayers)
```

#### 1549. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16109` → after: `L16204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16204) · [Before (L16109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16109)

```diff
-                     Za(Me.reached)
+                     Ub(Rt.reached)
```

#### 1550. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16112` → after: `L16207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16207) · [Before (L16112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16112)

```diff
-                     le("players")
+                     Lt("players")
```

#### 1551. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16114` → after: `L16209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16209) · [Before (L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16114)

```diff
-                     je
+                     ht
```

#### 1552. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16116` → after: `L16211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16211) · [Before (L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16116)

```diff
-                     le("few players")
+                     Lt("few players")
```

#### 1553. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16120` → after: `L16215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16215) · [Before (L16120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16120)

```diff
-                     le("the usual number is about")
+                     Lt("the usual number is about")
```

#### 1554. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16123` → after: `L16218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16218) · [Before (L16123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16123)

```diff
-                     ZM(Me.median)
+                     UA(Rt.median)
```

#### 1555. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16125` → after: `L16220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16220) · [Before (L16125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16125)

```diff
-                     le("this week")
+                     Lt("this week")
```

#### 1556. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16128` → after: `L16223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16223) · [Before (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16128)

```diff
-                     le("the middle number this week is")
+                     Lt("the middle number this week is")
```

#### 1557. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16131` → after: `L16226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16226) · [Before (L16131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16131)

```diff
-                     ZM(Me.median)
+                     UA(Rt.median)
```

#### 1558. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16133` → after: `L16228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16228) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16133)

```diff
-                     le("and half are between")
+                     Lt("and half are between")
```

#### 1559. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16136` → after: `L16231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16231) · [Before (L16136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16136)

```diff
-                     ZM(Me.p25)
+                     UA(Rt.p25)
```

#### 1560. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16139` → after: `L16234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16234) · [Before (L16139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16139)

```diff
-                     le("and")
+                     Lt("and")
```

#### 1561. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16142` → after: `L16237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16237) · [Before (L16142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16142)

```diff
-                     ZM(Me.p75)
+                     UA(Rt.p75)
```

#### 1562. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16144` → after: `L16239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16239) · [Before (L16144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16144)

```diff
-                       Za(Me.players)
+                       Ub(Rt.players)
```

#### 1563. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16147` → after: `L16242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16242) · [Before (L16147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16147)

```diff
-                       le("players")
+                       Lt("players")
```

#### 1564. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16150` → after: `L16245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16245) · [Before (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16150)

```diff
-                       ee
+                       tt
```

#### 1565. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16153` → after: `L16248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16248) · [Before (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16153)

```diff
-                     2 * Me.count > Me.total ? le("most happen near") : le("lots happen near")
+                     2 * Rt.count > Rt.total ? Lt("most happen near") : Lt("lots happen near")
```

#### 1566. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16156` → after: `L16251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16251) · [Before (L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16156)

```diff
-                     Me.x + ee
+                     Rt.x + tt
```

#### 1567. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16158` → after: `L16253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16253) · [Before (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16158)

```diff
-                     Me.z + ee
+                     Rt.z + tt
```

#### 1568. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16160` → after: `L16255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16255) · [Before (L16160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16160)

```diff
-                     le("this week")
+                     Lt("this week")
```

#### 1569. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16163-L16166` → after: `L16258-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16258-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16258-L16261) · [Before (L16163-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16163-L16166)

```diff
-                     function(ee, Qe) {
-                       const je = Qe > 0 ? Math.round(ee / Qe * 100) : 0;
-                       return String(ee > 0 ? Math.max(1, je) : 0)
-                     }(Me.count, Me.total)
+                     function(tt, pt) {
+                       const ht = pt > 0 ? Math.round(tt / pt * 100) : 0;
+                       return String(tt > 0 ? Math.max(1, ht) : 0)
+                     }(Rt.count, Rt.total)
```

#### 1570. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16169` → after: `L16264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16264) · [Before (L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16169)

```diff
-                     le("of every 100 in the past week happened at")
+                     Lt("of every 100 in the past week happened at")
```

#### 1571. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16172` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16267) · [Before (L16172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16172)

```diff
-                     Me.x
+                     Rt.x
```

#### 1572. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16175` → after: `L16270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16270) · [Before (L16175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16175)

```diff
-                     le("to")
+                     Lt("to")
```

#### 1573. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16178` → after: `L16273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16273) · [Before (L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16178)

```diff
-                     Me.x + ee
+                     Rt.x + tt
```

#### 1574. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16180` → after: `L16275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16275) · [Before (L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16180)

```diff
-                     Me.z
+                     Rt.z
```

#### 1575. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16183` → after: `L16278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16278) · [Before (L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16183)

```diff
-                     le("to")
+                     Lt("to")
```

#### 1576. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16186` → after: `L16281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16281) · [Before (L16186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16186)

```diff
-                     Me.z + ee
+                     Rt.z + tt
```

#### 1577. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16188-L16190` → after: `L16283-L16285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16283-L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16283-L16285) · [Before (L16188-L16190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16188-L16190)

```diff
-                   `}}}je(8496);const Wh=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,Ch=/(\d+(?:\.\d+)?)\s?%/g,yh=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
-                     ",uh=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Vh}`,"
-                     g "),Zh=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
+                   `}}}ht(8841);const yB=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,NB=/(\d+(?:\.\d+)?)\s?%/g,wB=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|d … [truncated]
+                     ",hD=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${pD}`,"
+                     g "),LD=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+pl … [truncated]
```

#### 1578. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16206` → after: `L16301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16301) · [Before (L16206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16206)

```diff
-                     `]$/g,"")})),...(null!==(Qe=ee.calls)&&void 0!==Qe?Qe:[]).flatMap((ee=>{let{strings:Qe}=ee;return Qe})),...(null!==(je=ee.messages)&&void 0!==je?je:[]).map((ee=>{let{text:Qe}=ee;return Qe})),...ee.playerText,...ee.events.flatMap((ee=>{let{eventType:Qe,values:j … [truncated]
+                     `]$/g,"")})),...(null!==(pt=tt.calls)&&void 0!==pt?pt:[]).flatMap((tt=>{let{strings:pt}=tt;return pt})),...(null!==(ht=tt.messages)&&void 0!==ht?ht:[]).map((tt=>{let{text:pt}=tt;return pt})),...tt.playerText,...tt.events.flatMap((tt=>{let{eventType:pt,values:h … [truncated]
```

#### 1579. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16211` → after: `L16306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16306) · [Before (L16211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16211)

```diff
-                     }( ? ![\\w$])`).test(ee)||(0,Ia.g)(ee,new RegExp(`
+                     }( ? ![\\w$])`).test(tt)||(0,zA.g)(tt,new RegExp(`
```

#### 1580. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16215` → after: `L16310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16310) · [Before (L16215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16215)

```diff
-                     s *= ( ? ![ => ])`),Ia.s).length>0||ow(ee,Qe)||new RegExp(`( ? : ^ | [{
+                     s *= ( ? ![ => ])`),zA.l).length>0||rr(tt,pt)||new RegExp(`( ? : ^ | [{
```

#### 1581. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16221` → after: `L16316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16316) · [Before (L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16221)

```diff
-                         `,"m").test(ee)}const rG=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,oG=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                         `,"m").test(tt)}const rD=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,fD=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1582. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16238` → after: `L16333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16333) · [Before (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16238)

```diff
-                               const le = [...Qe.playerText, ...(null !== (je = Qe.messages) && void 0 !== je ? je : []).map((ee => {
+                               const Lt = [...pt.playerText, ...(null !== (ht = pt.messages) && void 0 !== ht ? ht : []).map((tt => {
```

#### 1583. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16247-L16248` → after: `L16342-L16343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16342-L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16342-L16343) · [Before (L16247-L16248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16247-L16248)

```diff
-                                 const ee = null !== (ae = null !== (Re = null !== (ne = Ye[1]) && void 0 !== ne ? ne : Ye[2]) && void 0 !== Re ? Re : Ye[3]) && void 0 !== ae ? ae : Ye[4];
-                                 for (const [Qe] of(0, Ia.g)(ee, rG, (0, Ia.o)("\\w/:."))) {
+                                 const tt = null !== (At = null !== (bt = null !== (Ut = Gt[1]) && void 0 !== Ut ? Ut : Gt[2]) && void 0 !== bt ? bt : Gt[3]) && void 0 !== At ? At : Gt[4];
+                                 for (const [pt] of(0, zA.g)(tt, rD, (0, zA.k)("\\w/:."))) {
```

#### 1584. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16257` → after: `L16352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16352) · [Before (L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16257)

```diff
-                               return `(?:${ee.split("|").map((ee=>`[${ee[0].toUpperCase()}${ee[0]}]${ee.slice(1)}`)).join("|")})`
+                               return `(?:${tt.split("|").map((tt=>`[${tt[0].toUpperCase()}${tt[0]}]${tt.slice(1)}`)).join("|")})`
```

#### 1585. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16262` → after: `L16357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16357) · [Before (L16262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16262)

```diff
-                               PG = `${NG}(?:\\s+(?:${NG}|\\d{1,3}))*`,
+                               YD = `${QD}(?:\\s+(?:${QD}|\\d{1,3}))*`,
```

#### 1586. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16267-L16269` → after: `L16362-L16364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16362-L16364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16362-L16364) · [Before (L16267-L16269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16267-L16269)

```diff
-                               SG = new RegExp(`\\b${wG}\\s+${fG}the\\s+((?:(?:${vG})\\s+){1,3}(?:[a-z]+\\s+)?(?:${mG}))\\b`, "gi"),
-                               hG = new RegExp(`\\b${wG}\\s+${fG}(?:(the|a|an)\\s+)?(${PG}(?:\\s+(?:${mG}))?)(?![\\w'\u2019-])`, "g"),
-                               GG = new RegExp(`\\b${AG("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${PG}(?:\\s+(?:${mG}))?|(?:( … [truncated]
+                               jD = new RegExp(`\\b${oD}\\s+${ID}the\\s+((?:(?:${CD})\\s+){1,3}(?:[a-z]+\\s+)?(?:${BD}))\\b`, "gi"),
+                               lD = new RegExp(`\\b${oD}\\s+${ID}(?:(the|a|an)\\s+)?(${YD}(?:\\s+(?:${BD}))?)(?![\\w'\u2019-])`, "g"),
+                               XD = new RegExp(`\\b${qD("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${YD}(?:\\s+(?:${BD}))?|(?:( … [truncated]
```

#### 1587. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16281` → after: `L16376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16376) · [Before (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16281)

```diff
-                               return (null !== (Qe = null === (je = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(ee)) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : "").trim()
+                               return (null !== (pt = null === (ht = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(tt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : "").trim()
```

#### 1588. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16285` → after: `L16380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16380) · [Before (L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16285)

```diff
-                               return ee.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((ee => "" !== ee)).map((ee => ee.length > 4 && ee.endsWith("ies") ? `${ee.slice(0,-3)}y` : ee.length > 3 && /[^s]s$/.test(ee) ? ee.slice(0, -1) : ee))
+                               return tt.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((tt => "" !== tt)).map((tt => tt.length > 4 && tt.endsWith("ies") ? `${tt.slice(0,-3)}y` : tt.length > 3 && /[^s]s$/.test(tt) ? tt.slice(0, -1) : tt))
```

#### 1589. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16289-L16290` → after: `L16384-L16385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16384-L16385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16384-L16385) · [Before (L16289-L16290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16289-L16290)

```diff
-                               const je = Qe.map((ee => ee.length > 2 && /[^aeiou]y$/.test(ee) ? `${ba(ee.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(ee) ? `${ba(ee.slice(0,-1))}(?:e?s|e)?` : `${ba(ee)}(?:e?s)?`)).join("[\\s_-]*");
-                               return (0, Ia.g)(ee, new RegExp(`${je}(?![a-z\\d])`), (0, Ia.o)("a-z\\d")).length > 0
+                               const ht = pt.map((tt => tt.length > 2 && /[^aeiou]y$/.test(tt) ? `${SA(tt.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(tt) ? `${SA(tt.slice(0,-1))}(?:e?s|e)?` : `${SA(tt)}(?:e?s)?`)).join("[\\s_-]*");
+                               return (0, zA.g)(tt, new RegExp(`${ht}(?![a-z\\d])`), (0, zA.k)("a-z\\d")).length > 0
```

#### 1590. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16299` → after: `L16394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16394) · [Before (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16299)

```diff
-                                 ae = new RegExp(`^(?:${mG})$`).test(Me) && je.length > 1 ? je.slice(0, -1) : je,
+                                 At = new RegExp(`^(?:${BD})$`).test(Rt) && ht.length > 1 ? ht.slice(0, -1) : ht,
```

#### 1591. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16323` → after: `L16418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16418) · [Before (L16323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16323)

```diff
-                               if ((null !== (je = ee.match(/[A-Za-z][\w'-]*/g)) && void 0 !== je ? je : []).length >= 3 && ! function(ee) {
+                               if ((null !== (ht = tt.match(/[A-Za-z][\w'-]*/g)) && void 0 !== ht ? ht : []).length >= 3 && ! function(tt) {
```

#### 1592. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16325` → after: `L16420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16420) · [Before (L16325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16325)

```diff
-                                   const je = null !== (Qe = ee.replace(zG, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== Qe ? Qe : [],
+                                   const ht = null !== (pt = tt.replace(PD, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== pt ? pt : [],
```

#### 1593. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16332` → after: `L16427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16427) · [Before (L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16332)

```diff
-                                   if ((!/^[A-Z]/.test(Re[0]) || LG.test(ee.slice(0, Re.index))) && yG(Qe)) Me(Qe, Re.index + Re[0].length - Qe.length, null !== (ae = Re[1]) && void 0 !== ae ? ae : null)
+                                   if ((!/^[A-Z]/.test(bt[0]) || gD.test(tt.slice(0, bt.index))) && wD(pt)) Rt(pt, bt.index + bt[0].length - pt.length, null !== (At = bt[1]) && void 0 !== At ? At : null)
```

#### 1594. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16339` → after: `L16434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16434) · [Before (L16339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16339)

```diff
-                               const je = null !== (Qe = JG(ee).pop()) && void 0 !== Qe ? Qe : "";
+                               const ht = null !== (pt = ZD(tt).pop()) && void 0 !== pt ? pt : "";
```

#### 1595. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16348` → after: `L16443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16443) · [Before (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16348)

```diff
-                                   je.push(null !== (le = null !== (Me = Qe[1]) && void 0 !== Me ? Me : Qe[2]) && void 0 !== le ? le : Qe[3])
+                                   ht.push(null !== (Lt = null !== (Rt = pt[1]) && void 0 !== Rt ? Rt : pt[2]) && void 0 !== Lt ? Lt : pt[3])
```

#### 1596. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16354` → after: `L16449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16449) · [Before (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16354)

```diff
-                                 je.push(null !== (ae = Re[1]) && void 0 !== ae ? ae : Re[2])
+                                 ht.push(null !== (At = bt[1]) && void 0 !== At ? At : bt[2])
```

#### 1597. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16386` → after: `L16481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16481) · [Before (L16386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16386)

```diff
-                               const je = null !== (Qe = JG(ee).pop()) && void 0 !== Qe ? Qe : "";
+                               const ht = null !== (pt = ZD(tt).pop()) && void 0 !== pt ? pt : "";
```

#### 1598. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16402-L16403` → after: `L16497-L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16497-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16497-L16498) · [Before (L16402-L16403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16402-L16403)

```diff
-                                 ie = null === (le = null === oe ? null !== (Me = null === Ke || void 0 === Ke ? void 0 : Ke[2]) && void 0 !== Me ? Me : null === Ke || void 0 === Ke ? void 0 : Ke[3] : null !== (ae = null !== (Re = oe[1]) && void 0 !== Re ? Re : oe[2]) && void 0 != … [truncated]
-                                 Ae = (null !== (ne = null !== (Ye = null === oe || void 0 === oe ? void 0 : oe[4]) && void 0 !== Ye ? Ye : null === Ke || void 0 === Ke ? void 0 : Ke[1]) && void 0 !== ne ? ne : "").toLowerCase();
+                                 Tt = null === (Lt = null === kt ? null !== (Rt = null === mt || void 0 === mt ? void 0 : mt[2]) && void 0 !== Rt ? Rt : null === mt || void 0 === mt ? void 0 : mt[3] : null !== (At = null !== (bt = kt[1]) && void 0 !== bt ? bt : kt[2]) && void 0 != … [truncated]
+                                 Ot = (null !== (Ut = null !== (Gt = null === kt || void 0 === kt ? void 0 : kt[4]) && void 0 !== Gt ? Gt : null === mt || void 0 === mt ? void 0 : mt[1]) && void 0 !== Ut ? Ut : "").toLowerCase();
```

#### 1599. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16409` → after: `L16504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16504) · [Before (L16409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16409)

```diff
-                                 return [...Qe.names.filter((ee => (0, Ia.g)(Qe.gameText, new RegExp(`${ba(ee.toLowerCase())}(?![\\w$])`), (0, Ia.o)("\\w$")).length > 0)), ...(null !== (fe = null === je || void 0 === je ? void 0 : je.events) && void 0 !== fe ? fe : []).flatMap((ee … [truncated]
+                                 return [...pt.names.filter((tt => (0, zA.g)(pt.gameText, new RegExp(`${SA(tt.toLowerCase())}(?![\\w$])`), (0, zA.k)("\\w$")).length > 0)), ...(null !== (ft = null === ht || void 0 === ht ? void 0 : ht.events) && void 0 !== ft ? ft : []).flatMap((tt … [truncated]
```

#### 1600. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16414` → after: `L16509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16509) · [Before (L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16414)

```diff
-                                 })), ...(null !== (Ne = null === je || void 0 === je ? void 0 : je.calls) && void 0 !== Ne ? Ne : []).flatMap((ee => {
+                                 })), ...(null !== (Kt = null === ht || void 0 === ht ? void 0 : ht.calls) && void 0 !== Kt ? Kt : []).flatMap((tt => {
```

#### 1601. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L16428` → after: `L16523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R16523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L16523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L16523) · [Before (L16428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L16428)

```diff
-                               return [...Qe.texts, ...(null !== (re = null === je || void 0 === je ? void 0 : je.messages) && void 0 !== re ? re : []).map((ee => {
+                               return [...pt.texts, ...(null !== (et = null === ht || void 0 === ht ? void 0 : ht.messages) && void 0 !== et ? et : []).map((tt => {
```
