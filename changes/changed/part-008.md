# Changed — Bundle Modifications Report (Part 008 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `8 / 92` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 63. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1518-L1534` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L495) · [Before (L1518-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1518-L1534)

```diff
-       var Bh;
-       return null !== (Bh = (0, kh.m)(bh)) && void 0 !== Bh ? Bh : Zh[hh]
-     }
- 
-     function nh(hh) {
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: Zh[hh],
-         price: String(xh.C[hh].min)
-       }
-     }
- 
-     function oh(hh) {
-       var bh;
- ... (1 more removed lines; see GitHub link above)
+       xm.heading = mm.heading, xm.pitch = mm.pitch
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1537-L1548` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L498-L500) · [Before (L1537-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1537-L1548)

```diff
-     function Wh(hh) {
-       const bh = oh(hh);
-       return null === bh ? {
-         ...nh(hh.kind),
-         sku: hh.sku
-       } : {
-         sku: hh.sku,
-         name: bh.name,
-         description: bh.description,
-         icon: bh.icon,
-         price: String(bh.price)
-       }
+     function Ym(mm, xm) {
+       const Qm = xm - mm;
+       return Qm - Om * Math.floor((Qm + Math.PI) / Om)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1552` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L504-L506) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1552)

```diff
-       return hh.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, xh.E).replace(/_+$/, "")
+       if (!Number.isFinite(mm)) return mm;
+       const xm = mm - Om * Math.floor(mm / Om);
+       return xm < Om ? xm : 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1555-L1557` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L509-L510) · [Before (L1555-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1555-L1557)

```diff
-     function Hh(hh) {
-       const bh = hh.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(bh) ? Number(bh.replace(/[,.']/g, "")) : NaN
+     function Km(mm, xm) {
+       return mm + Ym(mm, xm)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1561-L1566` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L514) · [Before (L1561-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1561-L1566)

```diff
-       return {
-         name: hh.name.trim(),
-         description: hh.description.trim(),
-         icon: hh.icon,
-         price: Hh(hh.price)
-       }
+       return Math.max(-am, Math.min(am, mm))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1570-L1578` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L518-L519) · [Before (L1570-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1570-L1578)

```diff
-       const kh = {};
-       null !== Bh && ((0, xh.M)(bh.sku) ? Bh.some((hh => hh.sku === bh.sku)) && (kh.sku = "creatorMonetise:skuTaken") : kh.sku = "" === bh.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const Oh = bh.name.trim();
-       "" === Oh ? kh.name = "creatorMonetise:nameMissing" : Oh.length > xh.A && (kh.name = "creatorMonetise:nameTooLong"), bh.description.trim().length > xh.o && (kh.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: vh,
-         max: Zh
-       } = xh.C[hh], Rh = Hh(bh.price);
-       return Rh >= vh && Rh <= Zh || (kh.price = `creatorMonetise:priceRange_${hh}`), (0, Vh.n)(bh.icon) || (kh.icon = "creatorMonetise:iconMissing"), kh
+       const am = Math.cos(xm);
+       return Qm[0] = am * Math.sin(mm), Qm[1] = -Math.sin(xm), Qm[2] = am * Math.cos(mm), Qm
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1581-L1583` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L522-L524) · [Before (L1581-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1581-L1583)

```diff
-     function Xh(hh, bh) {
-       const Bh = oh(hh);
-       return null !== Bh && 0 === (0, Oh.g)(Bh, bh).length
+     function Fm(mm, xm, Qm, am) {
+       const Xm = Math.sqrt(mm * mm + Qm * Qm);
+       return Xm < nm && Math.abs(xm) < nm || (Xm >= nm && (am.heading = Math.atan2(mm, Qm)), am.pitch = ym(Math.atan2(-xm, Xm) + 0)), am
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1587-L1601` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L528) · [Before (L1587-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1587-L1601)

```diff
-       return null !== hh && Xh(hh, th(bh))
-     }
- 
-     function mh(hh) {
-       switch (hh.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${hh.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", hh), "creatorMonetise:saveFailed"
+       return Fm(mm[0], mm[1], mm[2], xm)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1604-L1629` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L531-L532) · [Before (L1604-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1604-L1629)

```diff
-     function wh(hh, bh) {
-       if ("invalid" === hh.outcome) switch (hh.problem) {
-         case "name":
-         case "description":
-         case "price":
-         case "icon":
-         case "sku":
-           return {
-             field: hh.problem, key: `creatorMonetise:invalid_${hh.problem}`
-           };
-         case "membershipPrice":
-           return {
-             field: "price", key: "creatorMonetise:membershipPriceLocked"
-           };
-         case "kindChange":
-           return {
- ... (10 more removed lines; see GitHub link above)
+     function Vm(mm, xm, Qm) {
+       return Fm(xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2], Qm)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1632` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L535) · [Before (L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1632)

```diff
-   10245: (hh, bh, Bh) => {
+   43094: (mm, xm, Qm) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1634-L1635` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L537-L540) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1634-L1635)

```diff
-       c: () => kh,
-       f: () => Vh
+       e: () => em,
+       f: () => cm,
+       g: () => ym,
+       h: () => Km
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1637` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L542-L547) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1637)

```diff
-     var xh = Bh(10251);
+     var am = Qm(42797);
+     const Xm = -10 * Math.PI / 180,
+       Om = 80 * Math.PI / 180,
+       nm = 10 * Math.PI / 180;
+     let gm = 0,
+       Ym = 0;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1639-L1640` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L549-L551) · [Before (L1639-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1639-L1640)

```diff
-     function Vh(hh, bh) {
-       return hh.some((hh => hh.sku === bh.sku)) ? hh.map((hh => hh.sku === bh.sku ? bh : hh)) : [...hh, bh]
+     function cm(mm, xm, Qm) {
+       const Xm = Qm * am.f;
+       gm += mm * Xm, Ym += xm * Xm
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1644` → after: `L555-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L555-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L555-L604) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1644)

```diff
-       return hh.reduce(((hh, bh) => hh + bh.products.filter(xh.m).length), 0)
+       mm.dragHeading = gm, mm.dragPitch = Ym, gm = 0, Ym = 0
+     }
+ 
+     function ym() {
+       gm = 0, Ym = 0
+     }
+     class em {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(mm) {
+         var xm, Qm;
+         const Xm = null !== (xm = mm.dragHeading) && void 0 !== xm ? xm : 0,
+           Om = null !== (Qm = mm.dragPitch) && void 0 !== Qm ? Qm : 0;
+         if (this.framePitch = 0, !Number.isFinite(Xm) || !Number.isFinite(Om) || 0 === Xm && 0 === Om) return;
+         this.yaw = (0, am.v)(0, this.yaw + Xm);
+ ... (34 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1647` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L607) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1647)

```diff
-   10262: (hh, bh, Bh) => {
+   43091: (mm, xm, Qm) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1649-L1651` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L609-L611) · [Before (L1649-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1649-L1651)

```diff
-       c: () => nh,
-       f: () => th,
-       i: () => vh,
+       d: () => nm,
+       e: () => Xm,
+       h: () => Om,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1653` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L613-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L613-L615) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1653)

```diff
-       m: () => Xh
+       l: () => Km,
+       m: () => ym,
+       q: () => Ym
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1655-L1658` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L617-L620) · [Before (L1655-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1655-L1658)

```diff
-     var xh = Bh(10266),
-       Vh = Bh(10274),
-       kh = Bh(10125);
-     const Oh = 120;
+     const am = [0, 0, 1, 1],
+       Xm = [.42, 0, 1, 1],
+       Om = [0, 0, .58, 1],
+       nm = [.42, 0, .58, 1];
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1661` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L623) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1661)

```diff
-       return hh.replace(/-/g, " ")
+       return Math.min(1, Math.max(0, mm))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1664-L1665` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L626-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L626-L629) · [Before (L1664-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1664-L1665)

```diff
-     function Zh(hh) {
-       return vh(hh.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Ym(mm, xm, Qm) {
+       const am = 1 - Qm,
+         Xm = Qm * Qm;
+       return 3 * (am * am) * Qm * mm + 3 * am * Xm * xm + Xm * Qm
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1668-L1678` → after: `L632-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L632-L634) · [Before (L1668-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1668-L1678)

```diff
-     function Rh(hh, bh) {
-       const Bh = [
-         [],
-         [],
-         []
-       ];
-       for (const xh of hh) {
-         const hh = vh(xh.toLowerCase()),
-           Vh = hh.indexOf(bh); - 1 !== Vh && Bh[hh === bh ? 0 : 0 === Vh || " " === hh[Vh - 1] ? 1 : 2].push(xh)
-       }
-       return Bh
+     function cm(mm, xm, Qm) {
+       const am = 1 - Qm;
+       return 3 * (am * am) * mm + 6 * am * Qm * (xm - mm) + 3 * (Qm * Qm) * (1 - xm)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1682-L1686` → after: `L638-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L638-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L638-L651) · [Before (L1682-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1682-L1686)

```diff
-       if ("" === bh) {
-         const bh = "items" === hh ? (0, xh.c)() : Vh.g;
-         return {
-           shown: "items" === hh ? bh.slice(0, Oh) : bh,
-           total: bh.length
+       const Qm = gm(mm);
+       if (0 === Qm || 1 === Qm) return Qm;
+       const am = gm(xm[0]),
+         Xm = xm[1],
+         Om = gm(xm[2]),
+         nm = xm[3];
+       if (am === Xm && Om === nm) return Qm;
+       let Km = Qm,
+         ym = !1;
+       for (let em = 0; em < 8; em++) {
+         const mm = Ym(am, Om, Km) - Qm;
+         if (Math.abs(mm) < 1e-6) {
+           ym = !0;
+           break
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1689-L1699` → after: `L657-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L657-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L657-L665) · [Before (L1689-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1689-L1699)

```diff
-       const Bh = Rh((0, xh.c)(), bh),
-         kh = Rh(Vh.g, bh),
-         vh = [];
-       let Zh = Oh;
-       for (let xh = 0; xh < Bh.length; xh++) {
-         const hh = Bh[xh].slice(0, Zh);
-         Zh -= hh.length, vh.push(...kh[xh], ...hh)
-       }
-       return {
-         shown: vh,
-         total: Bh.flat().length + kh.flat().length
+       if (!ym) {
+         let mm = 0,
+           xm = 1;
+         Km = Qm;
+         for (let Xm = 0; Xm < 12; Xm++) {
+           const Xm = Ym(am, Om, Km);
+           if (Math.abs(Xm - Qm) < 1e-6) break;
+           Qm > Xm ? mm = Km : xm = Km, Km = (mm + xm) / 2
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1704-L1712` → after: `L671-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L671-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L671-L681) · [Before (L1704-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1704-L1712)

```diff
-       return Zh(hh).split(" ").map((hh => hh.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
-     }
-     const Wh = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
- 
-     function Th(hh) {
-       const bh = new Map;
-       for (const Bh of hh) {
-         const hh = oh(Bh).join(" ");
-         bh.has(hh) || bh.set(hh, Bh)
+       switch (mm) {
+         case "linear":
+           return am;
+         case "easeIn":
+           return Xm;
+         case "easeOut":
+           return Om;
+         case "easeInOut":
+           return nm;
+         default:
+           return mm
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1719-L1722` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L697) · [Before (L1719-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1719-L1722)

```diff
-       return Hh ??= {
-         items: Th((0, xh.c)()),
-         symbols: Th(Vh.g.filter((hh => Wh.has(hh))))
-       }, Hh
+       am = performance.now()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1726-L1734` → after: `L706-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L706-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L706-L728) · [Before (L1726-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1726-L1734)

```diff
-       for (let Bh = hh.length; Bh > 0; Bh--)
-         for (let xh = hh.length - Bh; xh >= 0; xh--) {
-           const Vh = hh.slice(xh, xh + Bh),
-             Oh = Vh[Bh - 1];
-           for (const hh of new Set([(0, kh.g)(Oh), Oh])) {
-             const Bh = bh.get([...Vh.slice(0, -1), hh].join(" "));
-             if (void 0 !== Bh) return Bh
-           }
-         }
+       return mm.size === xm.size && [...mm].every((mm => xm.has(mm)))
+     }
+     Qm.d(xm, {
+       e: () => am
+     })
+   },
+   42804: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       c: () => gm,
+       d: () => nm
+     });
+     const am = 4;
+     let Xm = null;
+ 
+     function Om(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1737-L1743` → after: `L731-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L731-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L731-L736) · [Before (L1737-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1737-L1743)

```diff
-     function Xh(hh) {
-       var bh, Bh;
-       const {
-         items: xh,
-         symbols: Vh
-       } = th(), kh = oh(hh);
-       return null !== (bh = null !== (Bh = fh(kh, xh)) && void 0 !== Bh ? Bh : fh(kh, Vh)) && void 0 !== bh ? bh : null
+     function gm(mm, xm, Qm, Om) {
+       const nm = function(mm, xm) {
+         return "randomCannon" === mm || "randomFirecracker" === mm ? "explosion" : mm.startsWith("gun") ? /_shot_|^headshot/.test(xm) ? "combat" : null : mm.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(xm) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(mm, xm);
+       if (null === nm || !Xm) return;
+       Qm * Qm + Om * Om >= am && Xm(nm, Math.PI / 2 - Math.atan2(Om, Qm))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1746` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L739) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1746)

```diff
-   10453: (hh, bh, Bh) => {
+   13691: (mm, xm, Qm) => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1748` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L741) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1748)

```diff
-       e: () => Rh,
+       d: () => Xm,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1750-L1757` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L743-L744) · [Before (L1750-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1750-L1757)

```diff
-       h: () => Vh,
-       j: () => oh,
-       k: () => kh,
-       o: () => nh,
-       r: () => vh,
-       s: () => Oh,
-       w: () => Zh,
-       z: () => Th
+       i: () => gm,
+       k: () => Ym
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1759` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L746-L748) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1759)

```diff
-     var xh = Bh(10251);
+     var am = Qm(23);
+     const Xm = "touchSprintChanged";
+     let Om = !0;
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1761-L1763` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L750-L751) · [Before (L1761-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1761-L1763)

```diff
-     function Vh(hh, bh) {
-       const Bh = [];
-       return "disabled" === hh.status ? Bh.push(hh.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === hh.status || "pendingReview" === hh.status && !bh) && Bh.push(hh.status), null === hh.draft || null === hh.live || bh ? kh(hh) && Bh.push("changeRejected … [truncated]
+     function nm() {
+       return Om
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1767` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L755) · [Before (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1767)

```diff
-       return ("approved" === hh.status || "disabled" === hh.status) && null !== hh.rejectionReason
+       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1770-L1771` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L758-L759) · [Before (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1770-L1771)

```diff
-     function Oh(hh) {
-       return null !== hh.rejectionReason
+     function Ym(mm, xm) {
+       return null !== mm && null !== xm && mm > xm
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1775` → after: `L772-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L772-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L772-L776) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1775)

```diff
-       return "disabled" === hh.status && !hh.disabledByDeveloper
+       let {
+         action: xm,
+         flags: Qm
+       } = mm;
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1779` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L781-L783) · [Before (L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1779)

```diff
-       return "disabled" === hh.status && hh.disabledByDeveloper
+       return nm.add(mm), () => {
+         nm.delete(mm)
+       }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1782-L1783` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L786-L796) · [Before (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1782-L1783)

```diff
-     function Rh(hh, bh) {
-       return bh ? Zh(hh) : vh(hh)
+     function Ym(mm) {
+       const xm = Xm.e[255 & mm];
+       if (void 0 === xm) return;
+       const Qm = mm >>> 8 & 255,
+         Om = {
+           action: xm,
+           down: 0 !== (Qm & am.c.Down),
+           flags: Qm,
+           press: mm >>> 16
+         };
+       for (const am of nm) am(Om)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1787` → after: `L817-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L817-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L817-L819) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1787)

```diff
-       return "approved" === hh.status || Rh(hh, bh) || bh && vh(hh)
+       if (cm = 0 !== mm || 0 !== xm, (0, nm.c)() && cm) return !1;
+       const Qm = (0, Om.q)(Xm.i.Joystick, 0, mm, xm, 0);
+       return Qm && (Km[0] = mm, Km[1] = xm), Qm
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1790-L1791` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L822-L823) · [Before (L1790-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1790-L1791)

```diff
-     function oh(hh) {
-       return (0, xh.m)(hh) || nh(hh, !0)
+     function em() {
+       return cm
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1794-L1797` → after: `L826-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L826-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L826-L832) · [Before (L1794-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1794-L1797)

```diff
-       rejected: 0,
-       pendingReview: 1,
-       approved: 2,
-       disabled: 3
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1801-L1807` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L836) · [Before (L1801-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1801-L1807)

```diff
-       return [...hh].sort(((hh, bh) => {
-         const Bh = Oh(hh) ? 0 : 1,
-           Vh = Oh(bh) ? 0 : 1,
-           kh = (0, xh.m)(hh) ? 0 : 1,
-           vh = (0, xh.m)(bh) ? 0 : 1;
-         return Bh - Vh || Wh[hh.status] - Wh[bh.status] || kh - vh || (hh.sku < bh.sku ? -1 : hh.sku > bh.sku ? 1 : 0)
-       }))
+       return mm.classList.contains("TouchKeyHit") && Dm() ? null : mm.firstElementChild
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1816-L1870` → after: `L839-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L839-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L839-L842) · [Before (L1816-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1816-L1870)

```diff
-     function th(hh, bh) {
-       return Hh.filter((Bh => hh[Bh] !== bh[Bh]))
-     }
-   },
-   10240: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => oh,
-       D: () => Rh,
-       H: () => Zh,
-       J: () => ih,
-       K: () => Yh,
-       L: () => lh,
-       N: () => Hh,
-       c: () => nh,
-       e: () => Ch,
-       i: () => Kh,
- ... (39 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       return mm.classList.contains("TouchKeyHit") && !mm.classList.contains("CanvasZone") ? {
+         whole: !Dm(),
+         keyBox: null
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1872-L1881` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L844-L845) · [Before (L1872-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1872-L1881)

```diff
-         cursor: bh,
-         schematicId: Bh
-       }, {
-         retries: 2
-       });
-       if ("ok" !== xh.outcome) throw new Error(`Creator products on sale answered ${xh.outcome}`);
-       return {
-         items: xh.items,
-         gamesWithMore: xh.gamesWithMore,
-         cursor: xh.cursor
+         whole: !1,
+         keyBox: um(bm(mm))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1885-L1971` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L849-L850) · [Before (L1885-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1885-L1971)

```diff
-     function Hh(hh) {
-       const {
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, kh.e)();
-       return (0, Oh.d)((async () => {
-         const Bh = await Vh.c.makeSocialApiRequest("/social/creator-sales/summary", bh, {
-           schematicId: hh
-         }, {
-           retries: 2
-         });
-         if ("ok" !== Bh.outcome) throw new Error(`Creator sales summary answered ${Bh.outcome}`);
-         return Bh.summary
-       }), [bh, hh], !Bh, "Failed to load creator sales")
-     }
-     async function th(hh, bh, Bh) {
- ... (71 more removed lines; see GitHub link above)
+     function Dm() {
+       return document.documentElement.classList.contains(gm.p)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1975-L2021` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L854-L856) · [Before (L1975-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L1975-L2021)

```diff
-       const {
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, kh.e)(), [Vh, Zh] = (0, Oh.g)((async () => await Ch(bh, hh)), [bh, hh], !Bh, "Failed to load creator products", {
-         keepOnReload: bh => bh.schematicId === hh
-       });
-       return {
-         state: Vh,
-         onProduct: (0, xh.useCallback)((hh => {
-           Zh((bh => ({
-             ...bh,
-             products: (0, vh.f)(bh.products, hh)
-           })))
-         }), [Zh]),
-         onDeleted: (0, xh.useCallback)((hh => {
-           Zh((bh => {
- ... (31 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLElement) || mm.offsetWidth <= 0 || mm.offsetHeight <= 0 ? null : {
+         width: mm.offsetWidth,
+         height: mm.offsetHeight
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2032-L2044` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L861-L862) · [Before (L2032-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2032-L2044)

```diff
-       const Bh = new Date(bh).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, xh.g)(hh, "creatorPayout:salesTitle", bh, {
-         day: "numeric",
-         month: "short",
-         year: Bh,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
-     }
-   },
-   10470: (hh, bh, Bh) => {
-     function xh(hh, bh, Bh, xh) {
-       return Bh && xh ? hh("creatorPayout:buyerYou") : null !== bh && void 0 !== bh ? bh : hh("creatorPayout:buyerDeleted")
+       const Qm = mm => Math.min(65535, Math.round(4 * mm));
+       return (Qm(mm) | Qm(xm) << 16) >>> 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2073-L2078` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L866-L869) · [Before (L2073-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2073-L2078)

```diff
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
+       return {
+         x: mm.left + mm.width / 2,
+         y: mm.top + mm.height / 2,
+         radius: Math.min(mm.width, mm.height) / 2
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2082-L2109` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L872-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L872-L874) · [Before (L2082-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2082-L2109)

```diff
-     Bh.d(bh, {
-       e: () => kh,
-       g: () => xh
-     });
-     const Vh = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     const Jm = new class {
+       constructor(mm) {
+         this.write = mm, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2111-L2232` → after: `L876-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L876-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L876-L908) · [Before (L2111-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2111-L2232)

```diff
-   },
-   10438: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh
-     });
-     const xh = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (106 more removed lines; see GitHub link above)
+       set(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         xm ? this.elements.set(mm, {
+           element: xm,
+           hidden: Qm
+         }) : this.elements.delete(mm), this.measureOne(mm)
+       }
+       measure() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+         this.canvasLeft = mm.left, this.canvasTop = mm.top;
+         for (const xm of this.elements.keys()) this.measureOne(xm)
+       }
+       hitZone(mm, xm) {
+ ... (17 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2234-L2243` → after: `L910-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L910-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L910-L930) · [Before (L2234-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2234-L2243)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+         return Qm
+       }
+       measureOne(mm) {
+         const xm = this.shown(mm);
+         if (!xm) return void this.write(Xm.i.TouchZone, mm, 0, 0, 0);
+         const {
+           rect: Qm,
+           element: am
+         } = xm, Om = tm(Qm);
+         this.write(Xm.i.TouchZone, mm, Om.x - this.canvasLeft, Om.y - this.canvasTop, Pm(Qm.width, Qm.height));
+         const nm = um(bm(am));
+         this.write(Xm.i.TouchZone, 256 | mm, 0, 0, nm ? Pm(nm.width, nm.height) : 0)
+       }
+       shown(mm) {
+         const xm = this.elements.get(mm),
+           Qm = am.e.get("worldPanelHud");
+ ... (5 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2274` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L933-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L933-L936) · [Before (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2274)

```diff
-     }
+     }(Om.q);
+     (0, Ym.n)(gm.g, (() => {
+       Jm.measure()
+     }))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2276` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L938) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2276)

```diff
-   10266: (hh, bh, Bh) => {
+   39737: (mm, xm, Qm) => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2278` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L940-L941) · [Before (L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2278)

```diff
-       c: () => fh,
+       e: () => em,
+       f: () => nm,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2280-L2282` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L943-L944) · [Before (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2280-L2282)

```diff
-       i: () => Hh,
-       j: () => oh,
-       n: () => Wh
+       h: () => cm,
+       l: () => Ym
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2284-L2290` → after: `L946-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L946-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L946-L1021) · [Before (L2284-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2284-L2290)

```diff
-     var xh = Bh(10274),
-       Vh = Bh(10283),
-       kh = Bh(10281),
-       Oh = Bh(119);
-     const vh = new Set(["Air", "Unloaded", "temp"]),
-       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Rh = new Set(xh.g);
+     var am = Qm(135);
+     const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Om = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2294-L2302` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1025-L1027) · [Before (L2294-L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2294-L2302)

```diff
-       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
-     }
- 
-     function oh(hh) {
-       return Rh.has(hh)
-     }
- 
-     function Wh(hh) {
-       return nh(hh) || oh(hh)
+       return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
+         translationKey: ""
+       }
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2304` → after: `L1029-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1029-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1029-L1080) · [Before (L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2304)

```diff
-     const Th = ["SuperGem", "MemberCore"];
+     const gm = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+         min: 5,
+ ... (36 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2316-L2317` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1087-L1088) · [Before (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2316-L2317)

```diff
-       var bh, Bh;
-       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+       var xm;
+       return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2339-L2346` → after: `L1092-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1092-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1092-L1101) · [Before (L2339-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2339-L2346)

```diff
-       return "string" === typeof hh && Vh.test(hh)
-     }
-     const Oh = 40,
-       vh = 200,
-       Zh = {
-         product: {
-           min: 250,
-           max: 1e4
+       const xm = Math.sin(mm / 80),
+         Qm = mm => {
+           if (mm <= 0) return 0;
+           if (mm > 1) return 1;
+           let xm = 0;
+           const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let am = 0; am < Qm.length; am++) {
+             xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
+           }
+           return 72 * xm
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2348-L2358` → after: `L1103-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1103-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1103-L1119) · [Before (L2348-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2348-L2358)

```diff
-         membership: {
-           min: 1,
-           max: 10
-         }
-       },
-       Rh = {
-         product: 30,
-         membership: 5
-       },
-       nh = 100,
-       oh = 20;
+         am = .3 - .78 * xm,
+         Xm = .5 - .78 * xm,
+         Om = .6 - .7 * xm,
+         nm = .8 - .6 * xm;
+       let gm = Qm(am),
+         Ym = Qm(Xm) - gm,
+         cm = Qm(Om) - Ym - gm,
+         Km = Qm(nm) - cm - Ym - gm;
+       am < .041 && (Ym /= 1 - gm, cm /= 1 - gm, Km /= 1 - gm, gm = 0), Xm < .041 && (gm /= 1 - Ym, cm /= 1 - Ym, Km /= 1 - Ym, Ym = 0), Om < .041 && (gm /= 1 - cm, Ym /= 1 - cm, Km /= 1 - cm, cm = 0), nm < .041 && (gm /= 1 - Km, Ym /= 1 - Km, cm /= 1 - Km, Km = 0);
+       return {
+         commonProb: gm,
+         uncommonProb: Ym,
+         rareProb: cm,
+         epicProb: Km,
+         legendaryProb: 1 - (Km + cm + Ym + gm)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2361` → after: `L1122-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1122-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1122-L1144) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2361)

```diff
-       return void 0 !== hh.draft && null !== hh.draft && "rejected" !== hh.status
+       const {
+         commonProb: xm,
+         uncommonProb: Qm,
+         rareProb: am,
+         epicProb: Xm,
+         legendaryProb: Om
+       } = Km(mm);
+       return [{
+         item: "Tier 1",
+         weight: xm
+       }, {
+         item: "Tier 2",
+         weight: Qm
+       }, {
+         item: "Tier 3",
+         weight: am
+ ... (7 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2364-L2365` → after: `L1147-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1147-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1147-L1155) · [Before (L2364-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2364-L2365)

```diff
-     function Th(hh) {
-       return void 0 === hh.live || null === hh.live
+     function em(mm, xm) {
+       const {
+         min: Qm,
+         max: Xm
+       } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
+       return {
+         ...Km(Om),
+         level: Om
+       }
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2370` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1158) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2370)

```diff
-   10274: (hh, bh, Bh) => {
+   43041: (mm, xm, Qm) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2373-L2381` → after: `L1161-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1161-L1166) · [Before (L2373-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2373-L2381)

```diff
-       g: () => Vh
-     });
-     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10422: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh,
-       g: () => kh
+       g: () => Xm,
+       h: () => Ym,
+       k: () => Om,
+       o: () => cm,
+       p: () => am,
+       q: () => gm
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2383-L2385` → after: `L1168-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1168-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1168-L1189) · [Before (L2383-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/128.js#L2383-L2385)

```diff
-     var xh = Bh(10324);
-     const Vh = "Air",
-       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+       Om = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.IRON = 1] = "IRON", mm[mm.GOLD = 2] = "GOLD", mm[mm.DIAMOND = 3] = "DIAMOND", mm
+       }({}),
+       nm = function(mm) {
+         return mm[mm.YELLOW = 0] = "YELLOW", mm[mm.WHITE = 1] = "WHITE", mm[mm.RED = 2] = "RED", mm[mm.PURPLE = 3] = "PURPLE", mm[mm.PINK = 4] = "PINK", mm[mm.ORANGE = 5] = "ORANGE", mm[mm.MAGENTA = 6] = "MAGENTA", mm[mm.LIME = 7] = "LIME", mm[mm.LIGHT_GRAY = 8] = "LIGHT_GRAY", m … [truncated]
+       }({}),
+       gm = function(mm) {
+         return mm[mm.ROTATION_1 = 0] = "ROTATION_1", mm[mm.ROTATION_2 = 1] = "ROTATION_2", mm[mm.ROTATION_3 = 2] = "ROTATION_3", mm[mm.ROTATION_4 = 3] = "ROTATION_4", mm
+       }({}),
+       Ym = function(mm) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 712];
+ export const ids = [129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   55581: (hh, bh, Bh) => {
+   10361: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L6-L12)

```diff
-       c: () => Th,
-       g: () => Wh,
-       h: () => oh,
-       k: () => Rh,
-       o: () => Oh,
-       r: () => nh,
-       t: () => vh
+       b: () => em
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L8-L16) · [Before (L14-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L14-L34)

```diff
-     var xh = Bh(52),
-       Vh = Bh(55541),
-       kh = Bh(55549);
-     const Oh = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Vh.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (hh => {
-           this.setStatus(hh)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = hh => (this.listeners.add(hh), () => {
-           this.listeners.delete(hh)
-         })
-       }
-       setStatus(hh) {
-         this.status = hh;
-         for (const bh of this.listeners) bh()
- ... (5 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(1949),
+       nm = Qm(1807),
+       gm = Qm(1934),
+       Ym = Qm(8695),
+       cm = Qm(1394),
+       Km = Qm(7984),
+       ym = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L18-L118) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L36-L40)

```diff
-     function vh() {
-       const [hh, bh] = (0, xh.useState)(Oh.getStatus);
-       return (0, xh.useEffect)((() => (bh(Oh.getStatus()), Oh.subscribe((() => {
-         bh(Oh.getStatus())
-       })))), []), hh
+     function em(mm) {
+       let {
+         close: xm,
+         mode: Qm
+       } = mm;
+       const {
+         t: em,
+         selectedLanguage: Fm
+       } = (0, Xm.A)(), {
+         userContext: bm
+       } = (0, cm.d)(), [Vm, Dm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), [km, om] = (0, am.useState)(null), Sm = "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) ? Vm.agreement.versi … [truncated]
+         Jm(Sm)
+       }), [Sm]), sm = () => {
+         Pm((mm => mm + 1))
+       }, Gm = "refused" === (null === km || void 0 === km ? void 0 : km.kind) ? "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (Vm.agreement.version === km.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : km && "creatorMonetise:a … [truncated]
+       (0, am.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L130-L135) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L43-L45)

```diff
-     function Zh(hh, bh) {
-       const Bh = (0, kh.L)(hh.resetsAt, bh);
-       return null === Bh ? "" : ` ${Bh}.`
+     function nm(mm, xm, Qm) {
+       return "deletionPending" === Qm.reason ? mm("creatorMonetise:heldDeletionPending") : null === Qm.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
+         date: (0, am.f)(xm, "creatorMonetise:heldBannedUntil", Qm.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L139-L154) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L49-L61)

```diff
-       var bh;
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (hh.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,kh.e)((null!==(bh=hh.availableFrom)&&void 0!==bh?bh:Bh)-Bh)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${Zh(hh,Bh)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: xm
+       } = mm;
+       const {
+         t: Qm,
+         selectedLanguage: gm
+       } = (0, am.A)();
+       return null === xm.revokedAt && null !== xm.hold ? (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: nm(Qm, gm.code, xm.hold)
+       }) : (null === xm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", xm.dbId), (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, Om.jsx)(Xm.e, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L207-L210) · [Before (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L65-L77)

```diff
-       var bh;
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (hh.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (bh = hh.availableFrom) && void 0 !== bh ? bh : 0) > Bh;
-         case "noUsageLeft":
-           return hh.resetsAt > Bh;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: xm
+       } = mm;
+       return "product" === xm ? (0, Xm.jsx)(am.l, {}) : (0, Xm.jsx)(am.g, {})
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L214-L223) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Zh(hh,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: xm,
+         price: Qm
+       } = mm;
+       return (0, Xm.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Xm.jsx)(Om, {
+           kind: xm
+         }), Qm.toLocaleString()]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L251-L255) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L84-L85)

```diff
-     function Wh(hh) {
-       return "guest" === (null === hh || void 0 === hh ? void 0 : hh.availability) ? "Log in to use Bot.xd." : null
+     function km(mm, xm) {
+       const Qm = Math.floor((Date.now() - xm) / em.e);
+       return Qm < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Qm ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Qm
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L295-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L295-L340) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L89-L91)

```diff
-       var bh, Bh;
-       const xh = null === hh ? "" : null !== (bh = Rh(hh)) && void 0 !== bh ? bh : "ok" === hh.availability ? (0, kh.v)(hh) : "";
-       return null !== (Bh = Wh(hh)) && void 0 !== Bh ? Bh : `Bloxd's own AI. ${xh}`.trim()
+       let {
+         close: xm,
+         membershipName: Qm,
+         isOwn: am,
+         firstLoad: Xm,
+         load: nm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, gm.A)(), [cm, ym] = (0, Om.useState)(0), em = (0, Pm.f)((() => 0 === cm ? Xm : nm()), [cm], !0, "Failed to load a membership's members"), Fm = "loaded" === em.status && em.data.length > 0 ? em.data : null;
+       return (0, Zm.jsxs)(Vm.i, {
+         close: xm,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L344-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L344-L378) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L150)

```diff
-       return hh > 36e5
+       var xm, Qm;
+       let {
+         product: am,
+         label: Xm,
+         isOwn: nm
+       } = mm;
+       const {
+         userContext: gm
+       } = (0, ym.d)(), [Ym, cm] = (0, Om.useState)(null), {
+         schematicId: Km,
+         sku: em
+       } = am, bm = (0, Om.useCallback)((() => (0, Jm.p)(gm, Km, em)), [gm, Km, em]), Vm = (0, Om.useCallback)((() => {
+         cm(null)
+       }), []);
+       return (0, Zm.jsxs)(Zm.Fragment, {
+         children: [(0, Zm.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L387-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L387-L413) · [Before (L153-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L153-L156)

```diff
-     function Oh(hh, bh) {
-       var Bh;
-       const xh = null === (Bh = hh.headers.get(bh)) || void 0 === Bh ? void 0 : Bh.trim();
-       return void 0 !== xh && /^\d+$/.test(xh) ? Number(xh) : null
+     function Um(mm) {
+       let {
+         product: xm,
+         write: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, gm.A)(), {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: cm,
+         ask: em
+       } = Qm;
+       return (0, Zm.jsxs)(Km.V, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L417-L439) · [Before (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L160-L162)

```diff
-       var bh;
-       const Bh = null !== (bh = Oh(hh, "retry-after")) && void 0 !== bh ? bh : Oh(hh, "ratelimit-reset");
-       return null === Bh ? null : 1e3 * Bh
+       let {
+         product: xm,
+         draft: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: nm,
+         asking: cm,
+         act: em
+       } = am;
+       return (0, Zm.jsxs)(Km._, {
+         disabled: nm || cm,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L442-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L442-L471) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L165-L166)

```diff
-     function Zh(hh, bh) {
-       return `${function(hh){var bh;if("string"===typeof hh)return hh;if(429!==hh.status)return`http-${hh.status}`;if(kh(null!==(bh=vh(hh))&&void 0!==bh?bh:0))return"yearly-limit";const Bh=Oh(hh,"retry-after");return null===Bh?"busy":`busy-ra${Bh}`}(bh)}__${hh.replace(/[^A-Za-z0- … [truncated]
+     function wm(mm) {
+       let {
+         product: xm,
+         write: Qm,
+         onEdit: am
+       } = mm;
+       const {
+         t: Om
+       } = (0, gm.A)(), cm = (0, hm.p)(), ym = "rejected" === xm.status ? xm.draft : null;
+       return (0, Zm.jsxs)("div", {
+         className: Xm()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== ym
+         }),
+         children: [(0, nm.c)(xm) && (0, Zm.jsx)(Um, {
+           product: xm,
+           write: Qm
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L473) · [Before (L168-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L168-L188)

```diff
-     new class {
-       constructor(hh) {
-         this.loadReporter = hh, this.reportedCodes = new Set
-       }
-       report(hh, bh) {
-         const Bh = Zh(hh, bh);
-         "undefined" === typeof window || this.reportedCodes.has(Bh) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Bh), this.loadReporter().then((bh => {
-           let {
-             reportCappedWasmFailure: xh
-           } = bh;
-           xh("ai_helper_failed", `World Code AI: ${hh} failed`, Bh)
-         })).catch((hh => {
-           console.error("World Code AI: couldn't report a failure", hh)
-         })))
-       }
-     }((() => Bh.e(304).then((() => Bh(41994)))));
- ... (5 more removed lines; see GitHub link above)
+     var Im = Qm(10607);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L477-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L477-L498) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L192-L200)

```diff
-       return {
-         format: null !== (bh = hh.callFormat) && void 0 !== bh ? bh : "simple",
-         nativeTools: !0 === hh.nativeTools
-       }
-     }
-     class th extends Error {
-       constructor(hh, bh) {
-         super(`World Code AI ${hh}`), this.reason = hh, this.why = bh
-       }
+       let {
+         listing: Qm,
+         sku: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       return (0, Zm.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Zm.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : am
+         }), null !== Qm && "" !== Qm.description && (0, Zm.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Qm.description
+         }), (0, Zm.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L512-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L512-L529) · [Before (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: am.name
+           });
+         case "description":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: "" === am.description ? Om("creatorMonetise:devNoDescription") : am.description
+           });
+         case "icon":
+           return (0, Zm.jsx)(dm.e, {
+             name: am.icon,
+             assets: Xm
+           });
+         case "price":
+           return (0, Zm.jsx)(tm.e, {
+             kind: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L533-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L533-L557) · [Before (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L221-L227)

```diff
-     function Xh(hh, bh) {
-       var Bh, xh, Vh, kh, Oh;
-       const vh = hh[null !== (Bh = bh.index) && void 0 !== Bh ? Bh : 0] ??= {
-         name: "",
-         args: ""
-       };
-       vh.name += null !== (xh = null === (Vh = bh.function) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : "", vh.args += null !== (kh = null === (Oh = bh.function) || void 0 === Oh ? void 0 : Oh.arguments) && void 0 !== kh ? kh : ""
+     function pm(mm) {
+       let {
+         kind: xm,
+         live: Qm,
+         draft: am,
+         assets: Xm
+       } = mm;
+       const {
+         t: nm
+       } = (0, gm.A)();
+       return (0, Zm.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, Im.g)(Qm, am).map((mm => (0, Zm.jsxs)(Om.Fragment, {
+           children: [(0, Zm.jsx)("dt", {
+             children: nm(`creatorMonetise:devNew_${mm}`)
+           }), (0, Zm.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L561-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L561-L606) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L231)

```diff
-       return "mcp" === hh ? "simple" : hh
+       let {
+         product: xm,
+         assets: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: cm,
+         asking: em,
+         act: Fm,
+         ask: bm
+       } = am;
+       return (0, nm.h)(xm) ? (0, Zm.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L235-L277` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L610) · [Before (L235-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L235-L277)

```diff
-       let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return wh(hh, bh, Bh, Kh(xh), Vh).answer
-     }
- 
-     function wh(hh, bh, Bh, Vh, kh) {
-       const Oh = Bh.flatMap((hh => {
-         const bh = (0, Wh.i)(hh.name, hh.args);
-         return null === bh ? [] : [(0, Th.j)((0, xh.c)(Vh), bh.name, bh.args)]
-       }));
-       let vh = !1;
-       return 0 !== Oh.length || 0 !== (0, Wh.j)(hh, Vh).length || hh.includes("```") || (Oh.push(...kh ? [] : (0, Wh.e)(bh, Vh, Rh.v)), vh = Oh.length > 0), {
-         answer: [hh, ...Oh].join("\n\n").trim(),
-         hasCallsFromReasoning: vh
-       }
-     }
-     async function lh(hh, bh) {
- ... (27 more removed lines; see GitHub link above)
+       return !xm || am || Qm && !mm.disabledByDeveloper ? Qm && (0, Im.e)(mm, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L312` → after: `L614-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L614-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L614-L637) · [Before (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L281-L312)

```diff
-       return hh.map((hh => ({
-         type: "function",
-         function: {
-           name: hh.name,
-           description: hh.description,
-           parameters: hh.inputSchema
-         }
-       })))
-     }
- 
-     function ih(hh, bh, Bh, xh, Vh) {
-       var kh;
-       let Oh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         vh = bh;
-       var Zh;
-       hh.nativeTools && Oh && (vh = null !== (Zh = function(hh) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         product: xm,
+         seller: Qm,
+         write: am
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: gm,
+         ask: Ym
+       } = am;
+       return null === Qm ? null : (0, Zm.jsx)(rm.b, {
+         product: xm,
+         disabled: Om || nm,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L316-L317` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L641-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L641-L668) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L316-L317)

```diff
-       const bh = hh.trim();
-       return bh.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(bh) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(bh) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+       let {
+         product: xm,
+         count: Qm,
+         isOwn: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       if (null === xm.live) return null;
+       if ("product" === xm.kind) return (0, Zm.jsx)(sm.g, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         name: xm.live.name,
+         count: Qm,
+         isOwn: am
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L757) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L320)

```diff
-   55532: (hh, bh, Bh) => {
+   10628: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L322` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L759-L760) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L322)

```diff
-       d: () => nh
+       b: () => em,
+       e: () => Fm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L762-L769) · [Before (L324-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L324-L330)

```diff
-     var xh = Bh(55545),
-       Vh = Bh(55541);
-     const kh = 15e3,
-       Oh = xh.c;
-     let vh = [],
-       Zh = 0,
-       Rh = null;
+     var am = Qm(1469),
+       Xm = Qm(1807),
+       Om = Qm(1934),
+       nm = Qm(1394),
+       gm = Qm(10637),
+       Ym = Qm(10607),
+       cm = Qm(10316),
+       Km = Qm(1375);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L771-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L771-L788) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L332-L333)

```diff
-     function nh() {
-       Zh += 1, oh()
+     function ym(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         act: Xm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, am.A)(), {
+         userContext: ym
+       } = (0, nm.d)(), em = (0, cm.p)();
+       return (0, Km.jsx)(Om.f, {
+         disabled: Qm || em,
+         onClick: em ? void 0 : () => {
+           Xm((0, gm.w)(ym, xm, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L791-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L791-L823) · [Before (L336-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L336-L353)

```diff
-     function oh() {
-       Rh ??= setTimeout((() => {
-         Wh()
-       }), kh)
-     }
-     async function Wh() {
-       null !== Rh && (clearTimeout(Rh), Rh = null);
-       const hh = vh.slice(0, Oh);
-       vh = vh.slice(Oh), vh.length > 0 && (Rh = setTimeout((() => {
-         Wh()
-       }), kh));
-       const bh = Zh;
-       if (Zh = 0, 0 !== hh.length || 0 !== bh) try {
-         await (0, Vh.postToGameServer)("/ai-helper/usage", {
-           calls: hh,
-           pastes: bh
- ... (2 more removed lines; see GitHub link above)
+     function em(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         asDeveloper: Xm,
+         askStop: cm,
+         act: em
+       } = mm;
+       const {
+         t: Fm
+       } = (0, am.A)(), {
+         userContext: bm
+       } = (0, nm.d)();
+       return (0, Ym.t)(xm, Xm) ? (0, Km.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === xm.status && (0, Km.jsx)(Om.V, {
+ ... (17 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L825-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L825-L858) · [Before (L355-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L355-L374)

```diff
-   },
-   55541: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       ServerBotStatusRequest: () => kh,
-       postToGameServer: () => Vh
-     });
-     var xh = Bh(23);
-     async function Vh(hh, bh, xh) {
-       const [{
-         clientSideServerUrls: Vh
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: kh
-       }, {
-         gameBridge: Oh
-       }] = await Promise.all([Promise.resolve().then((() => Bh(1473))), Promise.resolve().then((() => Bh(1391))), Promise.resolve().then((() => Bh(2639)))]), vh = Oh.latest("connectedGame").websocketUrl;
-       if (!vh) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Fm(mm) {
+       let {
+         product: xm,
+         saving: Qm,
+         answer: am,
+         act: Om,
+         onKeep: Ym
+       } = mm;
+       const {
+         userContext: cm
+       } = (0, nm.d)(), {
+         confirmText: ym,
+         cancelText: em,
+         ...Fm
+       } = (0, gm.p)(xm, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L862) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L399)

```diff
-   55549: (hh, bh, Bh) => {
+   10648: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L401-L419` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L864-L865) · [Before (L401-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L401-L419)

```diff
-       B: () => ph,
-       F: () => sh,
-       I: () => Qh,
-       L: () => ah,
-       P: () => lh,
-       S: () => Jh,
-       V: () => fh,
-       Z: () => Xh,
-       d: () => Hh,
-       e: () => Nh,
-       g: () => Th,
-       k: () => Fh,
-       n: () => qh,
-       p: () => Lh,
-       q: () => dh,
-       t: () => Ih,
- ... (3 more removed lines; see GitHub link above)
+       c: () => dm,
+       g: () => rm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L421-L438` → after: `L867-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L867-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L867-L893) · [Before (L421-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L421-L438)

```diff
-     var xh = Bh(52),
-       Vh = Bh(133),
-       kh = Bh(55553),
-       Oh = Bh(5764),
-       vh = Bh(55541);
-     const Zh = "Super Bot.xd",
-       Rh = {
-         ovh: {
-           name: Zh,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: Zh,
-           temperature: 1,
- ... (2 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(1469),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(10392),
+       cm = Qm(1835),
+       Km = Qm(1949),
+       ym = Qm(1807),
+       em = Qm(4998),
+       Fm = Qm(1523),
+       bm = Qm(1934),
+       Vm = Qm(1394),
+       Dm = Qm(10141),
+       um = Qm(10612),
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L440-L452` → after: `L895-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L895-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L895-L934) · [Before (L440-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L440-L452)

```diff
-         openai: {
-           name: Zh,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         }
-       };
- 
-     function nh(hh) {
-       return Rh[null !== hh && void 0 !== hh ? hh : "ovh"]
-     }
-     const oh = "bloxdAiHelperSuperBot",
-       Wh = "bloxdAiHelperDeepSeekNotice";
+         isOwn: nm
+       } = mm;
+       const {
+         t: Ym,
+         selectedLanguage: cm
+       } = (0, Om.A)(), Km = (0, Jm.b)(Ym, Qm.buyerName, Qm.byCreator, nm);
+       return (0, Am.jsxs)(Fm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: "CreatorPayoutLine",
+         children: [(0, Am.jsxs)("span", {
+           className: "CreatorPayoutLineText",
+           children: [(0, Am.jsx)("span", {
+             className: "CreatorPayoutLineTitle",
+             children: null !== xm && void 0 !== xm ? xm : Km
+ ... (24 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L455-L537` → after: `L937-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L937-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L937-L1020) · [Before (L455-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L455-L537)

```diff
-       if ("deepseek" !== hh) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Wh)
-       } catch {
-         return !1
-       }
-     }
- 
-     function Hh() {
-       try {
-         window.localStorage.setItem(Wh, "1")
-       } catch {}
-     }
- 
-     function th() {
-       try {
- ... (67 more removed lines; see GitHub link above)
+       var xm;
+       let {
+         name: Qm,
+         isOwn: Xm,
+         getPage: nm,
+         close: gm
+       } = mm;
+       const {
+         t: em
+       } = (0, Om.A)(), {
+         isUserContextUpdating: Fm
+       } = (0, Vm.d)(), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, Dm.g)((async () => await nm(null)), [nm, um], !Fm, "Failed to load a creator's sales"), [km, om] = (0, am.useState)(!1), [Sm, Tm] = (0, am.useState)(!1), rm = "loaded" === tm.status ? tm.data : null, dm = null  … [truncated]
+       return (0, Am.jsx)(ym.i, {
+         close: gm,
+         className: "CreatorSkuSalesPopup",
+         title: "creatorMonetise:salesOfTitle",
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L539-L576` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1022) · [Before (L539-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L539-L576)

```diff
-       }
-       refresh(hh) {
-         return this.statusRequest.run(hh)
-       }
-       update(hh) {
-         this.state = {
-           ...this.state,
-           ...hh
-         };
-         try {
-           window.sessionStorage.setItem(oh, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const bh of this.listeners) bh()
-       }
-     };
- 
- ... (22 more removed lines; see GitHub link above)
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L586-L587` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1027-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1027-L1031) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L586-L587)

```diff
-         canBuySuperRank: xh,
-         holdsSuperGems: Vh
+         schematicId: xm,
+         sku: Qm,
+         name: Xm,
+         isOwn: Om,
+         close: nm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L589-L600` → after: `L1033-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1033-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1033-L1041) · [Before (L589-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L589-L600)

```diff
-       return (!1 !== xh || !0 === Vh) && (null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.usagePointsPerGem) && void 0 !== Bh ? Bh : 0) > 0
-     }
- 
-     function Ch(hh, bh) {
-       return lh(hh, bh) && ("noUsageLeft" === hh.availability || "guest" === hh.availability || "tooNew" === hh.availability)
-     }
- 
-     function ih(hh, bh) {
-       return "ok" === hh.availability || Ch(hh, {
-         ...bh,
-         holdsSuperGems: !1 !== bh.holdsSuperGems
-       }) || !1 !== bh.canBuySuperRank && wh(hh)
+       const {
+         userContext: gm
+       } = (0, Vm.d)(), Ym = (0, am.useCallback)((mm => (0, Pm.A)(gm, xm, Qm, mm)), [gm, xm, Qm]);
+       return (0, Am.jsx)(km, {
+         name: Xm,
+         isOwn: Om,
+         getPage: Ym,
+         close: nm
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L604` → after: `L1045-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1045-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1045-L1075) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L604)

```diff
-       return Ch(hh.status, hh) || !0 === hh.canBuySuperRank && wh(hh.status)
+       let {
+         schematicId: xm,
+         name: Qm,
+         onSold: Xm,
+         close: Om
+       } = mm;
+       const {
+         userContext: nm
+       } = (0, Vm.d)(), gm = (0, am.useCallback)((async mm => {
+         const Qm = await (0, Pm.j)(nm, xm, mm);
+         return null === mm && (Xm(Qm.sold), (0, um.e)(nm, xm, Qm.sold)), {
+           sales: Qm.sales.map((mm => {
+             var xm;
+             return {
+               ...mm,
+               title: null !== (xm = mm.productName) && void 0 !== xm ? xm : mm.sku
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L608` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1079-L1103) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L608)

```diff
-       return Yh(hh) ? null : mh(hh.status)
+       let {
+         count: xm,
+         analyticsId: Qm,
+         renderPopup: nm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Om.A)(), [Ym, cm] = (0, am.useState)(!1);
+       return (0, Am.jsxs)(Am.Fragment, {
+         children: [null !== xm && (0, Am.jsx)("button", {
+           type: "button",
+           className: "CreatorProductRowCount StudioMonetiseLink",
+           ...(0, Xm.getAnalyticsClickAttributes)({
+             id: Qm
+           }),
+           onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L612-L613` → after: `L1107-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1107-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1107-L1124) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L612-L613)

```diff
-       const bh = Ch(hh.status, hh) ? null : mh(hh.status);
-       return null !== bh && void 0 !== bh ? bh : `Bloxd's better AI. ${hh.status?Sh(hh.status):""}`.trim()
+       let {
+         schematicId: xm,
+         sku: Qm,
+         name: am,
+         count: Xm,
+         isOwn: Om
+       } = mm;
+       return (0, Am.jsx)(Tm, {
+         count: Xm,
+         analyticsId: "studio_monetise.product_sales",
+         renderPopup: mm => (0, Am.jsx)(om, {
+           schematicId: xm,
+           sku: Qm,
+           name: am,
+           isOwn: Om,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L617` → after: `L1128-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1128-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1128-L1145) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L617)

```diff
-       return null === hh.status || null === Qh(hh) ? hh.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : hh.status.isSuper || "unavailable" === hh.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+       let {
+         schematicId: xm,
+         name: Qm,
+         count: Xm
+       } = mm;
+       const [Om, nm] = (0, am.useState)(Xm);
+       return (0, am.useEffect)((() => {
+         nm(Xm)
+       }), [Xm]), (0, Am.jsx)(Tm, {
+         count: Om,
+         analyticsId: "studio_monetise.game_sales",
+         renderPopup: mm => (0, Am.jsx)(Sm, {
+           schematicId: xm,
+           name: Qm,
+           onSold: nm,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L621` → after: `L1163-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1163-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1163-L1176) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L621)

```diff
-       return hh.picked && null === Qh(hh)
+       let {
+         product: xm,
+         inReviewQueue: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, cm.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, nm.j)(xm, Qm).map((mm => (0, cm.jsx)("span", {
+           className: Xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
+           children: am(`creatorMonetise:badge_${mm}`)
+         }, mm)))
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L625` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1180-L1191) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L625)

```diff
-       return hh.picked && Yh(hh)
+       let {
+         product: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm.rejectionReason ? null : (0, cm.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === xm.rejectionReason ? Qm("creatorMonetise:rejectedNoReason") : Qm("creatorMonetise:rejectedBecause", {
+           reason: xm.rejectionReason
+         })
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L629-L664` → after: `L1195-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1195-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1195-L1225) · [Before (L629-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L629-L664)

```diff
-       const bh = hh.weeklyLeft < hh.minQuestionPoints ? 0 : hh.weeklyLeft;
-       return Math.round(bh + hh.bonusUsage)
-     }
- 
-     function Sh(hh) {
-       return `Usage left: ${Jh(hh)}`
-     }
- 
-     function ah(hh, bh) {
-       return hh <= bh ? null : `Limit resets in ${(0,Oh.e)(Math.ceil((hh-bh)/6e4))}`
-     }
- 
-     function Nh(hh) {
-       const bh = Math.max(1, Math.ceil(hh / Vh.g));
-       return 1 === bh ? "1 day" : `${bh} days`
-     }
- ... (20 more removed lines; see GitHub link above)
+       let {
+         product: xm,
+         action: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)(), Xm = function(mm) {
+         return "approved" === mm.status ? null !== mm.draft ? null : (0, nm.p)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, nm.B)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetis … [truncated]
+       }(xm), em = (0, nm.B)(xm);
+       return (0, cm.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, cm.jsx)(Km, {
+           product: xm,
+           inReviewQueue: !1
+         }), null !== Xm && (0, cm.jsxs)("span", {
+           className: "CreatorProductStatusLineText",
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L667` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1228) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L667)

```diff
-   55448: (hh, bh, Bh) => {
+   10370: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L669-L681` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1230) · [Before (L669-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L669-L681)

```diff
-       A: () => nh,
-       E: () => wh,
-       I: () => th,
-       L: () => Rh,
-       P: () => Zh,
-       e: () => Wh,
-       g: () => Th,
-       k: () => vh,
-       n: () => oh,
-       r: () => mh,
-       t: () => fh,
-       x: () => Kh,
-       y: () => Xh
+       e: () => Ym
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L683-L797` → after: `L1232-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1232-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1232-L1237) · [Before (L683-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L683-L797)

```diff
-     var xh = Bh(55328),
-       Vh = Bh.n(xh);
-     const kh = 10,
-       Oh = 7;
- 
-     function vh(hh, bh) {
-       return Vh().isCallExpression(hh) && Vh().isPropertyAccessExpression(hh.expression) && "api" === hh.expression.expression.getText(bh)
-     }
- 
-     function Zh(hh) {
-       return (null !== hh && void 0 !== hh && hh.isUnion() ? hh.types : hh ? [hh] : []).filter((hh => hh.isStringLiteral())).map((hh => hh.value))
-     }
- 
-     function Rh(hh, bh) {
-       var Bh;
-       const xh = hh.getPropertiesOfType(hh.getNonNullableType(bh)),
- ... (99 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(1469),
+       Xm = Qm(2317),
+       Om = Qm(10316),
+       nm = Qm(1375);
+     const gm = "help@bloxd.io";
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L800-L803` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1240-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1240-L1241) · [Before (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L800-L803)

```diff
-       let bh = hh;
-       for (; Vh().isParenthesizedExpression(bh.parent) || Vh().isArrayLiteralExpression(bh.parent) || Vh().isSpreadElement(bh.parent) || Vh().isSpreadAssignment(bh.parent) || Vh().isShorthandPropertyAssignment(bh.parent) || Vh().isPropertyAssignment(bh.parent) && bh.parent.initia … [truncated]
-       const {
-         parent: Bh
+       let {
+         translationKey: xm
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L805-L832` → after: `L1243-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1243-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1243-L1255) · [Before (L805-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L805-L832)

```diff
-       return Xh(Bh) === bh || (Vh().isForOfStatement(Bh) || Vh().isForInStatement(Bh)) && Bh.initializer === bh
-     }
- 
-     function mh(hh, bh, Bh, xh) {
-       var kh, Oh;
-       if (!bh || "ItemAttributes" !== (null === (kh = xh.getNonNullableType(bh).aliasSymbol) || void 0 === kh ? void 0 : kh.name)) return !1;
-       if (fh(hh, Bh)) return !0;
-       const vh = Vh().isIdentifier(hh) ? xh.getSymbolAtLocation(hh) : void 0,
-         Zh = 1 === (null === vh || void 0 === vh || null === (Oh = vh.declarations) || void 0 === Oh ? void 0 : Oh.length) ? vh.declarations[0] : void 0;
-       if (!Zh || !Vh().isVariableDeclaration(Zh) || !fh(Zh.initializer, Bh)) return !1;
-       const Rh = hh => Vh().isIdentifier(hh) && Kh(hh) && xh.getSymbolAtLocation(hh) === vh || !0 === Vh().forEachChild(hh, Rh);
-       return 0 !== (Zh.parent.flags & Vh().NodeFlags.Const) || !Rh(Bh)
-     }
- 
-     function wh(hh, bh) {
-       const Bh = new Set,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Qm
+       } = (0, am.A)(), Ym = (0, Om.p)(), [cm, Km] = (0, Xm.d)(Qm, xm, "email");
+       return (0, nm.jsxs)(nm.Fragment, {
+         children: [cm, Ym && (0, nm.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff",
+           children: gm
+         }), !Ym && (0, nm.jsx)("a", {
+           className: "StudioMonetiseLink",
+           href: `mailto:${gm}`,
+           children: gm
+         }), Km]
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L835` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1258) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L835)

```diff
-   55422: (hh, bh, Bh) => {
+   10612: (mm, xm, Qm) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L837-L859` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1260-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1260-L1261) · [Before (L837-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L837-L859)

```diff
-       D: () => Rh,
-       F: () => nh,
-       H: () => Lh,
-       L: () => oh,
-       O: () => mh,
-       P: () => Th,
-       T: () => Fh,
-       X: () => jh,
-       Y: () => ph,
-       _: () => eh,
-       ab: () => dh,
-       d: () => Sh,
-       db: () => Kh,
-       f: () => Zh,
-       j: () => Dh,
-       k: () => Wh,
- ... (7 more removed lines; see GitHub link above)
+       e: () => ym,
+       g: () => em
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L861-L958` → after: `L1263-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1263-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1263-L1268) · [Before (L861-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L861-L958)

```diff
-     var xh = Bh(55328),
-       Vh = Bh.n(xh),
-       kh = Bh(55431),
-       Oh = Bh(55445),
-       vh = Bh(55448);
- 
-     function Zh(hh, bh) {
-       const Bh = [],
-         xh = kh => {
-           Vh().isCallExpression(kh) && kh.expression.getText(hh) === bh && Bh.push(kh), Vh().forEachChild(kh, xh)
-         };
-       return xh(hh), Bh
-     }
- 
-     function Rh(hh, bh, Bh) {
-       const xh = Vh().isStringLiteral(hh) ? hh.getText(Bh)[0] : "";
- ... (82 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(10392),
+       Om = Qm(1394),
+       nm = Qm(10378);
+     const gm = 3e4,
+       Ym = 3e5;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L961-L1004` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1271-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1271-L1273) · [Before (L961-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L961-L1004)

```diff
-       if (Vh().isStringLiteralLike(hh)) return !0;
-       if (!Vh().isObjectLiteralExpression(hh)) return !1;
-       const bh = hh.properties.map(Oh.q);
-       return (bh.includes("str") || bh.includes("icon")) && bh.every((hh => "str" === hh || "icon" === hh || "style" === hh))
-     }
- 
-     function Kh(hh, bh, Bh) {
-       const xh = (0, Oh.m)(hh).file,
-         kh = Zh(xh, bh).flatMap((hh => hh.arguments.flatMap((bh => Vh().isArrayLiteralExpression(bh) && th(hh, bh) && (0, vh.A)(bh.getText(xh)) === Bh ? [bh] : []))));
-       return kh.every(fh) ? (0, Oh.e)(hh, kh.map((hh => ({
-         from: hh.getStart(xh),
-         to: hh.getEnd(),
-         text: `{ content: ${hh.getText(xh)} }`
-       })))) : hh
-     }
-     const mh = ["api.setTargetedPlayerSettingForEveryone", "api.setEveryoneSettingForPlayer", "api.setOtherEntitySetting"],
- ... (28 more removed lines; see GitHub link above)
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Xm.d) xm.push(mm.slice(Qm, Qm + Xm.d));
+       return xm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1006-L1022` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1275-L1280) · [Before (L1006-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1006-L1022)

```diff
- 
-     function Lh(hh, bh, Bh) {
-       if (!Qh(bh, Bh)) return hh;
-       const xh = (0, Oh.m)(hh).file,
-         kh = [];
-       for (const Oh of Zh(xh, bh))
-         for (const bh of Oh.arguments) {
-           if (!th(Oh, bh)) continue;
-           if (!Vh().isObjectLiteralExpression(bh)) {
-             if (Yh(bh, Bh)) return hh;
-             continue
-           }
-           const vh = ih(bh, Bh, xh);
-           if (!vh) return hh;
-           kh.push(...vh)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const Km = new WeakMap;
+     async function ym(mm, xm, Qm) {
+       var am, Xm;
+       const Om = Km.get(mm),
+         nm = await (null === Om || void 0 === Om || null === (am = Om.get(xm)) || void 0 === am ? void 0 : am.answer);
+       (null === nm || void 0 === nm || null === (Xm = nm.get(xm)) || void 0 === Xm ? void 0 : Xm.sold) !== Qm && (null === Om || void 0 === Om || Om.delete(xm))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1026-L1031` → after: `L1284-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1284-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1284-L1296) · [Before (L1026-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1026-L1031)

```diff
-       return mh.flatMap((bh => Zh(hh, bh).flatMap((hh => hh.arguments.flatMap((bh => {
-         if (!th(hh, bh)) return [];
-         const Bh = Vh().isObjectLiteralExpression(bh) ? bh.properties.filter(Vh().isPropertyAssignment) : [];
-         return [{
-           value: bh,
-           texts: Bh.filter((hh => {
+       const {
+         userContext: xm
+       } = (0, Om.d)(), [Qm, Xm] = (0, am.useState)(new Map), [ym, em] = (0, am.useState)(new Map), Fm = mm.map((mm => {
+         let {
+           schematicId: xm
+         } = mm;
+         return xm
+       })).join(",");
+       return (0, am.useEffect)((() => {
+         if ("" === Fm) return;
+         const mm = Fm.split(",");
+         let Qm = !1;
+         for (const gm of function(mm, xm) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1033` → after: `L1298-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1298-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1298-L1338) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1033)

```diff
-             return ["content", "subtitle"].includes(null !== (bh = (0, Oh.q)(hh)) && void 0 !== bh ? bh : "")
+             const am = Date.now(),
+               Xm = null !== (Qm = Km.get(mm)) && void 0 !== Qm ? Qm : new Map;
+             Km.set(mm, Xm);
+             const Om = async xm => {
+               const Qm = new Map;
+               try {
+                 for (const am of await (0, nm.n)(mm, xm)) Qm.set(am.schematicId, am)
+               } catch (am) {
+                 console.error("Failed to load games' sales counts", am)
+               }
+               for (const mm of xm) Qm.has(mm) || Xm.delete(mm);
+               return Qm
+             }, gm = xm.filter((mm => {
+               var xm, Qm;
+               return am - (null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.readAt) && void 0 !== xm ? xm : -1 / 0) >= Ym
+             }));
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1079-L1133` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1341-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1341-L1344) · [Before (L1079-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1079-L1133)

```diff
-       for (const Vh of Zh(xh, bh)) Vh.arguments.forEach(Rh);
-       const nh = [...kh],
-         oh = nh.every((hh => fh(hh) && function(hh, bh, Bh) {
-           const xh = hh.parent;
-           if (!Vh().isArrayLiteralExpression(xh) || 1 !== xh.elements.length) return !1;
-           let kh = xh;
-           if (Vh().isPropertyAssignment(xh.parent)) {
-             if ("content" !== (0, Oh.q)(xh.parent)) return !1;
-             kh = xh.parent.parent
-           }
-           const vh = kh.parent;
-           return !(!Vh().isCallExpression(vh) || vh.expression.getText(bh) !== Bh) && (kh === xh ? !mh.includes(Bh) : th(vh, kh))
-         }(hh, xh, bh)));
-       return oh ? (0, Oh.e)(hh, nh.map((hh => ({
-         from: hh.parent.getStart(xh),
-         to: hh.parent.getEnd(),
- ... (39 more removed lines; see GitHub link above)
+         am();
+         const Om = setInterval(am, gm);
+         return () => {
+           Qm = !0, clearInterval(Om)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1135-L1170` → after: `L1346-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1346-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1346-L1350) · [Before (L1135-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1135-L1170)

```diff
-       }
-       const vh = Oh;
-       if (!kh || !vh) return;
-       const Zh = vh.initializer;
-       if (!(Vh().isVariableDeclarationList(vh.parent) && 0 !== (vh.parent.flags & Vh().NodeFlags.Const)) || vh.type || !Zh || !Vh().isArrayLiteralExpression(Zh) || 1 !== Zh.elements.length) return;
-       const Rh = Zh.elements[0];
-       if (!Vh().isIdentifier(Rh)) return;
-       const nh = ah(kh.statements, Rh.text),
-         oh = "other" === nh ? void 0 : nh,
-         Wh = null === oh || void 0 === oh ? void 0 : oh.initializer;
-       if (!oh || 0 === (oh.parent.flags & Vh().NodeFlags.BlockScoped) || oh.end > vh.getStart(bh) || !Wh || !Vh().isArrayLiteralExpression(Wh) || 0 !== Wh.elements.length && !fh(Wh)) return;
-       let Th = !0;
-       const Hh = kh => {
-         Vh().isIdentifier(kh) && !Nh(kh) && (kh.text !== hh.text || kh === vh.name || (hh => {
-           const kh = hh.parent;
-           return Vh().isCallExpression(kh) && kh.arguments[xh] === hh && kh.expression.getText(bh) === Bh
- ... (20 more removed lines; see GitHub link above)
+       }), [xm, Fm]), mm => {
+         var xm, am;
+         return {
+           counts: null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : null,
+           players: null !== (am = ym.get(mm)) && void 0 !== am ? am : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1244` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1355) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1244)

```diff
-   55483: (hh, bh, Bh) => {
+   10637: (mm, xm, Qm) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1246` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1357) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1246)

```diff
-       c: () => Mh,
+       d: () => Vm,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1249-L1250` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1360-L1361) · [Before (L1249-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1249-L1250)

```diff
-       j: () => bb,
-       n: () => Bb,
+       i: () => bm,
+       m: () => Ym,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1252` → after: `L1363-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1363-L1365) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1252)

```diff
-       s: () => Ah
+       q: () => cm,
+       u: () => ym,
+       w: () => gm
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1254-L17708` → after: `L1367-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1367-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1367-L1386) · [Before (L1254-L17708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L1254-L17708)

```diff
-     var xh = Bh(747),
-       Vh = Bh(55328),
-       kh = Bh.n(Vh),
-       Oh = Bh(55431),
-       vh = Bh(55445),
-       Zh = Bh(55422),
-       Rh = Bh(889);
-     const nh = "inbuiltLevel",
-       oh = new Set(["magnitude", "strength", "power", "potency"]),
-       Wh = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
- 
-     function Th(hh) {
-       const bh = void 0 !== hh && kh().isNumericLiteral(hh) ? Number(hh.text) : 0;
-       return Number.isInteger(bh) && bh >= 1 && bh <= Rh.i
-     }
- 
- ... (16439 more removed lines; see GitHub link above)
+     var am = Qm(1805),
+       Xm = Qm(10401),
+       Om = Qm(10378);
+     async function nm(mm, xm, Qm) {
+       try {
+         const mm = await Qm();
+         return "saved" === mm.outcome ? {
+           product: mm.product,
+           problemKey: null
+         } : "deleted" === mm.outcome || "conflict" === mm.outcome && null === mm.product ? {
+           deleted: xm
+         } : {
+           product: "conflict" === mm.outcome ? mm.product : null,
+           problemKey: (0, Xm.o)(mm, !1).key
+         }
+       } catch (am) {
+ ... (4 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17710-L17719` → after: `L1388-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1388-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1388-L1422) · [Before (L17710-L17719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17710-L17719)

```diff
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+     }
+     async function gm(mm, xm, Qm) {
+       return await nm("turn on or off", xm, (() => (0, Om.E)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         enabled: Qm,
+         expectedVersion: xm.version
+       })))
+     }
+     async function Ym(mm, xm) {
+       return await nm("delete", xm, (() => (0, Om.d)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt,
+         reviewedAt: xm.reviewedAt
+ ... (19 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17722-L17737` → after: `L1425-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1425-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1425-L1447) · [Before (L17722-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17722-L17737)

```diff
-         required: ["words"]
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function ym(mm, xm, Qm, am) {
+       return await nm(Qm, xm, (() => (0, Om.D)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         decision: Qm,
+         reason: am,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt
+       })))
+     }
+     async function em(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17740-L17755` → after: `L1450-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1450-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1450-L1467) · [Before (L17740-L17755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17740-L17755)

```diff
-         required: []
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+       }).getResult();
+       return "object" === typeof Xm && "submit" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) ? Xm.value.trim() : null
+     }
+ 
+     function Fm(mm, xm) {
+       var Qm, am;
+       return {
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:${xm?"stopLineDev":"stopLine"}_${mm.kind}`,
+         textOpts: {
+ ... (2 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17758-L17762` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1470-L1472) · [Before (L17758-L17762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17758-L17762)

```diff
-         required: ["name"]
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17764-L17771` → after: `L1474-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1474-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1474-L1510) · [Before (L17764-L17771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17764-L17771)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+     }
+     async function bm(mm) {
+       return !0 === await am.NotificationProvider.showPromptPopup(Fm(mm, !0)).getResult()
+     }
+ 
+     function Vm(mm) {
+       am.NotificationProvider.showAlertPopup({
+         title: mm
+       })
+     }
+   },
+   10401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em,
+       d: () => gm,
+       g: () => Dm,
+ ... (21 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17773-L17777` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1512-L1515) · [Before (L17773-L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17773-L17777)

```diff
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }];
+       Ym = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17779-L17781` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1517-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1517-L1520) · [Before (L17779-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17779-L17781)

```diff
-   function Rh(hh) {
-     return Zh.some((bh => bh.name === hh))
-   }
+     function cm(mm, xm) {
+       var Qm;
+       return null !== (Qm = (0, Om.m)(xm)) && void 0 !== Qm ? Qm : Ym[mm]
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17783-L17786` → after: `L1522-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1522-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1522-L1530) · [Before (L17783-L17786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17783-L17786)

```diff
-   function nh(hh) {
-     var bh;
-     return !0 === (null === (bh = oh(hh)._meta) || void 0 === bh ? void 0 : bh.isLookup)
-   }
+     function Km(mm) {
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: Ym[mm],
+         price: String(am.y[mm].min)
+       }
+     }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17788-L17813` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1532-L1534) · [Before (L17788-L17813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17788-L17813)

```diff
-   function oh(hh) {
-     const bh = Zh.find((bh => bh.name === hh));
-     if (!bh) throw new Error(`No AI Helper tool ${hh}`);
-     return bh
-   }
- }, 55562: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     D: () => Zh,
-     b: () => vh,
-     f: () => Th,
-     j: () => lh,
-     l: () => Ch,
-     n: () => fh,
-     o: () => th,
-     r: () => Kh,
-     t: () => Xh,
- ... (10 more removed lines; see GitHub link above)
+     function ym(mm) {
+       var xm;
+       return null !== (xm = mm.draft) && void 0 !== xm ? xm : mm.live
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17817-L17819` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1537-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1537-L1549) · [Before (L17817-L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17817-L17819)

```diff
-   function Zh(hh, bh) {
-     return ("" === bh ? hh : hh.split(bh).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
-   }
+     function em(mm) {
+       const xm = ym(mm);
+       return null === xm ? {
+         ...Km(mm.kind),
+         sku: mm.sku
+       } : {
+         sku: mm.sku,
+         name: xm.name,
+         description: xm.description,
+         icon: xm.icon,
+         price: String(xm.price)
+       }
+     }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17821-L17839` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1551-L1552) · [Before (L17821-L17839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17821-L17839)

```diff
-   function Rh(hh, bh) {
-     const Bh = "custom" === bh ? "That server" : kh.u[bh].shortName;
-     switch (hh) {
-       case "badKey":
-         return `${Bh} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${Bh} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === bh ? "Claude didn't accept your key: check it, or make a new one." : "custom" === bh ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === bh ? "That server stopped your key for now: it has used all it can." : `${Bh} stopped your key for now: it has used all it can. Check it on ${Bh}'s website.`;
-       case "blocked":
-         return `${Bh} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, am.z).replace(/_+$/, "")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17846-L17848` → after: `L1555-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1555-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1555-L1558) · [Before (L17846-L17848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17846-L17848)

```diff
-   function Th(hh) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${hh?` Your ${hh.name} call${hh.path?` for ${hh.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     function bm(mm) {
+       const xm = mm.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(xm) ? Number(xm.replace(/[,.']/g, "")) : NaN
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17850-L17863` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1560-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1560-L1566) · [Before (L17850-L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17850-L17863)

```diff
-   function Hh(hh) {
-     var bh;
-     const Bh = hh.at(-1);
-     if (!Bh || null !== (0, Oh.i)(Bh.name, Bh.args) || function(hh) {
-         try {
-           return JSON.parse(hh), !0
-         } catch {
-           return !1
-         }
-       }(Bh.args)) return;
-     const xh = null === (bh = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Bh.args)) || void 0 === bh ? void 0 : bh[1];
-     return {
-       name: Bh.name || "write_file",
-       path: xh
+     function Vm(mm) {
+       return {
+         name: mm.name.trim(),
+         description: mm.description.trim(),
+         icon: mm.icon,
+         price: bm(mm.price)
+       }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17865-L17902` → after: `L1568-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1568-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1568-L1578) · [Before (L17865-L17902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17865-L17902)

```diff
-   }
-   const th = 1e4,
-     fh = 3e5,
-     Xh = 16e3;
-   async function Kh(hh, bh, Bh, xh) {
-     if ("custom" !== hh && !(0, kh.k)(bh)) throw new Error(`AI key request to an unknown host for ${hh}`);
-     const Vh = await fetch(bh, {
-       ...Bh,
-       credentials: "omit",
-       referrerPolicy: "no-referrer",
-       signal: xh
-     });
-     if (!Vh.ok) {
-       const bh = await Vh.text().catch((() => ""));
-       throw console.warn(`AI key request: ${hh} answered ${Vh.status}`), new vh(function(hh, bh, Bh) {
-         const xh = !("gemini" === hh && 429 === bh) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(Bh);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Dm(mm, xm, Qm) {
+       const Om = {};
+       null !== Qm && ((0, am.C)(xm.sku) ? Qm.some((mm => mm.sku === xm.sku)) && (Om.sku = "creatorMonetise:skuTaken") : Om.sku = "" === xm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const nm = xm.name.trim();
+       "" === nm ? Om.name = "creatorMonetise:nameMissing" : nm.length > am.u && (Om.name = "creatorMonetise:nameTooLong"), xm.description.trim().length > am.l && (Om.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: gm,
+         max: Ym
+       } = am.y[mm], cm = bm(xm.price);
+       return cm >= gm && cm <= Ym || (Om.price = `creatorMonetise:priceRange_${mm}`), (0, Xm.k)(xm.icon) || (Om.icon = "creatorMonetise:iconMissing"), Om
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17904-L17914` → after: `L1580-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1580-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1580-L1583) · [Before (L17904-L17914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17904-L17914)

```diff
-     return Vh
-   }
-   async function mh(hh, bh, Bh) {
-     const Vh = (0, xh.k)(hh, bh);
-     try {
-       return await Bh(Vh.signal)
-     } catch (kh) {
-       if (kh instanceof vh || null !== bh && void 0 !== bh && bh.aborted) throw kh;
-       throw Vh.signal.aborted || console.warn("AI key request couldn't be read", kh), new vh(Vh.signal.aborted ? "timeout" : "unreachable")
-     } finally {
-       Vh.clear()
+ 
+     function um(mm, xm) {
+       const Qm = ym(mm);
+       return null !== Qm && 0 === (0, nm.g)(Qm, xm).length
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17918-L17934` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1586-L1588) · [Before (L17918-L17934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17918-L17934)

```diff
-   function wh(hh) {
-     let bh = hh.length;
-     const Bh = hh.lastIndexOf("<tool_call"); - 1 === Bh || hh.includes("</tool_call>", Bh) || (bh = Bh);
-     const xh = [...hh.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((bh => null === function(hh, bh) {
-       let Bh = 0,
-         xh = !1;
-       for (let Vh = bh; Vh < hh.length; Vh++) {
-         const bh = hh[Vh];
-         if (xh) "\\" === bh ? Vh++ : '"' === bh && (xh = !1);
-         else if ('"' === bh) xh = !0;
-         else if ("{" === bh) Bh++;
-         else if ("}" === bh && (Bh--, 0 === Bh)) return Vh + 1
-       }
-       return null
-     }(hh, bh.index)));
-     return xh && xh.index < bh && (bh = xh.index), hh.slice(0, bh).replace(/```[\w-]*\s*$/, "").trim()
- ... (1 more removed lines; see GitHub link above)
+     function Pm(mm, xm) {
+       return null !== mm && um(mm, Vm(xm))
+     }
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17936-L17964` → after: `L1590-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1590-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1590-L1601) · [Before (L17936-L17964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17936-L17964)

```diff
-   function lh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: kh,
-       reasoning: Oh,
-       dbh: Zh,
-       isCutShort: Rh,
-       nativeCalls: Th = []
-     } = bh, th = kh.replace(/<think>[\s\S]*?<\/think>/g, ""), fh = "" === xh ? th.trim() : function(hh, bh) {
-       var Bh, xh;
-       const Vh = bh.trimStart(),
-         kh = hh.trimStart();
-       if (kh.length >= nh && Vh.startsWith(kh.slice(0, Wh))) return Vh;
-       const Oh = null !== (Bh = null === (xh = hh.match(/```/g)) || void 0 === xh ? void 0 : xh.length) && void 0 !== Bh ? Bh : 0,
-         vh = wh(hh) !== hh.trim() || Oh % 2 === 1 ? oh : nh;
- ... (13 more removed lines; see GitHub link above)
+     function tm(mm) {
+       switch (mm.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${mm.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", mm), "creatorMonetise:saveFailed"
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17968-L18087` → after: `L1604-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1604-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1604-L1621) · [Before (L17968-L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L17968-L18087)

```diff
-   function Ch(hh) {
-     const bh = hh.findIndex((hh => "user" === hh.role));
-     return -1 === bh ? [] : hh.slice(bh)
-   }
- }, 55573: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     b: () => nh,
-     d: () => Zh,
-     h: () => Rh,
-     j: () => xh
-   });
-   const xh = {
-       fast: "Fast",
-       smart: "Smart",
-       smartest: "Smartest"
-     },
- ... (104 more removed lines; see GitHub link above)
+     function Jm(mm, xm) {
+       if ("invalid" === mm.outcome) switch (mm.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: mm.problem, key: `creatorMonetise:invalid_${mm.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18089-L18090` → after: `L1623-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1623-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1623-L1637) · [Before (L18089-L18090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18089-L18090)

```diff
-     },
-     kh = 20;
+       return "conflict" === mm.outcome && xm ? {
+         field: "sku",
+         key: "creatorMonetise:skuTaken"
+       } : {
+         field: null,
+         key: tm(mm)
+       }
+     }
+   },
+   10383: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       f: () => Xm
+     });
+     var am = Qm(10392);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18092-L18094` → after: `L1639-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1639-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1639-L1641) · [Before (L18092-L18094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18092-L18094)

```diff
-   function Oh(hh) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(hh) ? "mcp" : "simple"
-   }
+     function Xm(mm, xm) {
+       return mm.some((mm => mm.sku === xm.sku)) ? mm.map((mm => mm.sku === xm.sku ? xm : mm)) : [...mm, xm]
+     }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18096-L18098` → after: `L1643-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1643-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1643-L1658) · [Before (L18096-L18098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18096-L18098)

```diff
-   function vh(hh, bh) {
-     return "custom" !== hh && /claude-|gpt-|gemini-/.test(bh)
-   }
+     function Om(mm) {
+       return mm.reduce(((mm, xm) => mm + xm.products.filter(am.h).length), 0)
+     }
+   },
+   10408: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km,
+       e: () => Vm,
+       h: () => gm,
+       j: () => Ym,
+       m: () => um
+     });
+     var am = Qm(10417),
+       Xm = Qm(10422),
+       Om = Qm(10237);
+     const nm = 120;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18100-L18107` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1660-L1661) · [Before (L18100-L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18100-L18107)

```diff
-   function Zh(hh, bh, Bh) {
-     var xh;
-     const Vh = Bh.find((hh => hh.id === bh));
-     return {
-       id: bh,
-       name: null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : bh,
-       callFormat: Oh(bh),
-       nativeTools: vh(hh, bh)
+     function gm(mm) {
+       return mm.replace(/-/g, " ")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18111-L18125` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1664-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1664-L1666) · [Before (L18111-L18125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18111-L18125)

```diff
-   function Rh(hh, bh) {
-     return "custom" !== hh ? function(hh, bh) {
-       if ("custom" === hh) return [];
-       const Bh = new Set(bh.map((hh => hh.id))),
-         xh = Vh[hh];
-       return Object.keys(xh).flatMap((Vh => {
-         const kh = xh[Vh].find((hh => Bh.has(hh.id)));
-         return kh ? [{
-           ...Zh(hh, kh.id, bh),
-           name: kh.name,
-           tier: Vh
-         }] : []
-       }))
-     }(hh, bh) : bh.slice(0, kh).map((Bh => Zh(hh, Bh.id, bh)))
-   }
+     function Ym(mm) {
+       return gm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
+     }
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18127-L18176` → after: `L1668-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1668-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1668-L1676) · [Before (L18127-L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18127-L18176)

```diff
-   function nh(hh) {
-     var bh;
-     return null !== (bh = hh.find((hh => "smart" === hh.tier))) && void 0 !== bh ? bh : hh[0]
-   }
- }, 55571: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     d: () => vh,
-     h: () => Zh,
-     k: () => Oh,
-     l: () => oh,
-     n: () => Rh,
-     r: () => nh,
-     s: () => Vh,
-     u: () => xh
-   });
-   const xh = {
- ... (34 more removed lines; see GitHub link above)
+     function cm(mm, xm) {
+       const Qm = [
+         [],
+         [],
+         []
+       ];
+       for (const am of mm) {
+         const mm = gm(am.toLowerCase()),
+           Xm = mm.indexOf(xm); - 1 !== Xm && Qm[mm === xm ? 0 : 0 === Xm || " " === mm[Xm - 1] ? 1 : 2].push(am)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18178-L18188` → after: `L1678-L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1678-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1678-L1679) · [Before (L18178-L18188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18178-L18188)

```diff
-     },
-     Vh = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     kh = new Set(Object.values(xh).flatMap((hh => "" === hh.baseUrl ? [] : [new URL(hh.baseUrl).host])));
- 
-   function Oh(hh) {
-     return kh.has(new URL(hh).host)
-   }
- 
-   function vh(hh) {
-     return hh.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
+       return Qm
+     }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18190-L18192` → after: `L1681-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1681-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1681-L1701) · [Before (L18190-L18192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18190-L18192)

```diff
-   function Zh(hh) {
-     return hh.startsWith("sk-or-") ? "openrouter" : hh.startsWith("sk-ant-") ? "anthropic" : hh.startsWith("AIza") ? "gemini" : hh.startsWith("sk-") ? "openai" : null
-   }
+     function Km(mm, xm) {
+       if ("" === xm) {
+         const xm = "items" === mm ? (0, am.b)() : Xm.f;
+         return {
+           shown: "items" === mm ? xm.slice(0, nm) : xm,
+           total: xm.length
+         }
+       }
+       const Qm = cm((0, am.b)(), xm),
+         Om = cm(Xm.f, xm),
+         gm = [];
+       let Ym = nm;
+       for (let am = 0; am < Qm.length; am++) {
+         const mm = Qm[am].slice(0, Ym);
+         Ym -= mm.length, gm.push(...Om[am], ...mm)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18194-L18200` → after: `L1703-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1703-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1703-L1706) · [Before (L18194-L18200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18194-L18200)

```diff
-   function Rh(hh, bh) {
-     var Bh, xh;
-     if ("" === hh) return "no key needed";
-     if (hh.length <= 12) return "\u2022\u2022\u2022\u2022";
-     if ("custom" === bh) return `key \u2026${hh.slice(-4)}`;
-     return `${(null!==(Bh=null===(xh=/^[a-zA-Z]+-/.exec(hh))||void 0===xh?void 0:xh[0])&&void 0!==Bh?Bh:hh.slice(0,4)).slice(0,6)}\u2026${hh.slice(-4)}`
-   }
+     function ym(mm) {
+       return Ym(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+     }
+     const em = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18202-L18207` → after: `L1708-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1708-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1708-L1714) · [Before (L18202-L18207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18202-L18207)

```diff
-   function nh(hh) {
-     let bh;
-     try {
-       bh = new URL(hh.trim())
-     } catch {
-       return null
+     function Fm(mm) {
+       const xm = new Map;
+       for (const Qm of mm) {
+         const mm = ym(Qm).join(" ");
+         xm.has(mm) || xm.set(mm, Qm)
+       }
+       return xm
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18209-L18211` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1716) · [Before (L18209-L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18209-L18211)

```diff
-     const Bh = "localhost" === bh.hostname || "127.0.0.1" === bh.hostname;
-     return "https:" !== bh.protocol && ("http:" !== bh.protocol || !Bh) || bh.username || bh.password || bh.search ? null : `${bh.origin}${bh.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
+     let bm = null;
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18213-L18229` → after: `L1718-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1718-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1718-L1723) · [Before (L18213-L18229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18213-L18229)

```diff
-   function oh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === hh && bh ? new URL(bh).host : Bh ? xh[hh].shortName : xh[hh].name
-   }
- }, 55553: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     b: () => Qh,
-     f: () => Hh,
-     h: () => th,
-     j: () => ih,
-     l: () => Ch,
-     m: () => lh
-   });
-   var xh = Bh(52),
-     Vh = Bh(55525),
-     kh = Bh(55562),
- ... (1 more removed lines; see GitHub link above)
+     function Vm() {
+       return bm ??= {
+         items: Fm((0, am.b)()),
+         symbols: Fm(Xm.f.filter((mm => em.has(mm))))
+       }, bm
+     }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18231-L18269` → after: `L1725-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1725-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1725-L1733) · [Before (L18231-L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18231-L18269)

```diff
-   function vh(hh, bh) {
-     var Bh;
-     const xh = null !== (Bh = bh.tools) && void 0 !== Bh ? Bh : [];
-     if (0 === xh.length) return {};
-     switch (hh) {
-       case "openai":
-         return {
-           tools: (0, Vh.t)(xh)
-         };
-       case "anthropic":
-         return {
-           tools: xh.map((hh => ({
-             name: hh.name,
-             description: hh.description,
-             input_schema: hh.inputSchema
-           })))
- ... (23 more removed lines; see GitHub link above)
+     function Dm(mm, xm) {
+       for (let Qm = mm.length; Qm > 0; Qm--)
+         for (let am = mm.length - Qm; am >= 0; am--) {
+           const Xm = mm.slice(am, am + Qm),
+             nm = Xm[Qm - 1];
+           for (const mm of new Set([(0, Om.l)(nm), nm])) {
+             const Qm = xm.get([...Xm.slice(0, -1), mm].join(" "));
+             if (void 0 !== Qm) return Qm
+           }
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18272-L18275` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1736-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1736-L1743) · [Before (L18272-L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18272-L18275)

```diff
-   }
-   class Zh {
-     constructor(hh, bh, Bh) {
-       this.provider = hh, this.baseUrl = bh, this.key = Bh
+ 
+     function um(mm) {
+       var xm, Qm;
+       const {
+         items: am,
+         symbols: Xm
+       } = Vm(), Om = ym(mm);
+       return null !== (xm = null !== (Qm = Dm(Om, am)) && void 0 !== Qm ? Qm : Dm(Om, Xm)) && void 0 !== xm ? xm : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18277-L18289` → after: `L1745-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1745-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1745-L1763) · [Before (L18277-L18289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18277-L18289)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).data) && void 0 !== bh ? bh : []).map((hh => ({
-             id: hh.id,
-             name: hh.name
-           })))
-         }
-       }))
+   },
+   10607: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Ym,
+       D: () => Fm,
+       e: () => cm,
+       g: () => Vm,
+       j: () => Xm,
+       n: () => ym,
+       p: () => Om,
+       t: () => Km,
+       w: () => gm,
+       x: () => nm
+     });
+     var am = Qm(10392);
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18291-L18333` → after: `L1765-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1765-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1765-L1767) · [Before (L18291-L18333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18291-L18333)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, kh.z)(kh.n, Bh.signal, (async xh => {
-         var Oh;
-         const Zh = await (0, kh.r)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: hh,
-             messages: bh,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: kh.t,
-             stream: !0,
-             ...vh("openai", Bh)
-           })
-         }, xh);
-         let Rh = "",
- ... (27 more removed lines; see GitHub link above)
+ 
+     function Om(mm) {
+       return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18335-L18341` → after: `L1769-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1769-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1769-L1771) · [Before (L18335-L18341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18335-L18341)

```diff
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
-         "Content-Type": "application/json"
-       }
+ 
+     function nm(mm) {
+       return null !== mm.rejectionReason
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18343-L18346` → after: `L1773-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1773-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1773-L1775) · [Before (L18343-L18346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18343-L18346)

```diff
-   }
-   class Rh {
-     constructor(hh) {
-       this.key = hh, this.chat = void 0, this.chat = new Zh("openrouter", Oh.u.openrouter.baseUrl, hh)
+ 
+     function gm(mm) {
+       return "disabled" === mm.status && !mm.disabledByDeveloper
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18348-L18353` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1777-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1777-L1779) · [Before (L18348-L18353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18348-L18353)

```diff
-     async check(hh) {
-       return await (0, kh.z)(kh.o, hh, (async hh => (0, kh.r)("openrouter", `${Oh.u.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, hh))), this.chat.check(hh)
+ 
+     function Ym(mm) {
+       return "disabled" === mm.status && mm.disabledByDeveloper
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18355-L18356` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1781-L1783) · [Before (L18355-L18356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18355-L18356)

```diff
-     ask(hh, bh, Bh) {
-       return this.chat.ask(hh, bh, Bh)
+ 
+     function cm(mm, xm) {
+       return xm ? Ym(mm) : gm(mm)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18358-L18361` → after: `L1785-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1785-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1785-L1787) · [Before (L18358-L18361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18358-L18361)

```diff
-   }
-   class nh {
-     constructor(hh) {
-       this.key = hh, this.baseUrl = Oh.u.anthropic.baseUrl
+ 
+     function Km(mm, xm) {
+       return "approved" === mm.status || cm(mm, xm) || xm && gm(mm)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18363-L18374` → after: `L1789-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1789-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1789-L1806) · [Before (L18363-L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18363-L18374)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).data) && void 0 !== bh ? bh : []).map((hh => ({
-             id: hh.id,
-             name: hh.display_name
-           })))
-         }
+ 
+     function ym(mm) {
+       return (0, am.h)(mm) || Km(mm, !0)
+     }
+     const em = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ 
+     function Fm(mm) {
+       return [...mm].sort(((mm, xm) => {
+         const Qm = nm(mm) ? 0 : 1,
+           Xm = nm(xm) ? 0 : 1,
+           Om = (0, am.h)(mm) ? 0 : 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18377-L18436` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1809-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1809-L1817) · [Before (L18377-L18436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18377-L18436)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const xh = bh.filter((hh => "system" === hh.role)).map((hh => hh.content)).join("\n\n"),
-         Oh = (0, kh.l)(bh).map((hh => ({
-           role: hh.role,
-           content: hh.content
-         })));
-       return (0, kh.z)(kh.n, Bh.signal, (async bh => {
-         var Zh;
-         const Rh = await (0, kh.r)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: hh,
-             max_tokens: kh.t,
-             system: xh,
- ... (44 more removed lines; see GitHub link above)
+     const bm = Object.keys({
+       name: !0,
+       description: !0,
+       icon: !0,
+       price: !0
+     });
+ 
+     function Vm(mm, xm) {
+       return bm.filter((Qm => mm[Qm] !== xm[Qm]))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18438-L18444` → after: `L1819-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1819-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1819-L1845) · [Before (L18438-L18444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18438-L18444)

```diff
-     headers() {
-       return {
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
-       }
+   },
+   10378: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => Dm,
+       D: () => ym,
+       E: () => cm,
+       G: () => Ym,
+       H: () => km,
+       J: () => om,
+       K: () => Am,
+       L: () => bm,
+       d: () => Km,
+       g: () => Zm,
+       j: () => Pm,
+       k: () => Jm,
+       n: () => tm,
+ ... (11 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18446-L18449` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1847-L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1847-L1848) · [Before (L18446-L18449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18446-L18449)

```diff
-   }
-   class oh {
-     constructor(hh) {
-       this.key = hh, this.baseUrl = Oh.u.gemini.baseUrl
+     async function cm(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/set-enabled", mm, xm)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18451-L18466` → after: `L1850-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1850-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1850-L1851) · [Before (L18451-L18466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18451-L18466)

```diff
-     async check(hh) {
-       return (0, kh.z)(kh.o, hh, (async hh => {
-         var bh;
-         const Bh = await (0, kh.r)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, hh);
-         return {
-           models: (null !== (bh = (await Bh.json()).models) && void 0 !== bh ? bh : []).filter((hh => {
-             var bh, Bh;
-             return null === (bh = null === (Bh = hh.supportedGenerationMethods) || void 0 === Bh ? void 0 : Bh.includes("generateContent")) || void 0 === bh || bh
-           })).map((hh => ({
-             id: hh.name.replace(/^models\//, ""),
-             name: hh.displayName
-           })))
-         }
-       }))
+     async function Km(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/delete", mm, xm)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18468-L18530` → after: `L1853-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1853-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1853-L1854) · [Before (L18468-L18530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18468-L18530)

```diff
-     async ask(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const xh = bh.filter((hh => "system" === hh.role)).map((hh => ({
-           text: hh.content
-         }))),
-         Oh = (0, kh.l)(bh).map((hh => ({
-           role: "assistant" === hh.role ? "model" : "user",
-           parts: [{
-             text: hh.content
-           }]
-         })));
-       return (0, kh.z)(kh.n, Bh.signal, (async bh => {
-         var Zh;
-         const Rh = await (0, kh.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(hh)}:streamGenerateContent?alt=sse`, {
-           method: "POST",
-           headers: this.headers(),
- ... (47 more removed lines; see GitHub link above)
+     async function ym(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/review", mm, xm)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18532` → after: `L1856-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1856-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1856-L1862) · [Before (L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18532)

```diff
-     headers() {
+     async function em(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/review-queue", mm, {
+         cursor: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator product review queue answered ${Qm.outcome}`);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18534-L18535` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1864-L1865) · [Before (L18534-L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18534-L18535)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         items: Qm.items,
+         cursor: Qm.cursor
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18538-L18551` → after: `L1868-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1868-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1868-L1882) · [Before (L18538-L18551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18538-L18551)

```diff
-   }
- 
-   function Wh(hh, bh, Bh) {
-     switch (hh) {
-       case "openrouter":
-         return new Rh(bh);
-       case "anthropic":
-         return new nh(bh);
-       case "gemini":
-         return new oh(bh);
-       case "openai":
-         return new Zh("openai", Oh.u.openai.baseUrl, bh);
-       case "custom":
-         return new Zh("custom", null !== Bh && void 0 !== Bh ? Bh : "", bh)
+     async function Fm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-products/on-sale", mm, void 0 === Qm ? {
+         cursor: xm
+       } : {
+         cursor: xm,
+         schematicId: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator products on sale answered ${am.outcome}`);
+       return {
+         items: am.items,
+         gamesWithMore: am.gamesWithMore,
+         cursor: am.cursor
+       }
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18557-L18579` → after: `L1885-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1885-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1885-L1898) · [Before (L18557-L18579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18557-L18579)

```diff
-   function th(hh) {
-     var bh;
-     let Bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     return null !== (bh = hh.name) && void 0 !== bh ? bh : (0, Oh.l)(hh.provider, hh.baseUrl, Bh)
-   }
-   const fh = "bloxdAiHelperKeys",
-     Xh = {
-       keys: [],
-       selected: null,
-       remember: !1
-     };
- 
-   function Kh(hh, bh) {
-     return hh.id === bh.id || "custom" === hh.provider && "custom" === bh.provider && hh.baseUrl === bh.baseUrl
-   }
- 
- ... (7 more removed lines; see GitHub link above)
+     function bm(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-sales/summary", xm, {
+           schematicId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator sales summary answered ${Qm.outcome}`);
+         return Qm.summary
+       }), [xm, mm], !Qm, "Failed to load creator sales")
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18581-L18587` → after: `L1900-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1900-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1900-L1919) · [Before (L18581-L18587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18581-L18587)

```diff
-   }
- 
-   function wh(hh) {
-     try {
-       return "undefined" === typeof window ? null : window[hh]
-     } catch (bh) {
-       return console.warn(`AI Helper: no ${hh}`, bh), null
+     async function Vm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-sales/members", mm, {
+         schematicId: xm,
+         sku: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator membership members answered ${am.outcome}`);
+       return am.members
+     }
+     async function Dm(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest("/social/creator-sales/of-sku", mm, {
+         schematicId: xm,
+         sku: Qm,
+         before: am
+       }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18589-L18594` → after: `L1921-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1921-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1921-L1923) · [Before (L18589-L18594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18589-L18594)

```diff
-   }
-   const lh = new class {
-     constructor(hh, bh) {
-       var Bh;
-       this.session = hh, this.local = bh, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = hh => (this.listeners.add(hh), () => {
-         this.listeners.delete(hh)
+     async function um(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest(xm, mm, Qm, {
+         retries: am
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18596-L18602` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1925-L1926) · [Before (L18596-L18602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18596-L18602)

```diff
-       for (const kh of [hh, bh]) null !== kh && void 0 !== kh && kh.getItem(fh) && !this.read(kh) && kh.removeItem(fh);
-       const xh = this.read(hh),
-         Vh = this.read(bh);
-       this.state = null !== xh && void 0 !== xh && xh.remember ? null !== Vh && void 0 !== Vh && Vh.remember ? Vh : {
-         ...xh,
-         remember: !1
-       } : null !== (Bh = null !== xh && void 0 !== xh ? xh : Vh) && void 0 !== Bh ? Bh : Xh, this.ownsRemembered = this.state.remember && null !== Vh
+       if ("ok" !== Om.outcome) throw new Error(`${xm} answered ${Om.outcome}`);
+       return Om
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18604-L18605` → after: `L1928-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1928-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1928-L1932) · [Before (L18604-L18605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18604-L18605)

```diff
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     async function Pm(mm, xm, Qm) {
+       return (await um(mm, "/social/creator-sales/of-game", {
+         schematicId: xm,
+         before: Qm
+       }, 2)).page
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18607-L18614` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1934-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1934-L1937) · [Before (L18607-L18614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18607-L18614)

```diff
-     activeKey() {
-       const hh = this.state.selected,
-         bh = hh ? this.state.keys.find((bh => bh.id === hh.keyId)) : void 0,
-         Bh = null === bh || void 0 === bh ? void 0 : bh.models.find((bh => bh.id === (null === hh || void 0 === hh ? void 0 : hh.modelId)));
-       return bh && Bh ? {
-         ...bh,
-         model: Bh
-       } : null
+     async function tm(mm, xm) {
+       return (await um(mm, "/social/creator-sales/counts", {
+         schematicIds: xm
+       }, 2)).games
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18616-L18643` → after: `L1939-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1939-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1939-L1942) · [Before (L18616-L18643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18616-L18643)

```diff
-     addKey(hh, bh, Bh) {
-       var xh, Vh, kh;
-       const Oh = this.state.keys.find((bh => "custom" === bh.provider && bh.baseUrl === hh.baseUrl)),
-         vh = "custom" !== hh.provider ? hh.provider : null !== (xh = null === Oh || void 0 === Oh ? void 0 : Oh.id) && void 0 !== xh ? xh : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         Zh = void 0 === bh ? (0, Th.b)(hh.models) : null !== (Vh = hh.models.find((hh => hh.id === bh))) && void 0 !== Vh ? Vh : hh.models[0],
-         Rh = this.state.keys.find((hh => hh.id === vh)),
-         nh = {
-           ...hh,
-           id: vh,
-           usedAt: this.nextUsedAt(),
-           ...Zh ? {
-             usedModelId: Zh.id
-           } : {},
-           ...null !== Rh && void 0 !== Rh && Rh.name && !hh.name ? {
-             name: Rh.name
-           } : {}
- ... (12 more removed lines; see GitHub link above)
+     async function Jm(mm, xm) {
+       return (await um(mm, "/social/creator-products/live-players", {
+         schematicIds: xm
+       }, 0)).games
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18645-L18659` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1944-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1944-L1958) · [Before (L18645-L18659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18645-L18659)

```diff
-     renameKey(hh, bh) {
-       const Bh = bh.replace(/\s+/g, " ").trim().slice(0, Hh);
-       this.update({
-         keys: this.state.keys.map((bh => {
-           if (bh.id !== hh) return bh;
-           const {
-             name: xh,
-             ...Vh
-           } = bh;
-           return "" === Bh ? Vh : {
-             ...Vh,
-             name: Bh
-           }
-         }))
-       })
+ 
+     function Am(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const xm = await Xm.b.makeSocialApiRequest("/social/creator-payout/progress", Qm, void 0 === mm ? {} : {
+           ownerDbId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== xm.outcome) throw new Error(`Creator payout progress answered ${xm.outcome}`);
+         return xm.progress
+       }), [Qm, mm], xm && !am, "Failed to load creator payout progress")
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18661-L18671` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1960-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1960-L1971) · [Before (L18661-L18671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18661-L18671)

```diff
-     select(hh) {
-       const bh = this.nextUsedAt(),
-         Bh = null === hh ? this.state.keys : this.state.keys.map((Bh => Bh.id === hh.keyId ? {
-           ...Bh,
-           usedAt: bh,
-           usedModelId: hh.modelId
-         } : Bh));
-       this.update({
-         keys: Bh,
-         selected: hh
-       })
+     async function Zm(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/list", mm, {
+         schematicId: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator products answered ${Qm.outcome}`);
+       return {
+         schematicId: xm,
+         ownerDbId: Qm.ownerDbId,
+         products: Qm.products
+       }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18673-L18678` → after: `L1973-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1973-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1973-L1984) · [Before (L18673-L18678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18673-L18678)

```diff
-     refreshModels(hh, bh, Bh) {
-       const xh = this.state.keys.find((bh => bh.id === hh));
-       if (!xh || Bh && (xh.key !== Bh.key || xh.baseUrl !== Bh.baseUrl)) return !1;
-       const Vh = [...bh.map((hh => {
-           const bh = xh.models.find((bh => bh.id === hh.id));
-           return {
+ 
+     function km(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)(), [Xm, Ym] = (0, nm.g)((async () => await Zm(xm, mm)), [xm, mm], !Qm, "Failed to load creator products", {
+         keepOnReload: xm => xm.schematicId === mm
+       });
+       return {
+         state: Xm,
+         onProduct: (0, am.useCallback)((mm => {
+           Ym((xm => ({
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18680-L18700` → after: `L1986-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1986-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1986-L1998) · [Before (L18680-L18700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18680-L18700)

```diff
-             ...!1 === (null === bh || void 0 === bh ? void 0 : bh.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== bh && void 0 !== bh && bh.typed ? {
-               typed: !0
-             } : {}
-           }
-         })), ...xh.models.filter((hh => hh.typed && !bh.some((bh => bh.id === hh.id))))],
-         kh = this.state.selected,
-         Oh = (null === kh || void 0 === kh ? void 0 : kh.keyId) === hh && !Vh.some((hh => hh.id === kh.modelId)),
-         vh = (0, Th.b)(Vh);
-       return this.update({
-         keys: this.state.keys.map((bh => bh.id === hh ? {
-           ...bh,
-           models: Vh
-         } : bh)),
- ... (5 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           })))
+         }), [Ym]),
+         onDeleted: (0, am.useCallback)((mm => {
+           Ym((xm => {
+             const Qm = xm.products.filter((xm => xm.sku !== mm.sku));
+             return {
+               ...xm,
+               products: Qm
+             }
+           }))
+         }), [Ym])
+       }
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18702-L18710` → after: `L2000-L2017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2000-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2000-L2017) · [Before (L18702-L18710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18702-L18710)

```diff
-     stopNativeTools(hh, bh) {
-       this.update({
-         keys: this.state.keys.map((Bh => {
-           if (Bh.id !== hh) return Bh;
-           const xh = Bh.models.map((hh => hh.id === bh ? {
-             ...hh,
-             nativeTools: !1
-           } : hh));
-           return {
+ 
+     function om(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: Ym
+       } = (0, Om.d)(), [cm, Km] = (0, nm.g)((async () => await async function(mm, xm) {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/games", mm, void 0 === xm ? {} : {
+           ownerDbId: xm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator product games answered ${Qm.outcome}`);
+         return Qm.games
+       }(Qm, mm)), [Qm, mm], xm && !Ym, "Failed to load creator products");
+       return {
+         state: cm,
+ ... (2 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18712-L18739` → after: `L2019-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2019-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2019-L2021) · [Before (L18712-L18739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18712-L18739)

```diff
-             models: xh
-           }
-         }))
-       })
-     }
-     removeKey(hh) {
-       var bh;
-       const Bh = this.state,
-         xh = Bh.keys.findIndex((bh => bh.id === hh)),
-         Vh = Bh.keys[xh];
-       if (!Vh) return () => {};
-       const kh = Bh.keys.filter((bh => bh.id !== hh)),
-         Oh = (null === (bh = Bh.selected) || void 0 === bh ? void 0 : bh.keyId) === hh ? null : Bh.selected;
-       return this.update({
-         keys: kh,
-         selected: Oh,
- ... (12 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           }))))
+         }), [Km])
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18742-L18751` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2024-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2024-L2038) · [Before (L18742-L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18742-L18751)

```diff
-     removeAll() {
-       this.update(Xh), this.local && null !== this.local.getItem(fh) && (this.local.setItem(fh, JSON.stringify(Xh)), this.local.removeItem(fh))
-     }
-     setRemember(hh) {
-       var bh;
-       const Bh = hh && !this.ownsRemembered ? this.read(this.local) : null,
-         xh = (null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.keys) && void 0 !== bh ? bh : []).filter((hh => this.state.keys.every((bh => !Kh(bh, hh)))));
-       this.update({
-         remember: hh,
-         keys: [...xh, ...this.state.keys]
+   },
+   10653: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm) {
+       const Qm = new Date(xm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, am.f)(mm, "creatorPayout:salesTitle", xm, {
+         day: "numeric",
+         month: "short",
+         year: Qm,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18754-L18780` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2041-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2041-L2044) · [Before (L18754-L18780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18754-L18780)

```diff
-     otherTabChanged(hh) {
-       var bh;
-       if (!this.state.remember) return;
-       const Bh = hh ? this.parse(hh) : null;
-       Bh ? (this.state = Bh, this.ownsRemembered = Bh.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (bh = this.session) || void 0 === bh || bh.setItem(fh, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const hh of this.listeners) hh()
-     }
-     update(hh) {
-       var bh;
-       this.state = {
-         ...this.state,
- ... (11 more removed lines; see GitHub link above)
+   },
+   10626: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return Qm && am ? mm("creatorPayout:buyerYou") : null !== xm && void 0 !== xm ? xm : mm("creatorPayout:buyerDeleted")
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18782-L18784` → after: `L2046-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2046-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2046-L2068) · [Before (L18782-L18784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18782-L18784)

```diff
-     read(hh) {
-       const bh = null === hh || void 0 === hh ? void 0 : hh.getItem(fh);
-       return bh ? this.parse(bh) : null
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8555: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(54);
+     let Xm = null;
+ 
+     function Om() {
+       const [mm, xm] = (0, am.useState)(null);
+       return (0, am.useEffect)((() => {
+         let mm = !1;
+         return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(39), Qm.e(180)]).then((() => Qm(43434))), Xm.then((Qm => {
+ ... (7 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18786-L18794` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2070-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2070-L2078) · [Before (L18786-L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18786-L18794)

```diff
-     parse(hh) {
-       try {
-         const bh = {
-           ...Xh,
-           ...JSON.parse(hh)
-         };
-         return Array.isArray(bh.keys) && bh.keys.every(mh) ? bh : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (bh) {
-         return console.warn("AI Helper: saved keys couldn't be read", bh instanceof Error ? bh.name : "error"), null
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18797-L18819` → after: `L2082-L2102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2082-L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2082-L2102) · [Before (L18797-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18797-L18819)

```diff
-   }(wh("sessionStorage"), wh("localStorage"));
- 
-   function Ch() {
-     const hh = function() {
-         const [hh, bh] = (0, xh.useState)(lh.getState);
-         return (0, xh.useEffect)((() => (bh(lh.getState()), lh.subscribe((() => {
-           bh(lh.getState())
-         })))), []), hh
-       }(),
-       bh = lh.activeKey();
-     return {
-       ...hh,
-       active: bh,
-       isSelected: Bh => {
-         return (xh = bh ? hh.selected : null) === (Vh = Bh) || null !== xh && null !== Vh && xh.keyId === Vh.keyId && xh.modelId === Vh.modelId;
-         var xh, Vh
- ... (7 more removed lines; see GitHub link above)
+     Qm.d(xm, {
+       e: () => Om,
+       f: () => am
+     });
+     const Xm = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (5 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18821-L18822` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2104-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2104-L2109) · [Before (L18821-L18822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18821-L18822)

```diff
-       setRemember: hh => {
-         lh.setRemember(hh)
+       Om = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18824-L18872` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2111-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2111-L2272) · [Before (L18824-L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18824-L18872)

```diff
-     }
-   }
-   async function ih(hh, bh) {
-     var Bh;
-     let {
-       provider: xh,
-       key: Vh,
-       baseUrl: Oh,
-       modelName: vh
-     } = hh;
-     const Zh = null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.trim()) && void 0 !== Bh ? Bh : "";
-     let Rh = [];
-     try {
-       Rh = (await Wh(xh, Vh, Oh).check(bh)).models
-     } catch (nh) {
-       if (!("custom" === xh && nh instanceof kh.b && ("failed" === nh.problem || "noModel" === nh.problem))) throw nh
- ... (33 more removed lines; see GitHub link above)
+   },
+   10594: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18890-L18902` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2275-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2275-L2290) · [Before (L18890-L18902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18890-L18902)

```diff
-     var Rh, nh, oh
-   }
- }, 10138: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     e: () => oh,
-     f: () => Oh,
-     g: () => vh
-   });
-   Bh(10132);
-   var xh = Bh(52),
-     Vh = Bh(8343),
-     kh = Bh(1364);
-   const Oh = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10417: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Dm,
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
+     });
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18904-L18906` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2292-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2292-L2295) · [Before (L18904-L18906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18904-L18906)

```diff
-   function vh(hh, bh) {
-     return hh === bh ? hh : `${hh} (${bh})`
-   }
+     function Km(mm) {
+       var xm;
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
+     }
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18908-L18920` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2297-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2297-L2298) · [Before (L18908-L18920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18908-L18920)

```diff
-   function Zh(hh) {
-     const bh = [];
-     let Bh = 0;
-     for (const xh of hh.matchAll(Oh)) {
-       xh.index > Bh && bh.push(hh.slice(Bh, xh.index));
-       const [, Vh, Oh, Zh, Rh, nh, oh] = xh;
-       void 0 !== Vh ? bh.push(vh(Vh, Oh)) : void 0 !== Zh || void 0 !== Rh ? bh.push((0, kh.jsx)("strong", {
-         children: null !== Zh && void 0 !== Zh ? Zh : Rh
-       }, xh.index)) : void 0 !== nh ? bh.push((0, kh.jsx)("em", {
-         children: nh
-       }, xh.index)) : bh.push((0, kh.jsx)("code", {
-         children: oh
-       }, xh.index)), Bh = xh.index + xh[0].length
+     function ym(mm) {
+       return cm.has(mm)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18925-L18936` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2301-L2304) · [Before (L18925-L18936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18925-L18936)

```diff
-   function Rh(hh, bh) {
-     let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const xh = hh.map(((hh, bh) => (0, kh.jsxs)("li", {
-       children: [Zh(hh.text), hh.children.length > 0 && Rh(hh.children, !1)]
-     }, bh)));
-     return bh ? (0, kh.jsx)("ol", {
-       start: Bh,
-       children: xh
-     }) : (0, kh.jsx)("ul", {
-       children: xh
-     })
-   }
+     function em(mm) {
+       return Km(mm) || ym(mm)
+     }
+     const Fm = ["SuperGem", "MemberCore"];
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18938-L18985` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2306-L2307) · [Before (L18938-L18985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18938-L18985)

```diff
-   function nh(hh, bh) {
-     switch (hh.kind) {
-       case "heading":
-         return hh.level <= 2 ? (0, kh.jsx)("h3", {
-           children: Zh(hh.text)
-         }, bh) : (0, kh.jsx)("h4", {
-           children: Zh(hh.text)
-         }, bh);
-       case "paragraph":
-         return (0, kh.jsx)("p", {
-           children: Zh(hh.text)
-         }, bh);
-       case "list":
-         return (0, kh.jsx)(xh.Fragment, {
-           children: Rh(hh.items, hh.ordered)
-         }, bh);
- ... (32 more removed lines; see GitHub link above)
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18987` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2309) · [Before (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18987)

```diff
-   }
+     let Vm = null;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L18989-L19021` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2311-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2311-L2313) · [Before (L18989-L19021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L18989-L19021)

```diff
-   function oh(hh) {
-     let {
-       markdown: bh
-     } = hh, Bh = 0;
-     return (0, kh.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, Vh.D)(bh).map(((hh, bh) => {
-         if ("list" !== hh.kind || !hh.ordered) return Bh = 0, nh(hh, bh);
-         const Vh = Bh + 1;
-         return Bh += hh.items.length, (0, kh.jsx)(xh.Fragment, {
-           children: Rh(hh.items, !0, Vh)
-         }, bh)
-       }))
-     })
-   }
- }, 8420: (hh, bh, Bh) => {
- ... (17 more removed lines; see GitHub link above)
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     }
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19023-L19025` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2315-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2315-L2336) · [Before (L19023-L19025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L19023-L19025)

```diff
-   function vh(hh, bh) {
-     return `${hh.url}${encodeURIComponent(bh.toWellFormed())}`
-   }
+     function um(mm) {
+       var xm, Qm;
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10392: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => bm,
+       C: () => Om,
+       c: () => Fm,
+       d: () => Vm,
+       h: () => em,
+       l: () => gm,
+       m: () => ym,
+       q: () => cm,
+       s: () => Km,
+ ... (6 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19027-L19034` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2338-L2339) · [Before (L19027-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L19027-L19034)

```diff
-   function Zh(hh) {
-     const bh = vh(Vh, hh);
-     return bh.length <= 3e4 ? {
-       url: bh,
-       sendsPrompt: !0
-     } : {
-       url: new URL(Vh.url).origin,
-       sendsPrompt: !1
+     function Om(mm) {
+       return "string" === typeof mm && Xm.test(mm)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19036-L19040` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2341-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2341-L2358) · [Before (L19036-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L19036-L19040)

```diff
-   }
- }, 8428: (hh, bh, Bh) => {
-   function xh(hh) {
-     return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const nm = 40,
+       gm = 200,
+       Ym = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       cm = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19042-L19062` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2360-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2360-L2362) · [Before (L19042-L19062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L19042-L19062)

```diff
-   function Vh(hh) {
-     return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
-   }
-   Bh.d(bh, {
-     e: () => Vh,
-     f: () => xh
-   })
- }, 55545: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     c: () => nh,
-     g: () => vh,
-     k: () => Vh,
-     o: () => xh,
-     q: () => Rh
-   });
-   const xh = 10,
- ... (5 more removed lines; see GitHub link above)
+     function em(mm) {
+       return void 0 !== mm.draft && null !== mm.draft && "rejected" !== mm.status
+     }
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L19064-L19066` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2364-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2364-L2385) · [Before (L19064-L19066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/129.js#L19064-L19066)

```diff
-   function Rh(hh) {
-     var bh, Bh, xh, Vh, Rh, nh, oh;
-     return hh.messages.length > Oh || hh.messages.some((hh => hh.content.length > vh)) || (null !== (bh = null === (Bh = hh.toolsJson) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) > Zh || (null !== (xh = null === (Vh = hh.request) || void 0 === Vh ? void 0 :  … [truncated]
+     function Fm(mm) {
+       return void 0 === mm.live || null === mm.live
+     }
+     const bm = 50,
+       Vm = 50
+   },
+   10422: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10575: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 150];
+ export const ids = [130, 714];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   13924: (hh, bh, Bh) => {
+   55420: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L6)

```diff
-       d: () => wh
+       e: () => Fm,
+       f: () => em,
+       i: () => ym,
+       l: () => cm,
+       m: () => nm,
+       q: () => Km,
+       u: () => gm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L14-L24) · [Before (L8-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L8-L240)

```diff
-     var xh = Bh(1546),
-       Vh = Bh(1320),
-       kh = Bh(1326),
-       Oh = Bh.n(kh),
-       vh = Bh(52),
-       Zh = Bh(1965),
-       Rh = Bh(5596),
-       nh = Bh(1467),
-       oh = Bh(3319),
-       Wh = Bh(1937),
-       Th = Bh(3306),
-       Hh = Bh(5287),
-       th = Bh(5662),
-       fh = Bh(1388),
-       Xh = Bh(1364);
-     const Kh = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(55384),
+       Om = Qm(55395);
+     const nm = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Xm.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (mm => {
+           this.setStatus(mm)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = mm => (this.listeners.add(mm), () => {
+           this.listeners.delete(mm)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L26-L34) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(mm) {
+         this.status = mm;
+         for (const xm of this.listeners) xm()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L36-L40) · [Before (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L245-L290)

```diff
-     function lh(hh) {
-       let {
-         event: bh,
-         progress: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, nh.D)(), Vh = null !== Bh && bh.prizeGoals.some(((hh, bh) => Bh[bh] >= hh.target));
-       let kh = 1 === bh.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return Vh && (kh = "gameEvents:prizeEarned"), (0, Xh.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Xh.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: xh(kh)
-         }), (0, Xh.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function gm() {
+       const [mm, xm] = (0, am.useState)(nm.getStatus);
+       return (0, am.useEffect)((() => (xm(nm.getStatus()), nm.subscribe((() => {
+         xm(nm.getStatus())
+       })))), []), mm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L43-L45) · [Before (L331-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L331-L426)

```diff
-     function sh(hh) {
-       let {
-         gameNameWithVariation: bh
-       } = hh;
-       const Bh = (0, Ih.F)(bh),
-         [xh, Vh] = (0, Xh.useState)(null);
-       if ((0, Xh.useEffect)((() => {
-           if (!Bh) return;
-           let hh = !0;
-           return Promise.all([(0, Jh.h)(Bh), (0, ah.g)()]).then((bh => {
-             let [Bh] = bh;
-             hh && Vh(Bh)
-           })).catch((hh => {
-             console.error(`Failed to load the page copy for ${Bh.name}`, hh)
-           })), () => {
-             hh = !1
- ... (80 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       const Qm = (0, Om.P)(mm.resetsAt, xm);
+       return null === Qm ? "" : ` ${Qm}.`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L48-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L48-L60) · [Before (L490-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L490-L505)

```diff
-     function Dh() {
-       const hh = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zh].sort(((hh, bh) => hh.mmr - bh.mmr)),
-         bh = [];
-       for (let kh = 0; kh < hh.length; kh++) {
-         var Bh, xh, Vh;
-         const Oh = null !== (Bh = hh[kh].divisions) && void 0 !== Bh ? Bh : 1,
-           vh = hh[kh].mmr,
-           Zh = null !== (xh = null === (Vh = hh[kh + 1]) || void 0 === Vh ? void 0 : Vh.mmr) && void 0 !== xh ? xh : 1 / 0;
-         for (let Bh = 0; Bh < Oh; Bh++) bh.push({
-           name: 1 === Oh ? hh[kh].name : `${hh[kh].name} ${ch[Bh]}`,
-           shorthand: 1 === Oh ? "" : ch[Bh],
-           color: hh[kh].color,
-           icon: hh[kh].icon,
-           min: 1 === Oh ? vh : Math.round(vh + (Zh - vh) * Bh / Oh),
-           max: 1 === Oh ? Zh : Math.round(vh + (Zh - vh) * (Bh + 1) / Oh)
-         })
+     function cm(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Om.g)((null!==(xm=mm.availableFrom)&&void 0!==xm?xm:Qm)-Qm)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Ym(mm,Qm)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L64-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L64-L76) · [Before (L510-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L510-L519)

```diff
-     function jh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dh();
-       const bh = [];
-       for (const Bh of hh) {
-         const hh = "" === Bh.shorthand ? Bh.name : Bh.name.slice(0, -(Bh.shorthand.length + 1)),
-           xh = bh[bh.length - 1];
-         (null === xh || void 0 === xh ? void 0 : xh.name) === hh ? xh.tiers.push(Bh) : bh.push({
-           name: hh,
-           tiers: [Bh]
-         })
+     function Km(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (xm = mm.availableFrom) && void 0 !== xm ? xm : 0) > Qm;
+         case "noUsageLeft":
+           return mm.resetsAt > Qm;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L595-L602` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L81) · [Before (L595-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L595-L602)

```diff
-       let {
-         icon: bh
-       } = hh;
-       return Object.hasOwn(Rb, bh) ? (0, Fh.jsx)(tb, {
-         icon: bh
-       }, bh) : (0, Fh.jsx)(fb, {
-         url: Zb[bh]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Ym(mm,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L606-L632` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L85) · [Before (L606-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L606-L632)

```diff
-       let {
-         icon: bh
-       } = hh;
-       const [Bh, xh] = (0, Xh.useState)(null), [Vh, kh] = (0, Xh.useState)(!1);
-       return (0, Xh.useEffect)((() => {
-         let hh = !0;
-         return function(hh) {
-           let bh = Wb.get(hh);
-           return void 0 === bh && (bh = (0, Mh.d)().then((bh => {
-             let {
-               drawBlockIcon: Bh
-             } = bh;
-             return Bh(hh, nb, ob, (() => Rb[hh]))
-           })).then((hh => hh.toDataURL())), Wb.set(hh, bh), bh.catch((() => {
-             Wb.delete(hh)
-           }))), bh
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === mm || void 0 === mm ? void 0 : mm.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L636-L648` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L89-L91) · [Before (L636-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L636-L648)

```diff
-       let {
-         url: bh,
-         smooth: Bh = !1
-       } = hh;
-       return (0, Fh.jsx)("span", {
-         className: th()("RankedTierIcon", {
-           RankedTierIconSmooth: Bh
-         }),
-         style: void 0 === bh ? void 0 : {
-           backgroundImage: `url("${bh}")`
-         },
-         "aria-hidden": "true"
-       })
+       var xm, Qm;
+       const am = null === mm ? "" : null !== (xm = cm(mm)) && void 0 !== xm ? xm : "ok" === mm.availability ? (0, Om.B)(mm) : "";
+       return null !== (Qm = em(mm)) && void 0 !== Qm ? Qm : `Bloxd's own AI. ${am}`.trim()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L652-L665` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L151-L157) · [Before (L652-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L652-L665)

```diff
-       let {
-         name: bh,
-         color: Bh
-       } = hh;
-       const xh = bh === Tb;
-       return (0, Fh.jsx)("span", {
-         className: th()("RankedTierName", {
-           RankedTierNameTop: xh
-         }),
-         style: xh ? void 0 : {
-           color: (0, Ah.f)(Bh)
-         },
-         children: bh
-       })
+       return mm > 36e5
+     }
+ 
+     function nm(mm, xm) {
+       var Qm;
+       const am = null === (Qm = mm.headers.get(xm)) || void 0 === Qm ? void 0 : Qm.trim();
+       return void 0 !== am && /^\d+$/.test(am) ? Number(am) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L671-L675` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L161-L163) · [Before (L671-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L671-L675)

```diff
-       let {
-         min: bh,
-         max: Bh
-       } = hh;
-       return Bh === 1 / 0 ? `${bh}+` : `${bh}\u2013${Bh-1}`
+       var xm;
+       const Qm = null !== (xm = nm(mm, "retry-after")) && void 0 !== xm ? xm : nm(mm, "ratelimit-reset");
+       return null === Qm ? null : 1e3 * Qm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L678-L733` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L166-L167) · [Before (L678-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L678-L733)

```diff
-     function lb() {
-       const {
-         t: hh
-       } = (0, Rh.D)();
-       return (0, Fh.jsxs)(Fh.Fragment, {
-         children: [(0, Fh.jsx)(mb.e, {
-           children: hh("homePage:rankGuide")
-         }), (0, Fh.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, Fh.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, Fh.jsx)("thead", {
-               children: (0, Fh.jsxs)("tr", {
-                 children: [(0, Fh.jsx)("th", {
-                   scope: "col",
-                   children: hh("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       return `${function(mm){var xm;if("string"===typeof mm)return mm;if(429!==mm.status)return`http-${mm.status}`;if(Om(null!==(xm=gm(mm))&&void 0!==xm?xm:0))return"yearly-limit";const Qm=nm(mm,"retry-after");return null===Qm?"busy":`busy-ra${Qm}`}(xm)}__${mm.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L735` → after: `L169-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L169-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L169-L189) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L735)

```diff
-     let Cb = !1;
+     new class {
+       constructor(mm) {
+         this.loadReporter = mm, this.reportedCodes = new Set
+       }
+       report(mm, xm) {
+         const Qm = Ym(mm, xm);
+         "undefined" === typeof window || this.reportedCodes.has(Qm) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Qm), this.loadReporter().then((xm => {
+           let {
+             reportCappedWasmFailure: am
+           } = xm;
+           am("ai_helper_failed", `World Code AI: ${mm} failed`, Qm)
+         })).catch((mm => {
+           console.error("World Code AI: couldn't report a failure", mm)
+         })))
+       }
+     }((() => Qm.e(306).then((() => Qm(41923)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L737-L745` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L191-L201) · [Before (L737-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L737-L745)

```diff
-     function ib() {
-       if (Cb) return;
-       Cb = !0;
-       Kb.NotificationProvider.showCustomPopup({
-         body: (0, Fh.jsx)(lb, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         Cb = !1
-       }))
+     function bm(mm) {
+       var xm;
+       return {
+         format: null !== (xm = mm.callFormat) && void 0 !== xm ? xm : "simple",
+         nativeTools: !0 === mm.nativeTools
+       }
+     }
+     class Vm extends Error {
+       constructor(mm, xm) {
+         super(`World Code AI ${mm}`), this.reason = mm, this.why = xm
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L750` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L205-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L205-L219) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L750)

```diff
-       return `rankedStandingLines:${hh}`
+       switch (mm) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L754-L756` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L223-L228) · [Before (L754-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(Qb(hh), String(bh))
-       } catch {}
+       var Qm, am, Xm, Om, nm;
+       const gm = mm[null !== (Qm = xm.index) && void 0 !== Qm ? Qm : 0] ??= {
+         name: "",
+         args: ""
+       };
+       gm.name += null !== (am = null === (Xm = xm.function) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : "", gm.args += null !== (Om = null === (nm = xm.function) || void 0 === nm ? void 0 : nm.arguments) && void 0 !== Om ? Om : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L760-L791` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L232) · [Before (L760-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L760-L791)

```diff
-       var bh;
-       let {
-         standing: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Rh.D)(), Vh = Yb.find((hh => {
-         let {
-           name: bh
-         } = hh;
-         return bh === Bh.tierName
-       }));
-       return (0, Fh.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, Fh.jsx)(Uh.b, {
-           name: "pc" === Bh.inputClass ? "desktop" : "mobile-screen-button",
- ... (16 more removed lines; see GitHub link above)
+       return "mcp" === mm ? "simple" : mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L794-L808` → after: `L235-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L235-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L235-L272) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L794-L808)

```diff
-     function db(hh) {
-       let {
-         gameNameWithVariation: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Rh.D)(), {
-         userContext: xh,
-         isUserContextUpdating: Vh
-       } = (0, Ch.e)(), kh = (0, eh.ob)(bh), Oh = (0, eh.wb)(bh) === Gh && function(hh) {
-         return yh.includes(hh)
-       }(kh), [vh, Zh] = (0, Xh.useState)(null), nh = `${xh.getPlayerName()}|${bh}`;
-       (0, Xh.useEffect)((() => {
-         let hh = !0;
-         return Oh && !Vh && async function(hh, bh) {
+     function tm(mm, xm, Qm, am) {
+       let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return Jm(mm, xm, Qm, Pm(am), Xm).answer
+     }
+ 
+     function Jm(mm, xm, Qm, Xm, Om) {
+       let nm = !1;
+       const gm = Qm.flatMap((mm => {
+         const xm = (0, em.l)(mm.name, mm.args);
+         return nm ||= null === xm && (0, em.t)(mm.name), null === xm ? [] : [(0, Fm.n)((0, am.b)(Xm), xm.name, xm.args)]
+       }));
+       let Ym = !1;
+       return 0 !== gm.length || 0 !== (0, em.m)(mm, Xm).length || mm.includes("```") || (gm.push(...Om ? [] : (0, em.e)(xm, Xm, cm.q)), Ym = gm.length > 0), {
+         answer: [mm, ...gm].join("\n\n").trim(),
+         hasCallsFromReasoning: Ym,
+         hasUnreadableEdit: nm
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L810-L840` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L274) · [Before (L810-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L810-L840)

```diff
-             const Bh = await (0, rh.postJsonWithMetricsCookiesAndJsonResponse)(`${Ph.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: bh
-             }, {
-               retries: 1
-             }, hh.getMetricsCookies());
-             return Array.isArray(null === Bh || void 0 === Bh ? void 0 : Bh.standings) ? Bh.standings : null
-           } catch (Bh) {
-             return console.error("Failed to fetch ranked standing:", Bh), null
-           }
-         }(xh, kh).then((Bh => {
-           hh && null !== Bh && (Zh({
-             key: nh,
-             standings: Bh
-           }), 0 === Bh.length && Lb(bh, 0))
-         })), () => {
-           hh = !1
- ... (15 more removed lines; see GitHub link above)
+             am = JSON.parse(Qm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L842-L848` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L276) · [Before (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L842-L848)

```diff
-             return 0
-           }
-         }(bh);
-         return 0 === hh ? null : (0, Fh.jsx)("div", {
-           className: "RankedStandings",
-           style: {
-             "--ranked-standing-lines": hh
+             continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L850` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L278-L279) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L850)

```diff
-         })
+           xm(am)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L866-L891` → after: `L282-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L282-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L282-L328) · [Before (L866-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L866-L891)

```diff
-     var Ib = Bh(7724),
-       Jb = Bh(87),
-       Sb = Bh(1965),
-       ab = Bh(7666),
-       Nb = Bh(2190),
-       gb = Bh(1986),
-       Fb = Bh(1974),
-       sb = Bh(2080),
-       qb = Bh(1339),
-       zb = Bh(3121),
-       cb = Bh(3306),
-       Db = Bh(745),
-       jb = Bh(128),
-       eb = Bh(1305),
-       Gb = Bh(2007),
-       yb = Bh(1173),
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Zm(mm) {
+       return mm.map((mm => ({
+         type: "function",
+         function: {
+           name: mm.name,
+           description: mm.description,
+           parameters: mm.inputSchema
+         }
+       })))
+     }
+ 
+     function km(mm, xm, Qm, am, Xm) {
+       var Om;
+       let nm = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         gm = xm;
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L895-L896` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L332-L335) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L895-L896)

```diff
-         preview: bh,
-         isBroken: Bh
+         words: xm,
+         isCutShort: Qm,
+         hasUnreadableEdit: am,
+         leavesCodeSame: Xm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L898-L913` → after: `L337-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L337-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L337-L371) · [Before (L898-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L898-L913)

```diff
-       const xh = null === bh ? null : (0, Oh.e)(bh, "small"),
-         Vh = (0, kh.f)(null !== xh && void 0 !== xh ? xh : Oh.m);
-       return null === bh ? (0, Fh.jsx)("div", {
-         className: th()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: Bh
-         }),
-         children: (0, Fh.jsx)(Uh.b, {
-           name: Bh ? "triangle-exclamation" : "star"
-         })
-       }) : (0, Fh.jsx)("div", {
-         className: th()("FeaturedGamesPopupSlotThumbnail", Zh.e),
-         style: (0, Zh.d)(Vh),
-         role: "img",
-         "aria-label": bh.name,
-         children: (0, Fh.jsx)(Zh.b, {
-           image: Vh
+       return !Qm && (!0 === am || Xm || Gm(xm) && !xm.includes("?"))
+     }
+   },
+   55377: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km
+     });
+     var am = Qm(55391),
+       Xm = Qm(55384);
+     const Om = 15e3,
+       nm = am.c;
+     let gm = [],
+       Ym = 0,
+       cm = null;
+ 
+     function Km() {
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L919-L929` → after: `L475-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L475-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L475-L514) · [Before (L919-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L919-L929)

```diff
-       let {
-         schematicId: bh,
-         gameName: Bh
-       } = hh;
-       const {
-         userContext: xh
-       } = (0, Ch.e)(), kh = (0, bB.b)(), [Oh, vh] = (0, Xh.useState)(null), [Zh, Rh] = (0, Xh.useState)(null), [nh, oh] = (0, Xh.useState)(!1), Wh = (0, Xh.useCallback)((() => {
-         Rh(null), Sb.c.getFeaturedGames(xh).then((hh => {
-           kh.current && vh(hh.slots)
-         })).catch((hh => {
-           console.error("Failed to get featured games", hh), kh.current && Rh("Failed to load featured games")
+       if ("deepseek" !== mm) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(em)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function bm() {
+       try {
+         window.localStorage.setItem(em, "1")
+       } catch {}
+     }
+ 
+     function Vm() {
+       try {
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L931-L1025` → after: `L516-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L516-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L516-L596) · [Before (L931-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L931-L1025)

```diff
-       }), [xh, kh]);
-       (0, Xh.useEffect)((() => {
-         Wh()
-       }), [Wh]);
-       const Hh = (hh, bh) => {
-         nh || (oh(!0), Sb.c.setFeaturedGame(xh, hh, bh).then((() => {
-           kh.current && Wh()
-         })).catch((hh => {
-           console.error("Failed to set featured game", hh), kh.current && Rh("Failed to update the featured slot")
-         })).finally((() => {
-           kh.current && oh(!1)
-         })))
-       };
-       return (0, Fh.jsxs)("div", {
-         className: "FeaturedGamesPopupBody",
-         children: [(0, Fh.jsx)(mb.e, {
- ... (79 more removed lines; see GitHub link above)
+       }
+       isAnswering() {
+         var mm;
+         return this.state.picked && "ok" === (null === (mm = this.state.status) || void 0 === mm ? void 0 : mm.availability)
+       }
+       wF() {
+         Om.p.select(null), this.update({
+           picked: !0
+         })
+       }
+       unpick() {
+         this.update({
+           picked: !1
+         })
+       }
+       setStatus(mm) {
+ ... (65 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1034-L1037` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L606-L607) · [Before (L1034-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1034-L1037)

```diff
-         customLobbies: bh,
-         favouriteLobbies: Bh,
-         toggleLikeLobby: xh,
-         showReport: Vh
+         canBuySuperRank: am,
+         holdsSuperGems: Xm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1039-L1055` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L609) · [Before (L1039-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1039-L1055)

```diff
-       const [kh, Oh] = (0, Xh.useState)(vB);
-       return (0, Xh.useEffect)((() => {
-         if (kh >= bh.length) return;
-         let hh = !0;
-         return (0, ah.g)().then((() => {
-           hh && Oh(kh + ZB)
-         })), () => {
-           hh = !1
-         }
-       }), [kh, bh.length]), (0, Fh.jsx)(Fh.Fragment, {
-         children: bh.slice(0, kh).map((hh => (0, Fh.jsx)(OB.e, {
-           customLobby: hh,
-           favouriteLobbies: Bh,
-           toggleLikeLobby: xh,
-           showReport: Vh
-         }, hh.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== am || !0 === Xm) && (null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.usagePointsPerGem) && void 0 !== Qm ? Qm : 0) > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1090-L1107` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L613-L620) · [Before (L1090-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1090-L1107)

```diff
-       const Bh = Mb.j[hh.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Oh.e)(hh, "large"),
-         badges: (0, oh.filterBadges)(null === Bh || void 0 === Bh ? void 0 : Bh.badges),
-         category: hh.gameCategory,
-         title: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.title) ? bh(Bh.title) : hh.name,
-         variationTitle: null,
-         description: void 0 !== (null === Bh || void 0 === Bh ? void 0 : Bh.description) ? bh(Bh.description) : hh.description,
-         ownerSocialPreviewWithoutLocation: "owner" in hh ? hh.owner : null,
-         ccu: hh.ccu,
-         favourites: hh.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in hh ? hh.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return Am(mm, xm) && ("noUsageLeft" === mm.availability || "guest" === mm.availability || "tooNew" === mm.availability)
+     }
+ 
+     function km(mm, xm) {
+       return "ok" === mm.availability || Zm(mm, {
+         ...xm,
+         holdsSuperGems: !1 !== xm.holdsSuperGems
+       }) || !1 !== xm.canBuySuperRank && Jm(mm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1111-L1118` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L624) · [Before (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1111-L1118)

```diff
-       var bh, Bh, xh;
-       return null !== (bh = null !== (Bh = (0, mB.l)() ? function(hh) {
-         for (const [bh, Bh] of Object.entries(wB)) {
-           const xh = [bh, ...Bh.map((hh => (0, eh.sb)(bh, hh)))];
-           if (xh.includes(hh)) return xh
-         }
-         return null
-       }(hh) : null) && void 0 !== Bh ? Bh : null === (xh = Mb.e[hh]) || void 0 === xh ? void 0 : xh.listedVariations) && void 0 !== bh ? bh : null
+       return Zm(mm.status, mm) || !0 === mm.canBuySuperRank && Jm(mm.status)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1122-L1130` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L627-L628) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1122-L1130)

```diff
-     function LB() {
-       const {
-         gameNameWithVariation: hh
-       } = (0, gb.t)();
-       if ((0, Xh.useEffect)(TB.u, []), hh && (0, Db.p)(hh)) return (0, Fh.jsx)(pB, {
-         urlId: hh
-       }, hh);
-       const bh = hh && (0, jb.i)(hh) ? hh : "firstParty";
-       return (0, Fh.jsx)(IB, {}, bh)
+     function Sm(mm) {
+       return om(mm) ? null : tm(mm.status)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1134-L1170` → after: `L632-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L632-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L632-L654) · [Before (L1134-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1134-L1170)

```diff
-       let {
-         urlId: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Rh.D)(), {
-         userContext: xh,
-         isUserContextUpdating: Vh
-       } = (0, Ch.e)(), kh = (0, Xh.useMemo)((() => (0, Nb.i)(bh)), [bh]);
-       (0, Xh.useMemo)((() => {
-         if (null === kh) return;
-         const hh = rh.userContextManager.peekCurrentUserContext();
-         (null !== hh ? Sb.c.getGame(hh, kh.schematicId) : rh.userContextManager.getCurrentUserContext().then((hh => Sb.c.getGame(hh, kh.schematicId)))).catch((hh => {
-           null === (0, Sb.j)(hh) && console.error(`Failed to get the custom game ${kh.schematicId}`, hh), (0, Nb.f)(bh)
-         }))
-       }), [kh, bh]);
- ... (21 more removed lines; see GitHub link above)
+       const xm = Zm(mm.status, mm) ? null : tm(mm.status);
+       return null !== xm && void 0 !== xm ? xm : `Bloxd's better AI. ${mm.status?fm(mm.status):""}`.trim()
+     }
+ 
+     function rm(mm) {
+       return null === mm.status || null === Sm(mm) ? mm.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : mm.status.isSuper || "unavailable" === mm.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function dm(mm) {
+       return mm.picked && null === Sm(mm)
+     }
+ 
+     function sm(mm) {
+       return mm.picked && om(mm)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1174` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L658) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1174)

```diff
-       (0, Fb.navigateToHomePage)(), (0, KB.g)(hh, bh)
+       return mm <= xm ? null : `Limit resets in ${(0,nm.c)(Math.ceil((mm-xm)/6e4))}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1178-L1222` → after: `L662-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L662-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L662-L716) · [Before (L1178-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1178-L1222)

```diff
-       var bh, Bh, vh, Hh, Jh, Sh, ah, Nh;
-       let {
-         gameNameWithVariation: gh,
-         knownCustomGame: qh = null
-       } = hh;
-       const {
-         t: zh
-       } = (0, Rh.D)();
-       (0, Ub.k)();
-       const ch = (0, Ub.o)(),
-         {
-           userContext: Dh,
-           isUserContextUpdating: jh
-         } = (0, Ch.e)(),
-         Gh = (0, WB.h)(),
-         yh = (0, Fb.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const xm = Math.max(1, Math.ceil(mm / Xm.e));
+       return 1 === xm ? "1 day" : `${xm} days`
+     }
+     const Nm = ["busy", "tooLong", "tooLarge"];
+ 
+     function wm(mm) {
+       return Nm.includes(mm)
+     }
+ 
+     function Im(mm) {
+       switch (mm) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1224-L1255` → after: `L718-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L718-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L718-L767) · [Before (L1224-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1224-L1255)

```diff
-       uh = Ah.gameNameWithVariation, (0, Xh.useEffect)((() => {
-         if (!fB.c.has(uh)) return XB.d.setViewingGame(uh), () => {
-           XB.d.setViewingGame(null)
-         }
-       }), [uh]);
-       const [hb, bb] = (0, Xh.useState)(""), Bb = Xh.useRef(null), [xb, Vb] = (0, Xh.useState)(), kb = (0, jb.i)(Mh.gameNameWithVariation), Ob = (0, Xh.useMemo)((() => kb ? null : function(hh, bh, Bh) {
-         var xh, Vh;
-         const kh = Mb.e[hh];
-         return (0, lB.K)(kh) ? null : {
-           listedVariations: YB(hh),
-           backgroundImage: (0, Oh.i)(hh, (0, Oh.b)(kh)),
-           badges: (0, oh.filterBadges)(kh.badges),
-           category: kh.type,
-           title: Bh(kh.title),
-           variationTitle: kh.variationTitle ? Bh(kh.variationTitle) : null,
-           description: Bh(kh.description),
- ... (16 more removed lines; see GitHub link above)
+       const am = mm.getPropertiesOfType(mm.getNonNullableType(xm)),
+         Xm = null !== (Qm = am.find((mm => "color" === mm.name))) && void 0 !== Qm ? Qm : am[0];
+       if (!Xm) return;
+       const Om = mm.typeToString(mm.getNonNullableType(mm.getTypeOfSymbol(Xm))),
+         nm = "color" === Xm.name ? '"red"' : Om.includes("number") ? "1" : "boolean" === Om ? "true" : '"..."';
+       return `{ ${Xm.name}: ${nm} }`
+     }
+ 
+     function Km(mm) {
+       const xm = mm.replace(/\s+/g, " ");
+       return xm.length > 40 ? `${xm.slice(0,37)}...` : xm
+     }
+ 
+     function ym(mm) {
+       return mm.isUnion() ? mm.types.every((mm => 0 !== (mm.flags & Xm().TypeFlags.Object))) : 0 !== (mm.flags & Xm().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1257-L1399` → after: `L769-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L769-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L769-L926) · [Before (L1257-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1257-L1399)

```diff
-         const kh = hh => {
-             const Bh = (0, jb.s)(hh),
-               xh = bh.find((bh => "custom" === bh.type ? bh.schematicId === Bh : bh.gameNameWithVariation === hh));
-             return xh ? [...xh.recentLobbies] : []
-           },
-           Oh = (0, oh.getRecentGameNameWithVariationLobbiesKey)(hh),
-           vh = null !== (Vh = nh.e.getItem(Oh)) && void 0 !== Vh ? Vh : [],
-           Zh = [...kh(hh), ...vh],
-           Rh = [];
-         for (const nh of Zh)(0, ub.t)(nh) && !Rh.includes(nh) && Rh.push(nh);
-         let Wh = Zh;
-         if (Bh) {
-           const hh = kh("classic_worlds"),
-             bh = Zh.filter((bh => !hh.includes(bh)));
-           Wh = [...hh, ...bh]
-         }
- ... (127 more removed lines; see GitHub link above)
+         if (mm.getTypeOfSymbol(xm).flags & Xm().TypeFlags.Undefined) return !0;
+         const nm = Qm.getProperty(xm.name),
+           gm = nm ? mm.getTypeOfSymbol(nm) : null === (Om = mm.getIndexInfoOfType(Qm, Xm().IndexKind.String)) || void 0 === Om ? void 0 : Om.type;
+         return void 0 !== gm && am(mm.getTypeOfSymbol(xm), gm)
+       })) : Qm.isNumberLiteral() && xm.flags === Xm().TypeFlags.Number || Qm.isStringLiteral() && xm.flags === Xm().TypeFlags.String))
+     }
+ 
+     function bm(mm, xm) {
+       return Xm().isTypeReferenceNode(mm) && Xm().isIdentifier(mm.typeName) && xm.has(mm.typeName.text) || !!Xm().forEachChild(mm, (mm => bm(mm, xm) || void 0))
+     }
+ 
+     function Vm(mm, xm) {
+       const Qm = new Set,
+         am = Om => {
+           if (gm(Om, mm)) {
+             var nm, Ym, cm;
+ ... (142 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1401-L1404` → after: `L928-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L928-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L928-L1040) · [Before (L1401-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1401-L1404)

```diff
-         })).catch((bh => {
-           console.error("Failed to get open custom lobbies", bh), hh && wb(!1)
-         }))), () => {
-           hh = !1
+         },
+         em = Ym(Om, xm);
+       for (const Xm of em)
+         for (const mm of Xm.arguments) ym(mm, 0);
+       if (gm.length > 0) {
+         const xm = Math.min(...gm.map((mm => mm.depth)));
+         return (0, nm.d)(mm, gm.flatMap((mm => mm.depth !== xm || mm.RK ? [] : [mm.edit])))
+       }
+       const Fm = em.flatMap((mm => {
+         const xm = mm.arguments.find((mm => Xm().isStringLiteral(mm) && mm.text === Qm));
+         return xm ? [cm(xm, am, Om)] : []
+       }));
+       return (0, nm.d)(mm, Fm)
+     }
+ 
+     function em(mm, xm, Qm) {
+ ... (97 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1406-L1414` → after: `L1042-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1042-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1042-L1107) · [Before (L1406-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1406-L1414)

```diff
-       }), [jh, Mh, Qb, Tb.showWorldsInsteadOfCustomLobbies, Tb.canCreateCustomLobbies, Dh]);
-       const wB = (0, Xh.useCallback)((async hh => {
-           try {
-             if (!ib) return;
-             ib.includes(hh) ? (Sb.c.unfavouriteLobby(Dh, hh), Yb(ib.filter((bh => bh !== hh)))) : (Sb.c.favouriteLobby(Dh, hh).catch((hh => {
-               console.error("Failed to favourite lobby", hh)
-             })), Yb([...ib, hh]))
-           } catch (bh) {
-             console.error("Failed to like lobby", bh)
+       return (0, nm.d)(mm, Om)
+     }
+ 
+     function rm(mm) {
+       return tm.flatMap((xm => Ym(mm, xm).flatMap((mm => mm.arguments.flatMap((xm => {
+         if (!Vm(mm, xm)) return [];
+         const Qm = Xm().isObjectLiteralExpression(xm) ? xm.properties.filter(Xm().isPropertyAssignment) : [];
+         return [{
+           value: xm,
+           texts: Qm.filter((mm => {
+             var xm;
+             return ["content", "subtitle"].includes(null !== (xm = (0, nm.m)(mm)) && void 0 !== xm ? xm : "")
+           }))
+         }]
+       }))))))
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1416-L1829` → after: `L1109-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1109-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1109-L1134) · [Before (L1416-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1416-L1829)

```diff
-         }), [Dh, ib]),
-         LB = (null === xb || void 0 === xb ? void 0 : xb.schematicId) === (0, jb.s)(Ah.gameNameWithVariation) ? xb : null,
-         pB = LB && (0, Ih.H)(Ah.gameNameWithVariation, (hh => zh(hh)), LB);
-       (0, sb.e)(LB && (0, Ih.y)(Ah.gameNameWithVariation, LB));
-       const IB = Jb.featureFlags.canUseCustomLobbies && !0 === Tb.canCreateCustomLobbies;
-       (0, Xh.useEffect)((() => {
-         IB && (0, zb.i)()
-       }), [IB]);
-       const SB = (0, Fh.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, Fh.jsx)(sh, {
-           gameNameWithVariation: Mh.gameNameWithVariation
-         })
-       });
-       return (0, Fh.jsx)(Fh.Fragment, {
-         children: (0, Fh.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           const gm = Om.parent;
+           return !(!Xm().isCallExpression(gm) || gm.expression.getText(xm) !== Qm) && (Om === am ? !tm.includes(Qm) : Vm(gm, Om))
+         }(mm, am, xm)));
+       return ym ? (0, nm.d)(mm, Km.map((mm => ({
+         from: mm.parent.getStart(am),
+         to: mm.parent.getEnd(),
+         text: mm.getText(am)
+       })))) : mm
+     }
+     const Gm = new Map([
+       ["api.sendMessage", 1],
+       ["api.broadcastMessage", 0]
+     ]);
+ 
+     function fm(mm, xm) {
+       return Xm().isIdentifier(mm) ? mm.text === xm : mm.elements.some((mm => !Xm().isOmittedExpression(mm) && fm(mm.name, xm)))
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1833-L1836` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1138-L1139) · [Before (L1833-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1833-L1836)

```diff
-       let {
-         variation: bh,
-         isSelected: Bh,
-         children: Vh
+       const {
+         parent: xm
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1838-L1866` → after: `L1141-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1141-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1141-L1261) · [Before (L1838-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1838-L1866)

```diff
-       const Rh = Mb.e[bh],
-         oh = (0, Oh.i)(bh, (0, Oh.k)(Rh)),
-         Wh = (0, kh.f)(oh),
-         Th = (0, vh.d)([(0, Oh.f)(bh, (0, Oh.b)(Rh))]);
-       return (0, Fh.jsxs)(xh.c, {
-         as: Fb.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, Ih.y)(bh),
-         replace: !0,
-         className: th()("GameInformationVariation", Zh.e, {
-           SelectedGameInformationVariation: Bh
-         }),
-         onClick: hh => {
-           if (!(0, qb.e)(hh)) return;
-           const Bh = (0, mh.r)(bh);
- ... (13 more removed lines; see GitHub link above)
+       return (Xm().isPropertyAccessExpression(xm) || Xm().isPropertyAssignment(xm) || Xm().isPropertySignature(xm) || Xm().isMethodSignature(xm) || Xm().isEnumMember(xm) || Xm().isMethodDeclaration(xm) || Xm().isPropertyDeclaration(xm) || Xm().isGetAccessorDeclaration(xm) || Xm() … [truncated]
+     }
+ 
+     function Nm(mm, xm, Qm, am) {
+       let Om, nm;
+       for (let Vm = mm; !Om; Vm = Vm.parent) {
+         if (Xm().isFunctionLike(Vm) || Xm().isSourceFile(Vm)) return;
+         const xm = Xm().isForStatement(Vm) || Xm().isForInStatement(Vm) || Xm().isForOfStatement(Vm) ? Vm.initializer : void 0;
+         if (void 0 !== xm && Xm().isVariableDeclarationList(xm) && xm.declarations.some((xm => fm(xm.name, mm.text))) || Xm().isCatchClause(Vm) && void 0 !== Vm.variableDeclaration && fm(Vm.variableDeclaration.name, mm.text)) return;
+         if (Xm().isBlock(Vm) || Xm().isCaseClause(Vm) || Xm().isDefaultClause(Vm)) {
+           const xm = hm(Vm.statements, mm.text);
+           if ("other" === xm || xm && !Xm().isBlock(Vm)) return;
+           xm && Xm().isBlock(Vm) && (Om = Vm, nm = xm)
+         }
+       }
+       const gm = nm;
+ ... (105 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1869` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1264) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1869)

```diff
-   10673: (hh, bh, Bh) => {
+   55324: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1871-L1872` → after: `L1266-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1266-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1266-L1272) · [Before (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1871-L1872)

```diff
-       e: () => Zh,
-       f: () => Rh
+       d: () => Rm,
+       f: () => mx,
+       j: () => Xx,
+       n: () => Qx,
+       r: () => ax,
+       s: () => xx,
+       v: () => Cm
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1874-L1878` → after: `L1274-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1274-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1274-L1323) · [Before (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1874-L1878)

```diff
-     var xh = Bh(8428);
-     const Vh = "#35436e",
-       kh = 3,
-       Oh = "#35436e",
-       vh = 4.5;
+     var am = Qm(729),
+       Xm = Qm(55175),
+       Om = Qm.n(Xm),
+       nm = Qm(55272),
+       gm = Qm(55280),
+       Ym = Qm(55264),
+       cm = Qm(898);
+     const Km = "inbuiltLevel",
+       ym = new Set(["magnitude", "strength", "power", "potency"]),
+       em = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
+ 
+     function Fm(mm) {
+       const xm = void 0 !== mm && Om().isNumericLiteral(mm) ? Number(mm.text) : 0;
+       return Number.isInteger(xm) && xm >= 1 && xm <= cm.e
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1881` → after: `L1326-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L1326-L1328) · [Before (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1881)

```diff
-       return nh(hh, Vh, kh)
+       const [xm, Qm, am] = (0, tm.e)(4 === mm.length ? mm.replace(/[^#]/g, "$&$&") : mm), Xm = Math.max(xm, Qm, am), Om = Xm - Math.min(xm, Qm, am);
+       if (Om < Zm) return;
+       return (60 * (Xm === xm ? (Qm - am) / Om : Xm === Qm ? (am - xm) / Om + 2 : (xm - Qm) / Om + 4) + 360) % 360
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1884-L1885` → after: `L18628-L18634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18628-L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18628-L18634) · [Before (L1884-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1884-L1885)

```diff
-     function Rh(hh) {
-       return nh(hh, Oh, vh)
+   function tm(mm) {
+     if ("custom" !== mm.provider) return !0;
+     try {
+       var xm;
+       return new URL(null !== (xm = mm.baseUrl) && void 0 !== xm ? xm : "").protocol.startsWith("http")
+     } catch {
+       return !1
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1888-L1900` → after: `L18638-L18642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18638-L18642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18638-L18642) · [Before (L1888-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1888-L1900)

```diff
-     function nh(hh, bh, Bh) {
-       const Vh = oh((0, xh.e)(bh)),
-         kh = hh => {
-           return bh = oh(hh), xh = Vh, (Math.max(bh, xh) + .05) / (Math.min(bh, xh) + .05) >= Bh;
-           var bh, xh
-         },
-         Oh = (0, xh.e)(hh);
-       if (kh(Oh)) return hh;
-       for (let vh = 5; vh < 100; vh += 5) {
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
-       }
-       return "#ffffff"
+   function Jm(mm) {
+     try {
+       return "undefined" === typeof window ? null : window[mm]
+     } catch (xm) {
+       return console.warn(`AI Helper: no ${mm}`, xm), null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1902-L1908` → after: `L18644-L18657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18644-L18657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18644-L18657) · [Before (L1902-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1902-L1908)

```diff
- 
-     function oh(hh) {
-       const [bh, Bh, xh] = hh.map((hh => {
-         const bh = hh / 255;
-         return bh <= .03928 ? bh / 12.92 : ((bh + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * bh + .7152 * Bh + .0722 * xh
+   }
+   const Am = new class {
+     constructor(mm, xm) {
+       var Qm;
+       this.session = mm, this.local = xm, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
+         this.listeners.delete(mm)
+       });
+       for (const Om of [mm, xm]) null !== Om && void 0 !== Om && Om.getItem(Dm) && !this.read(Om) && Om.removeItem(Dm);
+       const am = this.read(mm),
+         Xm = this.read(xm);
+       this.state = null !== am && void 0 !== am && am.remember ? null !== Xm && void 0 !== Xm && Xm.remember ? Xm : {
+         ...am,
+         remember: !1
+       } : null !== (Qm = null !== am && void 0 !== am ? am : Xm) && void 0 !== Qm ? Qm : um, this.ownsRemembered = this.state.remember && null !== Xm
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1910-L1969` → after: `L18659-L18713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18659-L18713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18659-L18713) · [Before (L1910-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1910-L1969)

```diff
-   },
-   10168: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => mh
-     });
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1965),
-       Oh = Bh(3026),
-       vh = Bh(1388),
-       Zh = Bh(1937),
-       Rh = Bh(1815),
-       nh = Bh(1835),
-       oh = Bh(1326),
-       Wh = Bh.n(oh),
-       Th = Bh(10163),
- ... (44 more removed lines; see GitHub link above)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     }
+     activeKey() {
+       const mm = this.state.selected,
+         xm = mm ? this.state.keys.find((xm => xm.id === mm.keyId)) : void 0,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.models.find((xm => xm.id === (null === mm || void 0 === mm ? void 0 : mm.modelId)));
+       return xm && Qm ? {
+         ...xm,
+         model: Qm
+       } : null
+     }
+     addKey(mm, xm, Qm) {
+       var am, Xm, Om;
+       const nm = this.state.keys.find((xm => "custom" === xm.provider && xm.baseUrl === mm.baseUrl)),
+         gm = "custom" !== mm.provider ? mm.provider : null !== (am = null === nm || void 0 === nm ? void 0 : nm.id) && void 0 !== am ? am : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+ ... (39 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1972-L1983` → after: `L18716-L18725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18716-L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18716-L18725) · [Before (L1972-L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1972-L1983)

```diff
-     var fh = Bh(1467),
-       Xh = Bh(1804),
-       Kh = Bh(1569);
- 
-     function mh(hh) {
-       Xh.NotificationProvider.showCustomPopup({
-         body: () => (0, Hh.jsx)(wh, {
-           ...hh
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(mm) {
+       const xm = this.nextUsedAt(),
+         Qm = null === mm ? this.state.keys : this.state.keys.map((Qm => Qm.id === mm.keyId ? {
+           ...Qm,
+           usedAt: xm,
+           usedModelId: mm.modelId
+         } : Qm));
+       this.update({
+         keys: Qm,
+         selected: mm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L1986-L2001` → after: `L18728-L18768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18728-L18768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18728-L18768) · [Before (L1986-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L1986-L2001)

```diff
- 
-     function wh(hh) {
-       let {
-         schematicId: bh,
-         canOverride: Bh,
-         onApprovalChanged: oh
-       } = hh;
-       const {
-         t: Wh
-       } = (0, fh.D)(), {
-         userContext: Th
-       } = (0, vh.e)(), Xh = (0, Oh.b)(), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(null), [ih, Yh] = (0, xh.useState)(!1), Qh = (0, xh.useCallback)((() => {
-         Ch(null), kh.c.getGameApprovalInfo(Th, bh).then((hh => {
-           Xh.current && wh(hh)
-         })).catch((hh => {
-           console.error("Failed to get game approval info", hh), Xh.current && Ch(Wh("studio:approvalLoadFailed"))
+     refreshModels(mm, xm, Qm) {
+       const am = this.state.keys.find((xm => xm.id === mm));
+       if (!am || Qm && (am.key !== Qm.key || am.baseUrl !== Qm.baseUrl)) return !1;
+       const Xm = [...xm.map((mm => {
+           const xm = am.models.find((xm => xm.id === mm.id));
+           return {
+             ...mm,
+             ...!1 === (null === xm || void 0 === xm ? void 0 : xm.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== xm && void 0 !== xm && xm.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...am.models.filter((mm => mm.typed && !xm.some((xm => xm.id === mm.id))))],
+         Om = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2080-L2174` → after: `L18772-L18794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18772-L18794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18772-L18794) · [Before (L2080-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2080-L2174)

```diff
-   },
-   10163: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => vh,
-       f: () => Oh
-     });
-     var xh = Bh(133),
-       Vh = Bh(1467);
-     const kh = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (79 more removed lines; see GitHub link above)
+     removeKey(mm) {
+       var xm;
+       const Qm = this.state,
+         am = Qm.keys.findIndex((xm => xm.id === mm)),
+         Xm = Qm.keys[am];
+       if (!Xm) return () => {};
+       const Om = Qm.keys.filter((xm => xm.id !== mm)),
+         nm = (null === (xm = Qm.selected) || void 0 === xm ? void 0 : xm.keyId) === mm ? null : Qm.selected;
+       return this.update({
+         keys: Om,
+         selected: nm,
+         remember: Om.length > 0 && Qm.remember
+       }), () => {
+         var xm;
+         if (this.state.keys.some((mm => Pm(mm, Xm)))) return;
+         const Om = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2177-L2179` → after: `L18797-L18798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18797-L18798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18797-L18798) · [Before (L2177-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2177-L2179)

```diff
- 
-     function vh(hh) {
-       return null === hh.manualOverride && hh.rows.some((hh => "reportHold" === hh.kind && !hh.passed))
+     removeAll() {
+       this.update(um), this.local && null !== this.local.getItem(Dm) && (this.local.setItem(Dm, JSON.stringify(um)), this.local.removeItem(Dm))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2181-L2232` → after: `L18800-L18807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18800-L18807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18800-L18807) · [Before (L2181-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2181-L2232)

```diff
-   },
-   13702: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => fh,
-       g: () => Xh
-     });
-     var xh = Bh(395),
-       Vh = Bh(889),
-       kh = Bh(128),
-       Oh = Bh(1305),
-       vh = Bh(734),
-       Zh = Bh(2639),
-       Rh = Bh(3138),
-       nh = Bh(1965),
-       oh = Bh(1804),
-       Wh = Bh(1391),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(mm) {
+       var xm;
+       const Qm = mm && !this.ownsRemembered ? this.read(this.local) : null,
+         am = (null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.keys) && void 0 !== xm ? xm : []).filter((mm => this.state.keys.every((xm => !Pm(xm, mm)))));
+       this.update({
+         remember: mm,
+         keys: [...am, ...this.state.keys]
+       })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2234-L2238` → after: `L18809-L18816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18809-L18816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18809-L18816) · [Before (L2234-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2234-L2238)

```diff
- 
-     function Xh(hh, bh) {
-       !0 !== (null === bh || void 0 === bh ? void 0 : bh.takenDown) ? lh(hh, hh("general:cantJoinThisGame"), Vh.e.customGameTakenDown.text) : mh(hh, "lock", hh("studio:gameTakenDownTitle", {
-         game: bh.name
-       }), hh("studio:viewInStudio"), bh.schematicId)
+     otherTabChanged(mm) {
+       var xm;
+       if (!this.state.remember) return;
+       const Qm = mm ? this.parse(mm) : null;
+       Qm ? (this.state = Qm, this.ownsRemembered = Qm.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, JSON.stringify(this.state)), this.notify()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2240-L2242` → after: `L18818-L18819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18818-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18818-L18819) · [Before (L2240-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2240-L2242)

```diff
- 
-     function Kh() {
-       return (0, kh.s)(Zh.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const mm of this.listeners) mm()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2244-L2250` → after: `L18821-L18835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18821-L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18821-L18835) · [Before (L2244-L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2244-L2250)

```diff
-     async function mh(hh, bh, Bh, xh, Vh) {
-       !0 === await oh.NotificationProvider.showPromptPopup({
-         icon: bh,
-         title: Bh,
-         confirmText: xh,
-         cancelText: hh("general:cancel")
-       }).getResult() && (0, Hh.navigatePreserveSearch)((0, th.l)((0, Oh.e)(Vh), "manage"))
+     update(mm) {
+       var xm;
+       this.state = {
+         ...this.state,
+         ...mm
+       };
+       const Qm = JSON.stringify(this.state);
+       var am;
+       if (null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, Qm), this.state.remember && this.state.keys.length > 0) null === (am = this.local) || void 0 === am || am.setItem(Dm, Qm), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Xm, Om;
+         if (0 === this.state.keys.length) null === (Om = this.local) || void 0 === Om || Om.setItem(Dm, JSON.stringify(um));
+         null === (Xm = this.local) || void 0 === Xm || Xm.removeItem(Dm), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2252` → after: `L18837-L18841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18837-L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18837-L18841) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2252)

```diff
-     async function wh(hh) {
+     read(mm) {
+       const xm = null === mm || void 0 === mm ? void 0 : mm.getItem(Dm);
+       return xm ? this.parse(xm) : null
+     }
+     parse(mm) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2254` → after: `L18843-L18847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18843-L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18843-L18847) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2254)

```diff
-         return await nh.c.getGame(await Wh.userContextManager.getCurrentUserContext(), hh, !0)
+         const xm = {
+           ...um,
+           ...JSON.parse(mm)
+         };
+         return Array.isArray(xm.keys) && xm.keys.every(tm) ? xm : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2256` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18849) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2256)

```diff
-         return (0, nh.f)(bh) || console.error(`Failed to get game ${hh}`, bh), null
+         return console.warn("AI Helper: saved keys couldn't be read", xm instanceof Error ? xm.name : "error"), null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2260-L2267` → after: `L18854-L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18854-L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18854-L18878) · [Before (L2260-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2260-L2267)

```diff
-     function lh(hh, bh, Bh) {
-       oh.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: bh,
-         subtitle: Bh,
-         confirmText: hh("general:ok"),
-         cancelText: ""
-       })
+   function Zm() {
+     const mm = function() {
+         const [mm, xm] = (0, am.useState)(Am.getState);
+         return (0, am.useEffect)((() => (xm(Am.getState()), Am.subscribe((() => {
+           xm(Am.getState())
+         })))), []), mm
+       }(),
+       xm = Am.activeKey();
+     return {
+       ...mm,
+       active: xm,
+       isSelected: Qm => {
+         return (am = xm ? mm.selected : null) === (Xm = Qm) || null !== am && null !== Xm && am.keyId === Xm.keyId && am.modelId === Xm.modelId;
+         var am, Xm
+       },
+       select: mm => {
+ ... (9 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2269-L2272` → after: `L18880-L18894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18880-L18894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18880-L18894) · [Before (L2269-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2269-L2272)

```diff
-   },
-   8428: (hh, bh, Bh) => {
-     function xh(hh) {
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function km(mm, xm) {
+     var Qm;
+     let {
+       provider: am,
+       key: Xm,
+       baseUrl: nm,
+       modelName: gm
+     } = mm;
+     const Ym = null !== (Qm = null === gm || void 0 === gm ? void 0 : gm.trim()) && void 0 !== Qm ? Qm : "";
+     let cm = [];
+     try {
+       cm = (await em(am, Xm, nm).check(xm)).models
+     } catch (Km) {
+       if (!("custom" === am && Km instanceof Om.c && ("failed" === Km.problem || "noModel" === Km.problem))) throw Km
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2274-L2276` → after: `L18896-L18943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18896-L18943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18896-L18943) · [Before (L2274-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2274-L2276)

```diff
- 
-     function Vh(hh) {
-       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+     if (null !== xm && void 0 !== xm && xm.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Ym ? [{
+       ...(0, Fm.h)(am, Ym, cm),
+       typed: !0
+     }] : (0, Fm.i)(am, cm)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (mm => {
+     mm.storageArea === Jm("localStorage") && mm.key === Dm && Am.otherTabChanged(mm.newValue)
+   }));
+   const om = 2e4;
+   async function Sm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const am = em(mm.provider, mm.key, mm.baseUrl);
+     let Xm = {
+       ...Qm,
+       callFormat: mm.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2278-L2294` → after: `L18945-L18957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18945-L18957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18945-L18957) · [Before (L2278-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2278-L2294)

```diff
-     Bh.d(bh, {
-       e: () => Vh,
-       f: () => xh
-     })
-   },
-   13696: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh,
-       e: () => Zh,
-       i: () => Oh,
-       j: () => nh,
-       m: () => oh,
-       o: () => Th,
-       p: () => Wh
-     });
-     var xh = Bh(889),
- ... (1 more removed lines; see GitHub link above)
+     var cm, Km, ym
+   }
+ }, 10248: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     b: () => ym,
+     d: () => nm,
+     e: () => gm
+   });
+   Qm(10243);
+   var am = Qm(54),
+     Xm = Qm(8487),
+     Om = Qm(1375);
+   const nm = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2296-L2298` → after: `L18959-L18961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18959-L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18959-L18961) · [Before (L2296-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2296-L2298)

```diff
-     function kh(hh) {
-       return Oh(hh) === xh.e.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function gm(mm, xm) {
+     return mm === xm ? mm : `${mm} (${xm})`
+   }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2300-L2301` → after: `L18963-L18975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18963-L18975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18963-L18975) · [Before (L2300-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2300-L2301)

```diff
-     function Oh(hh) {
-       return "object" === typeof hh && null !== hh ? hh.code : void 0
+   function Ym(mm) {
+     const xm = [];
+     let Qm = 0;
+     for (const am of mm.matchAll(nm)) {
+       am.index > Qm && xm.push(mm.slice(Qm, am.index));
+       const [, Xm, nm, Ym, cm, Km, ym] = am;
+       void 0 !== Xm ? xm.push(gm(Xm, nm)) : void 0 !== Ym || void 0 !== cm ? xm.push((0, Om.jsx)("strong", {
+         children: null !== Ym && void 0 !== Ym ? Ym : cm
+       }, am.index)) : void 0 !== Km ? xm.push((0, Om.jsx)("em", {
+         children: Km
+       }, am.index)) : xm.push((0, Om.jsx)("code", {
+         children: ym
+       }, am.index)), Qm = am.index + am[0].length
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2303` → after: `L18977-L18978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18977-L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18977-L18978) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2303)

```diff
-     const vh = new Set([xh.e.failedConnectionArgs.code, xh.e.failedConnectionArgs2.code, xh.e.failedConnectionArgs4.code, xh.e.failedConnectionArgs5.code]);
+     return Qm < mm.length && xm.push(mm.slice(Qm)), xm
+   }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2305-L2308` → after: `L18980-L18991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18980-L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18980-L18991) · [Before (L2305-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2305-L2308)

```diff
-     function Zh(hh) {
-       return "refused" === (null === hh || void 0 === hh ? void 0 : hh.at) && vh.has(hh.code)
-     }
-     let Rh = 0;
+   function cm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const am = mm.map(((mm, xm) => (0, Om.jsxs)("li", {
+       children: [Ym(mm.text), mm.children.length > 0 && cm(mm.children, !1)]
+     }, xm)));
+     return xm ? (0, Om.jsx)("ol", {
+       start: Qm,
+       children: am
+     }) : (0, Om.jsx)("ul", {
+       children: am
+     })
+   }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2310-L2311` → after: `L18993-L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R18993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L18993-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L18993-L19040) · [Before (L2310-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2310-L2311)

```diff
-     function nh() {
-       return Rh++, 1 === Rh ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function Km(mm, xm) {
+     switch (mm.kind) {
+       case "heading":
+         return mm.level <= 2 ? (0, Om.jsx)("h3", {
+           children: Ym(mm.text)
+         }, xm) : (0, Om.jsx)("h4", {
+           children: Ym(mm.text)
+         }, xm);
+       case "paragraph":
+         return (0, Om.jsx)("p", {
+           children: Ym(mm.text)
+         }, xm);
+       case "list":
+         return (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, mm.ordered)
+         }, xm);
+ ... (32 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2314-L2317` → after: `L19044-L19076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19044-L19076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19044-L19076) · [Before (L2314-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2314-L2317)

```diff
-     function oh(hh) {
-       var bh;
-       return null !== (bh = Object.keys(Vh.b).find((bh => Vh.b[bh] === hh))) && void 0 !== bh ? bh : null
-     }
+   function ym(mm) {
+     let {
+       markdown: xm
+     } = mm, Qm = 0;
+     return (0, Om.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Xm.w)(xm).map(((mm, xm) => {
+         if ("list" !== mm.kind || !mm.ordered) return Qm = 0, Km(mm, xm);
+         const Xm = Qm + 1;
+         return Qm += mm.items.length, (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, !0, Xm)
+         }, xm)
+       }))
+     })
+   }
+ }, 8560: (mm, xm, Qm) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2319-L2334` → after: `L19078-L19080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19078-L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19078-L19080) · [Before (L2319-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2319-L2334)

```diff
-     function Wh(hh) {
-       return "notWhitelisted" === hh ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Th = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   13929: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh
-     });
-     let xh = null,
-       Vh = null;
+   function gm(mm, xm) {
+     return `${mm.url}${encodeURIComponent(xm.toWellFormed())}`
+   }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2336-L2339` → after: `L19082-L19089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19082-L19089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19082-L19089) · [Before (L2336-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2336-L2339)

```diff
-     function kh() {
-       return xh ??= Promise.all([Bh.e(312), Bh.e(1)]).then((() => Bh(44935))).then((hh => (Vh = hh, hh)), (hh => {
-         throw xh = null, hh
-       })), xh
+   function Ym(mm) {
+     const xm = gm(Xm, mm);
+     return xm.length <= 3e4 ? {
+       url: xm,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Xm.url).origin,
+       sendsPrompt: !1
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2341-L2393` → after: `L19091-L19095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19091-L19095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19091-L19095) · [Before (L2341-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2341-L2393)

```diff
-   },
-   13974: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Vh,
-       g: () => xh
-     });
-     const xh = "skyblockSkills",
-       Vh = "skills_test_gym"
-   },
-   8533: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       B: () => Hh,
-       C: () => th,
-       D: () => kh,
-       E: () => vh,
-       H: () => Rh,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8563: (mm, xm, Qm) => {
+   function am(mm) {
+     return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2395-L2397` → after: `L19097-L19117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19097-L19117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19097-L19117) · [Before (L2395-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2395-L2397)

```diff
-     function Hh(hh) {
-       return nh.includes(hh)
-     }
+   function Xm(mm) {
+     return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+   }
+   Qm.d(xm, {
+     e: () => Xm,
+     g: () => am
+   })
+ }, 55391: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     c: () => Km,
+     e: () => gm,
+     h: () => Xm,
+     i: () => am,
+     j: () => cm
+   });
+   const am = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2399-L2426` → after: `L19119-L19121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L19119-L19121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/130.js#L19119-L19121) · [Before (L2399-L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/130.js#L2399-L2426)

```diff
-     function th(hh) {
-       return oh.includes(hh)
-     }
-     const fh = ["global", "perLobby", "none"]
-   },
-   13937: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   13945: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   13954: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   10038: hh => {
-     hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function cm(mm) {
+     var xm, Qm, am, Xm, cm, Km, ym;
+     return mm.messages.length > nm || mm.messages.some((mm => mm.content.length > gm)) || (null !== (xm = null === (Qm = mm.toolsJson) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) > Ym || (null !== (am = null === (Xm = mm.request) || void 0 === Xm ? void 0 :  … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   10654: (hh, bh, Bh) => {
+   13907: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L10)

```diff
-       d: () => th,
-       e: () => fh,
-       g: () => mh,
-       h: () => Hh,
-       k: () => Xh
+       e: () => Jm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L10) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L12)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1523),
+       Xm = Qm(1346),
+       Om = Qm(1349),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L12-L24) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L14-L22)

```diff
-       kh = Bh(1467),
-       Oh = Bh(2706),
-       vh = Bh(1835),
-       Zh = Bh(3636),
-       Rh = Bh(2601),
-       nh = Bh(10657),
-       oh = Bh(10666),
-       Wh = Bh(10673),
-       Th = Bh(1364);
+       gm = Qm(54),
+       Ym = Qm(1994),
+       cm = Qm(5862),
+       Km = Qm(1469),
+       ym = Qm(3400),
+       em = Qm(1949),
+       Fm = Qm(3392),
+       bm = Qm(5508),
+       Vm = Qm(5911),
+       Dm = Qm(1394),
+       um = Qm(1375);
+     const Pm = 15e3,
+       tm = 2500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L29-L31) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L27-L28)

```diff
-         report: Bh,
-         group: xh
+         eventName: Qm,
+         inPlace: Om = !1,
+         children: Jm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L33-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L33-L241) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L30-L38)

```diff
-       const Vh = null === (bh = Bh.teamLabels) || void 0 === bh ? void 0 : bh[xh.team];
-       return (0, Th.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === xh.colour ? void 0 : (0, Wh.e)(xh.colour)
-         },
-         children: [void 0 !== Vh && (0, Th.jsx)(Rh.c, {
-           text: Vh
-         }), void 0 === Vh && xh.team]
+       const {
+         t: Zm
+       } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
+         const {
+           userContext: Qm,
+           isUserContextUpdating: am
+         } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
+           requestKey: Xm,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, gm.useEffect)((() => {
+           if (am) return;
+           let Om, gm = !1;
+           const cm = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L247-L248) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L44)

```diff
-         row: bh
+         event: xm,
+         progress: Qm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L252-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L252-L290) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L48-L52)

```diff
-       } = (0, kh.D)();
-       return bh.isMvp || bh.isSvp ? (0, Th.jsx)("span", {
-         className: Vh()("PostMatchTag", bh.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: Bh(bh.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
+       let Om = 1 === xm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Xm && (Om = "gameEvents:prizeEarned"), (0, um.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, um.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: am(Om)
+         }), (0, um.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: xm.prizeGoals.map(((mm, xm) => {
+             const Xm = null === Qm ? null : Math.min(Qm[xm], mm.target);
+             return (0, um.jsxs)(gm.Fragment, {
+               children: [xm > 0 && (0, um.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: am("gameEvents:goalsOr")
+               }), (0, um.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L333) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L57)

```diff
-         row: bh
+         gameNameWithVariation: xm
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L59-L64` → after: `L335-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L335-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L335-L425) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L59-L64)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return !0 !== bh.left ? null : (0, Th.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: Bh("postMatch:left")
+       const Qm = (0, sm.z)(xm),
+         [am, Xm] = (0, um.useState)(null);
+       if ((0, um.useEffect)((() => {
+           if (!Qm) return;
+           let mm = !0;
+           return Promise.all([(0, Gm.g)(Qm), (0, hm.c)()]).then((xm => {
+             let [Qm] = xm;
+             mm && Xm(Qm)
+           })).catch((mm => {
+             console.error(`Failed to load the page copy for ${Qm.name}`, mm)
+           })), () => {
+             mm = !1
+           }
+         }), [Qm]), !Qm || !am || am.name !== Qm.name) return null;
+       const Om = (0, Gm.c)(am),
+         nm = new Set((0, fm.e)((0, Um.p)()).map((mm => (0, sm.t)(mm)))),
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L70` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L596) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L70)

```diff
-         row: bh
+         icon: xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L72-L78` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L598-L602) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L72-L78)

```diff
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return bh.isViewer ? (0, Th.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: Bh("postMatch:you")
-       }) : null
+       return Object.hasOwn(cx, xm) ? (0, wm.jsx)(Vx, {
+         icon: xm
+       }, xm) : (0, wm.jsx)(Dx, {
+         url: vx[xm]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L84-L85` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L607) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L84-L85)

```diff
-         view: bh,
-         lobbyOutfits: Bh
+         icon: xm
```
