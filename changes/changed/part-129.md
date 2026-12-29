# Changed — Bundle Modifications Report (Part 129 / 140)

- **Updated at**: `2026-12-30T00:22 JST`
- **Part**: `129 / 140` (**386** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 128](part-128.md) · [Part 130 →](part-130.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1276 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6504) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-           kk[SV[0]] = SV[3];
+           hh[uR[0]] = uR[2];
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6641-L6644` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6506) · [Before (L6641-L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6641-L6644)

```diff
-             function ek(...kk) {
-               kk[SV[0]] = SV[1]
-             }
-             return "surrCg" in oV && ek(), kk[SV[1]](), SV[11]
+             return hh[uR[1]](), uR[187]
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6646-L6696` → after: `L6508-L6517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6508-L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6508-L6517) · [Before (L6646-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6646-L6696)

```diff
-             function Ck(...kk) {
-               kk[SV[0]] = SV[1];
-               const ek = require("big-integer");
-               TV(kk[-SV[88]] = class {
-                 static randomPrime(...kk) {
-                   kk[SV[0]] = SV[3];
-                   const Ck = ek.one.shiftLeft(kk[SV[1]] - SV[3]),
-                     Xk = ek.one.shiftLeft(kk[SV[1]]).prev();
-                   for (; SV[11];) {
-                     let kk = ek.randBetween(Ck, Xk);
-                     if (kk.isProbablePrime(SV[89])) return kk
-                   }
-                 }
-                 static generate(...kk) {
-                   kk[SV[0]] = SV[3];
-                   const Ck = ek(65537);
- ... (35 more removed lines; see GitHub link above)
+             return "gJ3Nbo" in bn && (module.exports = async (hh = () => {
+               throw new Error("No redacted path provided")
+             }) => {
+               const bh = new Set(process.argv.slice(uR[4]));
+               if (!bh.has("--version")) {
+                 if (bh.size !== uR[2]) return uR[68];
+                 if (!bh.has("-v")) return uR[68]
+               }
+               return await (async () => void 0 === await hh() ? " (local)" : "")(), uR[187]
+             }), uR[68]
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6699-L6704` → after: `L6520-L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6520-L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6520-L6525) · [Before (L6699-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6699-L6704)

```diff
-         nk = (SV[1], RT[SV[14]])("a29qbzYzb25i"),
-         fk = (SV[1], RT[SV[90]])(SV[13]);
-       let Zk = SV[13],
-         ak = SV[9],
-         qk = SV[9];
-       const bk = (SV[1], RT[SV[90]])(SV[13]);
+         Qh = (0, lO[uR[42]])("a29qbzYzb25i"),
+         Lh = (0, lO[uR[189]])(uR[3]);
+       let ph = uR[3],
+         dh = uR[68],
+         Ih = uR[68];
+       const Jh = (0, lO[uR[189]])(uR[3]);
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6706` → after: `L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6527) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6706)

```diff
-       const Mk = (SV[1], RT[SV[90]])(SV[13]);
+       const ah = (0, lO[uR[189]])(uR[3]);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6708-L6710` → after: `L6529-L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6529-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6529-L6531) · [Before (L6708-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6708-L6710)

```diff
-       const Lk = (SV[1], RT[SV[90]])(SV[13]);
-       let zk = SV[9],
-         hk = SV[9];
+       const gh = (0, lO[uR[189]])(uR[3]);
+       let Fh = uR[68],
+         sh = uR[68];
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6712-L6797` → after: `L6533-L6549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6533-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6533-L6549) · [Before (L6712-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6712-L6797)

```diff
-           if (ek[SV[0]] = SV[2], "LwdrxC" in oV && function(...kk) {
-               TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...ek) {
-                 return TV(ek[SV[0]] = SV[3], ek[SV[17]] = []), (ek[SV[1]] === SV[3] || ek[SV[1]] >= SV[6]) && kk[SV[91]](ek[SV[17]], [], ek[SV[1]], SV[1]), ek[SV[17]]
-               }, kk[SV[91]] = function(...ek) {
-                 for (ek[SV[0]] = SV[6], ek[SV[6]] = ek[SV[5]]; ek[SV[6]] < ek[SV[2]]; ek[SV[6]]++) {
-                   if (ek[SV[3]].length !== ek[SV[6]]) return;
-                   for (ek[-SV[92]] = SV[1]; ek[-SV[92]] < ek[SV[2]]; ek[-SV[92]]++) kk[SV[2]](ek[SV[3]], [ek[SV[6]], ek[-SV[92]]]) && (TV(ek[SV[3]].push([ek[SV[6]], ek[-SV[92]]]), kk[SV[91]](ek[SV[1]], ek[SV[3]], ek[SV[2]], ek[SV[6]] + SV[3])), ek[SV[3]].length === ek[SV[2]] && e … [truncated]
-                 }
-               }, kk[SV[93]] = function(...kk) {
-                 for (TV(kk[SV[0]] = SV[3], kk[SV[94]] = [], kk[SV[2]] = kk[SV[1]].length), kk[SV[5]] = SV[1]; kk[SV[5]] < kk[SV[2]]; kk[SV[5]]++)
-                   for (kk[SV[94]][kk[SV[5]]] = "", kk[SV[10]] = SV[1]; kk[SV[10]] < kk[SV[2]]; kk[SV[10]]++) kk[SV[94]][kk[SV[5]]] += kk[SV[1]][kk[SV[5]]][SV[3]] === kk[SV[10]] ? "Q" : ".";
-                 return kk[SV[94]]
-               }, kk[SV[2]] = function(kk, ek) {
-                 var Ck, Xk = kk.length;
-                 for (Ck = SV[1]; Ck < Xk; Ck++) {
-                   if (kk[Ck][SV[1]] === ek[SV[1]] || kk[Ck][SV[3]] === ek[SV[3]]) return SV[9];
- ... (70 more removed lines; see GitHub link above)
+           if (bh[uR[0]] = uR[4], bh[uR[1]] === hh) {
+             if (ph === uR[3]) {
+               function kh() {
+                 const hh = require("path"),
+                   {
+                     version: bh
+                   } = require("../../package"),
+                   {
+                     version: Bh
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: xh
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: Vh
+                   } = require("@redacted/enterprise-plugin");
+ ... (1 more added lines; see GitHub link above)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6799-L6800` → after: `L6551-L6552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6551-L6552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6551-L6552) · [Before (L6799-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6799-L6800)

```diff
-             }
-             if ("gsAX_I" + SV[126] in oV && ik(), Ck) {
+               "u1VFqCE" in bn && kh(), ph = typeof bh[uR[2]] === uR[222] ? bh[uR[2]] : -uR[2]
+             } else {
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6802` → after: `L6554-L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6554-L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6554-L6558) · [Before (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6802)

```diff
-                 kk[SV[0]] = SV[1]
+                 Bn(hh[uR[0]] = uR[1], hh[uR[14]] = function(...hh) {
+                   for (Bn(hh[uR[0]] = uR[2], hh[uR[5]] = hh[uR[1]].length, hh[uR[193]] = [], hh[uR[6]] = uR[1]), hh[uR[17]] = uR[1]; hh[uR[17]] < hh[uR[5]]; hh[uR[17]]++) hh[uR[193]].push(hh[uR[17]] !== uR[1] && hh[uR[1]][hh[uR[17]]] > hh[uR[1]][hh[uR[17]] - uR[2]] ? hh[uR[193]][ … [truncated]
+                   for (hh[-uR[75]] = hh[uR[5]] - uR[2]; hh[-uR[75]] >= uR[1]; hh[-uR[75]]--) hh[-uR[75]] !== hh[uR[5]] - uR[2] && hh[uR[1]][hh[-uR[75]]] > hh[uR[1]][hh[-uR[75]] + uR[2]] && (hh[uR[193]][hh[-uR[75]]] = Math.max(hh[uR[193]][hh[-uR[75]]], hh[uR[193]][hh[-uR[75]] + uR … [truncated]
+                   return hh[uR[6]]
+                 }, console.log(hh[uR[14]]))
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6804` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6560) · [Before (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6804)

```diff
-               "vcNRZP" in oV && Gk(), qk = SV[11]
+               "cT2eEi" + uR[192] in bn && Oh(), dh = uR[187]
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6808-L6851` → after: `L6564-L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6564-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6564-L6570) · [Before (L6808-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6808-L6851)

```diff
-           if (ek[SV[1]] !== nk) {
-             function Vk(...kk) {
-               TV(kk[SV[0]] = SV[1], kk[SV[99]] = function(...kk) {
-                 for (TV(kk[SV[0]] = SV[3], kk[SV[17]] = kk[SV[1]].length, kk[SV[2]] = [], kk[SV[5]] = SV[1]), kk[SV[10]] = SV[1]; kk[SV[10]] < kk[SV[17]]; kk[SV[10]]++) kk[SV[2]].push(kk[SV[10]] !== SV[1] && kk[SV[1]][kk[SV[10]]] > kk[SV[1]][kk[SV[10]] - SV[3]] ? kk[SV[2]][kk[SV[ … [truncated]
-                 for (kk[SV[8]] = kk[SV[17]] - SV[3]; kk[SV[8]] >= SV[1]; kk[SV[8]]--) kk[SV[8]] !== kk[SV[17]] - SV[3] && kk[SV[1]][kk[SV[8]]] > kk[SV[1]][kk[SV[8]] + SV[3]] && (kk[SV[2]][kk[SV[8]]] = Math.max(kk[SV[2]][kk[SV[8]]], kk[SV[2]][kk[SV[8]] + SV[3]] + SV[3])), kk[SV[5] … [truncated]
-                 return kk[SV[5]]
-               }, console.log(kk[SV[99]]))
-             }
-             return "Np3HM_" in oV && Vk(), void(fk[ek[SV[1]]] = ek[SV[3]])
-           }
-           fk[ek[SV[1]]] = SV[11];
-           const Xk = typeof ek[SV[3]] === SV[55] ? ek[SV[3]] : "" + ek[SV[3]];
-           if (!Lk[Xk]) {
-             if ("fp" === Wi(Sk = Xk) && !vi(Sk)) {
-               function Yk(...kk) {
-                 TV(kk[SV[0]] = SV[1], kk[SV[17]] = function(...ek) {
- ... (28 more removed lines; see GitHub link above)
+           const Bh = Lh[bh[uR[1]]];
+           if (!bh[uR[2]]) return void(Bh && (Ih = uR[187]));
+           if (bh[uR[1]] !== Qh) return void(Lh[bh[uR[1]]] = bh[uR[2]]);
+           Lh[bh[uR[1]]] = uR[187];
+           const xh = typeof bh[uR[2]] === uR[61] ? bh[uR[2]] : "" + bh[uR[2]];
+           var Vh;
+           gh[xh] || ("fp" !== zZ(Vh = xh) || DZ(Vh) ? DZ(xh) ? Sh < 8 ? Bn(gh[xh] = uR[187], Jh[Sh++] = xh, Fh ||= jZ(xh)) : !Fh && jZ(xh) && Bn(gh[xh] = uR[187], Jh[8 - uR[2]] = xh, Fh = uR[187]) : Nh < 4 && Bn(gh[xh] = uR[187], ah[Nh++] = xh) : sh = uR[187])
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6853-L6854` → after: `L6572-L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6572-L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6572-L6573) · [Before (L6853-L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6853-L6854)

```diff
-         Ek = (SV[1], dG.i)(kk),
-         sk = Ek ? Ek[SV[119] + SV[120]] : (() => {
+         zh = (0, vR[uR[194]])(hh),
+         ch = zh ? zh[uR[203] + uR[204]] : (() => {
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6858` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6577) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6858)

```diff
-             return SV[7]
+             return uR[16]
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6863` → after: `L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6582) · [Before (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6863)

```diff
-         })), typeof sk === SV[112] + SV[113]) {
+         })), typeof ch === uR[195] + uR[196]) {
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6870` → after: `L6589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6589) · [Before (L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6870)

```diff
-         const ek = Ek["report" + SV[114]];
+         const bh = zh["report" + uR[197]];
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6872` → after: `L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6591) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6872)

```diff
-           for (const Ck in ek)(SV[1], RT[SV[54]])(RT[SV[129]], ek, [Ck]) && Ck !== kk && Dk(Ck, ek[Ck])
+           for (const Bh in bh)(0, lO[uR[198]])(lO[uR[212]], bh, [Bh]) && Bh !== hh && qh(Bh, bh[Bh])
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6875-L6879` → after: `L6594-L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6594-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6594-L6602) · [Before (L6875-L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6875-L6879)

```diff
-       const Ik = Ek ? SV[2] : SV[3];
-       let tk = SV[9];
-       const Wk = (...ek) => (ek[SV[0]] = SV[1], ak ? SV[11] : (TV(ek[SV[17]] = SV[9], tk = !pk((() => {
-           ek[SV[17]] = Sk[kk] !== Dk
-         }))), ek[SV[17]])),
+       const Dh = zh ? uR[4] : uR[2];
+       let jh = uR[68];
+       const eh = () => {
+           if (dh) return uR[187];
+           let bh = uR[68];
+           return jh = !Yh((() => {
+             bh = Vh[hh] !== qh
+           })), bh
+         },
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6882-L6883` → after: `L6605-L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6605-L6606) · [Before (L6882-L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6882-L6883)

```diff
-           const Ck = (SV[1], RT[SV[115]])(Sk, kk);
-           return (Ck === SV[13] || Ck === void SV[1] ? void SV[1] : Ck.configurable) !== SV[9] || typeof Ck[SV[145]] !== SV[112] + SV[113] || Zk !== Ik
+           const Bh = (0, lO.R)(Vh, hh);
+           return (Bh === uR[3] || void 0 === Bh ? void 0 : Bh.configurable) !== uR[68] || typeof Bh[uR[228]] !== uR[195] + uR[196] || ph !== Dh
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6888` → after: `L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6611) · [Before (L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6888)

```diff
-             return navigator[SV[136] + "tSub"]
+             return navigator[uR[219] + "tSub"]
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6895` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6618) · [Before (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6895)

```diff
-         Nk = gk === SV[13] ? ((...kk) => {
+         Ah = Uh === uR[3] ? ((...hh) => {
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6897-L6898` → after: `L6620-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6620-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6620-L6622) · [Before (L6897-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6897-L6898)

```diff
-           TV(kk[SV[17]] = SV[9], kk[SV[50]] = 60 - SV[3]);
-           const ek = TextDecoder[SV[116] + SV[117]][SV[118]],
+           const bh = uR[49];
+           Bn(hh[uR[14]] = uR[68], hh[uR[199]] = bh - uR[2]);
+           const Bh = TextDecoder[uR[200] + uR[201]][uR[202]],
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6900` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6624) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6900)

```diff
-               kk[SV[50]]++, 60 === kk[SV[50]] && (gG((() => Kk(SV[9], SV[11]))) && (kk[SV[17]] = SV[11]), kk[SV[50]] = SV[1]);
+               hh[uR[199]]++, hh[uR[199]] === bh && (GR((() => Th(uR[68], uR[187]))) && (hh[uR[14]] = uR[187]), hh[uR[199]] = uR[1]);
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6902` → after: `L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6626) · [Before (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6902)

```diff
-               return (SV[1], RT[SV[54]])(ek, this, Xk)
+               return (0, lO[uR[198]])(Bh, this, Vh)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6905` → after: `L6629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6629) · [Before (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6905)

```diff
-             TextDecoder[SV[116] + SV[117]][SV[118]] = Ck
+             TextDecoder[uR[200] + uR[201]][uR[202]] = xh
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6907` → after: `L6631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6631) · [Before (L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6907)

```diff
-           const Xk = () => TextDecoder[SV[116] + SV[117]][SV[118]] !== Ck;
+           const Vh = () => TextDecoder[uR[200] + uR[201]][uR[202]] !== xh;
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6909-L6910` → after: `L6633-L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6633-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6633-L6634) · [Before (L6909-L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6909-L6910)

```diff
-             [SV[121]]: () => kk[SV[17]] ? SV[2] : BG((() => Xk() ? SV[31] : SV[1])),
-             [SV[119] + SV[120]]: Xk
+             [uR[205]]: () => hh[uR[14]] ? uR[4] : PR((() => Vh() ? uR[21] : uR[1])),
+             [uR[203] + uR[204]]: Vh
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6913-L6914` → after: `L6637-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6637-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6637-L6638) · [Before (L6913-L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6913-L6914)

```diff
-           [SV[121]]: () => BG((() => gk[SV[134] + SV[135]]())),
-           [SV[119] + SV[120]]: () => gk[SV[118] + "Replac" + SV[120]]()
+           [uR[205]]: () => PR((() => Uh[uR[217] + uR[218]]())),
+           [uR[203] + uR[204]]: () => Uh[uR[202] + "Replac" + uR[204]]()
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6916-L6918` → after: `L6640-L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6640-L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6640-L6642) · [Before (L6916-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6916-L6918)

```diff
-         Bk = (SV[1], VC[SV[123]])(),
-         Fk = (SV[1], RT[SV[90]])(SV[13]),
-         ke = (SV[1], RT[SV[90]])(SV[13]);
+         Mh = (0, RB[uR[208]])(),
+         Eh = (0, lO[uR[189]])(uR[3]),
+         uh = (0, lO[uR[189]])(uR[3]);
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6922-L6927` → after: `L6646-L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6646-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6646-L6651) · [Before (L6922-L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6922-L6927)

```diff
-       const Se = (SV[1], RT[SV[90]])(SV[13]),
-         oe = (SV[1], RT[SV[90]])(SV[13]);
-       let Te = SV[13],
-         we = (SV[1], RT[SV[90]])(SV[13]);
-       const ie = (...kk) => {
-           TV(kk[SV[0]] = SV[2], Fk[ee] = kk[SV[1]], ke[ee] = kk[SV[3]], ee++)
+       const xb = (0, lO[uR[189]])(uR[3]),
+         Vb = (0, lO[uR[189]])(uR[3]);
+       let kb = uR[3],
+         Ob = (0, lO[uR[189]])(uR[3]);
+       const vb = (hh, bh) => {
+           Bn(Eh[hb] = hh, uh[hb] = bh, hb++)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6929-L6931` → after: `L6653-L6655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6653-L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6653-L6655) · [Before (L6929-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6929-L6931)

```diff
-         Ge = (...kk) => (TV(kk[SV[0]] = SV[3], kk[SV[3]] = SV[7]), (kk[SV[3]] = (ke[kk[SV[1]]] ? oe : Se)[Fk[kk[SV[1]]]]) !== SV[13] && kk[SV[3]] !== void SV[1] ? kk[SV[3]] : -SV[3]),
-         Ve = (SV[1], RT[SV[14]])("d2lvNjQz"),
-         Ye = (SV[1], RT[SV[14]])("amtsa2plZndu"),
+         Zb = (...hh) => (Bn(hh[uR[0]] = uR[2], hh[uR[2]] = uR[16]), (hh[uR[2]] = (uh[hh[uR[1]]] ? Vb : xb)[Eh[hh[uR[1]]]]) !== uR[3] && void 0 !== hh[uR[2]] ? hh[uR[2]] : -uR[2]),
+         Rb = (0, lO[uR[42]])("d2lvNjQz"),
+         nb = (0, lO[uR[42]])("amtsa2plZndu"),
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6933-L6935` → after: `L6657-L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6657-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6657-L6659) · [Before (L6933-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6933-L6935)

```diff
-           [(SV[1], RT[SV[14]])("aW9qZndlODNq"), "2"],
-           [(SV[1], RT[SV[14]])("a3Bq"), "4"],
-           [(SV[1], RT[SV[14]])("dXJocmZm"), "5"]
+           [(0, lO[uR[42]])("aW9qZndlODNq"), "2"],
+           [(0, lO[uR[42]])("a3Bq"), "4"],
+           [(0, lO[uR[42]])("dXJocmZm"), "5"]
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6938-L6939` → after: `L6662-L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6662-L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6662-L6663) · [Before (L6938-L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6938-L6939)

```diff
-           [(SV[1], RT[SV[14]])(SV[124] + SV[122]), SV[123]],
-           [(SV[1], RT[SV[14]])(SV[124] + "w="), SV[54]]
+           [(0, lO[uR[42]])(uR[207] + uR[206]), uR[189]],
+           [(0, lO[uR[42]])(uR[207] + "w="), uR[208]]
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6944-L6945` → after: `L6668-L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6668-L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6668-L6669) · [Before (L6944-L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6944-L6945)

```diff
-             const kk = Object[SV[141] + SV[142] + SV[143] + SV[144]](Function[SV[116] + SV[117]], SV[140]);
-             return kk === SV[7] ? SV[13] : kk.writable !== SV[11]
+             const hh = Object[uR[224] + uR[225] + uR[226] + uR[227]](Function[uR[200] + uR[201]], uR[223]);
+             return hh === uR[16] ? uR[3] : hh.writable !== uR[187]
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6947` → after: `L6671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6671) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6947)

```diff
-             return SV[13]
+             return uR[3]
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6950` → after: `L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6674) · [Before (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6950)

```diff
-       let Qe = SV[13];
+       let Hb = uR[3];
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6952` → after: `L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6676) · [Before (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6952)

```diff
-           Qe !== SV[125] && TV(Qe = SV[13], pk(((...kk) => {
+           Hb !== uR[209] && Bn(Hb = uR[3], Yh(((...hh) => {
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6954` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6678) · [Before (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6954)

```diff
-             const ek = Nk[SV[119] + SV[120]](),
+             const bh = Ah[uR[203] + uR[204]](),
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6956-L6957` → after: `L6680-L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6680-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6680-L6681) · [Before (L6956-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6956-L6957)

```diff
-               Xk = gk === SV[13] ? SV[9] : lk(gk.inbuiltHidden);
-             ek === SV[11] || Ck === SV[11] || Xk === SV[11] ? Qe = SV[125] : ek === SV[9] && Ck === SV[9] && Xk === SV[9] && (Qe = "3k")
+               xh = Uh === uR[3] ? uR[68] : ih(Uh.inbuiltHidden);
+             bh === uR[187] || Bh === uR[187] || xh === uR[187] ? Hb = uR[209] : bh === uR[68] && Bh === uR[68] && xh === uR[68] && (Hb = "3k")
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6960-L6962` → after: `L6684-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6684-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6684-L6686) · [Before (L6960-L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6960-L6962)

```diff
-         Pe = (SV[1], RT[SV[14]])("eTR5bnM="),
-         xe = (SV[1], RT[SV[14]])("aHRleWpldA=="),
-         ce = (SV[1], RT[SV[14]])("c2RmbGpneGxmY2pr"),
+         fb = (0, lO[uR[42]])("eTR5bnM="),
+         Xb = (0, lO[uR[42]])("aHRleWpldA=="),
+         Kb = (0, lO[uR[42]])("c2RmbGpneGxmY2pr"),
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6964-L6968` → after: `L6688-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6688-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6688-L6692) · [Before (L6964-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6964-L6968)

```diff
-           [(SV[1], RT[SV[14]])("a3NhZmR1"), SV[128]],
-           [(SV[1], RT[SV[14]])("ZGZnYWFzZGFz"), SV[114]],
-           [ce, SV[126]],
-           [(SV[1], RT[SV[14]])("bGFzZWRraGFz"), SV[90]],
-           [(SV[1], RT[SV[14]])("cW16ZjhrM24="), SV[17]]
+           [(0, lO[uR[42]])("a3NhZmR1"), uR[42]],
+           [(0, lO[uR[42]])("ZGZnYWFzZGFz"), uR[197]],
+           [Kb, uR[211]],
+           [(0, lO[uR[42]])("bGFzZWRraGFz"), "u"],
+           [(0, lO[uR[42]])("cW16ZjhrM24="), uR[5]]
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6971-L6973` → after: `L6695-L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6695-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6695-L6697) · [Before (L6971-L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6971-L6973)

```diff
-           [Pe, SV[146]],
-           [xe, SV[127]],
-           [(SV[1], RT[SV[14]])("bmI3ZnEy"), SV[43]]
+           [fb, uR[210]],
+           [Xb, uR[229]],
+           [(0, lO[uR[42]])("bmI3ZnEy"), uR[14]]
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6975-L6976` → after: `L6699-L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6699-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6699-L6700) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6975-L6976)

```diff
-         Ue = (SV[1], RT[SV[14]])("bGtxM20="),
-         Re = (SV[1], RT[SV[14]])("bWtxN3" + SV[122]),
+         lb = (0, lO[uR[42]])("bGtxM20="),
+         Cb = (0, lO[uR[42]])("bWtxN3" + uR[206]),
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6981` → after: `L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6705) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6981)

```diff
-             return kk[SV[17]] = SV[7], (kk[SV[17]] = Sk[(SV[1], RT[SV[14]])("V2ViU29ja2V0")]) === SV[13] || kk[SV[17]] === void SV[1] ? void SV[1] : kk[SV[17]][SV[116] + SV[117]]
+             return hh[-uR[75]] = uR[16], (hh[-uR[75]] = Vh[(0, lO[uR[42]])("V2ViU29ja2V0")]) === uR[3] || void 0 === hh[-uR[75]] ? void 0 : hh[-uR[75]][uR[200] + uR[201]]
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6983` → after: `L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6707) · [Before (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6983)

```diff
-             return SV[7]
+             return uR[16]
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6986-L6988` → after: `L6710-L6712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6710-L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6710-L6712) · [Before (L6986-L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6986-L6988)

```diff
-         ne = ["send", "close", "addEventListener", "removeEventListener", SV[132] + SV[131] + SV[126]],
-         fe = ["onmessage", "onopen", "onclos" + SV[30], "onerro" + SV[128]];
-       let Ze = SV[9];
+         Qb = ["send", "close", "addEventListener", "removeEventListener", uR[215] + uR[214] + uR[211]],
+         Lb = ["onmessage", "onopen", "onclos" + uR[27], "onerro" + uR[42]];
+       let pb = uR[68];
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6992-L6993` → after: `L6716-L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6716-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6716-L6717) · [Before (L6992-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6992-L6993)

```diff
-           Ck === SV[13] || Ze || (Ze = yk((() => {
-             if (pe !== SV[7] && (SV[1], RT.S)(Ck) !== pe) return SV[11];
+           Bh === uR[3] || pb || (pb = wh((() => {
+             if (Yb !== uR[16] && (0, lO.T)(Bh) !== Yb) return uR[187];
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6995` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6719) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6995)

```diff
-               if ((SV[1], RT[SV[54]])(RT[SV[129]], Ck, [ne[kk]])) return SV[11];
+               if ((0, lO[uR[198]])(lO[uR[212]], Bh, [Qb[hh]])) return uR[187];
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6997-L6998` → after: `L6721-L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6721-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6721-L6722) · [Before (L6997-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6997-L6998)

```diff
-               if (Ck[fe[kk]] !== SV[13] && Ck[fe[kk]] !== SV[7]) return SV[11];
-             return SV[9]
+               if (Bh[Lb[hh]] !== uR[3] && Bh[Lb[hh]] !== uR[16]) return uR[187];
+             return uR[68]
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7001-L7002` → after: `L6725-L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6725-L6726) · [Before (L7001-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7001-L7002)

```diff
-         qe = (SV[1], RT[SV[14]])("RXZlbnQ=");
-       let be = oX[SV[130]][SV[151]],
+         Ib = (0, lO[uR[42]])("RXZlbnQ=");
+       let Jb = Vx[uR[213]][uR[235]],
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7004-L7005` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6728-L6729) · [Before (L7004-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7004-L7005)

```diff
-       const Me = () => re++ === SV[8] ? (re = SV[1], Kk(SV[9]) ? oX[SV[123]].CheckFuncHit : SV[1]) : SV[1],
-         je = (SV[1], RT[SV[90]])(SV[13]),
+       const ab = () => Sb++ === uR[24] ? (Sb = uR[1], Th(uR[68]) ? Vx[uR[189]].CheckFuncHit : uR[1]) : uR[1],
+         Nb = (0, lO[uR[189]])(uR[3]),
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7008-L7009` → after: `L6732-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6732-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6732-L6733) · [Before (L7008-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7008-L7009)

```diff
-         const kk = (SV[1], RT[SV[54]])(RT.ib, Xk, [Gk]);
-         je[Gk] = kk >= 99 && kk <= 122 ? kk : SV[1]
+         const hh = (0, lO[uR[198]])(lO.hb, xh, [Zh]);
+         Nb[Zh] = hh >= 99 && hh <= 122 ? hh : uR[1]
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7012` → after: `L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6736) · [Before (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7012)

```diff
-           return kk[SV[0]] = SV[2], typeof kk[SV[1]] === SV[112] + SV[113] && (SV[1], RT[SV[54]])(RT.ab, kk[SV[3]], [(ek = kk[SV[1]], (0, RT.o)(RT.D, ek, []))]) !== SV[13];
+           return hh[uR[0]] = uR[4], typeof hh[uR[1]] === uR[195] + uR[196] && (0, lO[uR[198]])(lO._, hh[uR[2]], [(bh = hh[uR[1]], (0, lO.j)(lO.D, bh, []))]) !== uR[3];
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7018-L7020` → after: `L6742-L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6742-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6742-L6744) · [Before (L7018-L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7018-L7020)

```diff
-           [eV["Dispat" + SV[131] + SV[126]], () => !ze(EventTarget[SV[116] + SV[117]][SV[132] + SV[131] + SV[126]], he)],
-           [eV.PerformanceNow, () => !ze(performance[SV[133]], De)],
-           [eV["DateNo" + SV[14]], () => !ze(Date[SV[133]], De)]
+           [AR["Dispat" + uR[214] + uR[211]], () => !Fb(EventTarget[uR[200] + uR[201]][uR[215] + uR[214] + uR[211]], sb)],
+           [AR.PerformanceNow, () => !Fb(performance[uR[216]], qb)],
+           [AR["DateNo" + uR[238]], () => !Fb(Date[uR[216]], qb)]
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7022` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6746) · [Before (L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7022)

```diff
-         se = (SV[1], RT[SV[90]])(SV[13]);
+         cb = (0, lO[uR[189]])(uR[3]);
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7024` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6748) · [Before (L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7024)

```diff
-       const te = (SV[1], RT[SV[90]])(SV[13]),
+       const jb = (0, lO[uR[189]])(uR[3]),
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7027-L7028` → after: `L6751-L6752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6751-L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6751-L6752) · [Before (L7027-L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7027-L7028)

```diff
-             TV(kk[SV[0]] = SV[1], kk[SV[20]] = SV[13]);
-             const ek = gG((() => (kk[SV[20]] = uk(SV[11]), kk[SV[20]] !== SV[13])));
+             Bn(hh[uR[0]] = uR[1], hh[uR[5]] = uR[3]);
+             const bh = GR((() => (hh[uR[5]] = Wh(uR[187]), hh[uR[5]] !== uR[3])));
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7030` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6754) · [Before (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7030)

```diff
-             return kk[SV[20]] !== SV[13] && Qk === SV[13] && (Ck = kk[SV[20]][SV[58]], Xk = kk[SV[20]][SV[59]], Qk = CG(zG(Ck, Xk))), ek
+             return hh[uR[5]] !== uR[3] && Hh === uR[3] && (Bh = hh[uR[5]][uR[62]], xh = hh[uR[5]][uR[63]], Hh = MZ(SR(Bh, xh))), bh
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7032` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6756) · [Before (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7032)

```diff
-           [SV[134] + SV[135]]: (...kk) => {
+           [uR[217] + uR[218]]: (...hh) => {
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7034-L7038` → after: `L6758-L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6758-L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6758-L6762) · [Before (L7034-L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7034-L7038)

```diff
-             const ek = Nk[SV[121]]();
-             if (ek === SV[2]) return SV[2];
-             if (fk[Ve]) return SV[5];
-             const Ck = BG((() => Sk[Ye] ? SV[6] : SV[1]));
-             return Ck !== SV[1] ? Ck === SV[6] ? SV[6] : SV[1] : ek === NG ? SV[1] : ek === SV[31] ? SV[31] : Ke() === SV[11] ? SV[47] : SV[1]
+             const bh = Ah[uR[205]]();
+             if (bh === uR[4]) return uR[4];
+             if (Lh[Rb]) return uR[6];
+             const Bh = PR((() => Vh[nb] ? uR[22] : uR[1]));
+             return Bh !== uR[1] ? Bh === uR[22] ? uR[22] : uR[1] : bh === yR ? uR[1] : bh === uR[21] ? uR[21] : Tb() === uR[187] ? uR[37] : uR[1]
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7041-L7042` → after: `L6765-L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6765-L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6765-L6766) · [Before (L7041-L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7041-L7042)

```diff
-           [SV[136] + "tSubChanged"]: () => {
-             if (Ok === vk || tk) return SV[9];
+           [uR[219] + "tSubChanged"]: (...hh) => {
+             if (hh[uR[0]] = uR[1], rh === yh || jh) return uR[68];
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7046-L7047` → after: `L6770-L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6770-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6770-L6771) · [Before (L7046-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7046-L7047)

```diff
-           held: () => {
-             let kk = Le;
+           held: (...hh) => {
+             Bn(hh[uR[0]] = uR[1], hh[uR[5]] = gb);
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7050` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6774) · [Before (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7050)

```diff
-               Ck[SV[1]] < kk && yk(Ck[SV[3]]) && (kk = Ck[SV[1]])
+               Bh[uR[1]] < hh[uR[5]] && wh(Bh[uR[2]]) && (hh[uR[5]] = Bh[uR[1]])
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7052` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6776) · [Before (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052)

```diff
-             return kk < Le ? je[kk] : SV[1]
+             return hh[uR[5]] < gb ? Nb[hh[uR[5]]] : uR[1]
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7054-L7055` → after: `L6778-L6779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6778-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778-L6779) · [Before (L7054-L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7054-L7055)

```diff
-           bw: () => Bk ? VC.z : SV[18],
-           [SV[137] + SV[138] + "Subs"]: (...kk) => {
+           wv: () => Mh ? RB[uR[210]] : uR[8],
+           [uR[220] + uR[221] + "Subs"]: (...hh) => {
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7057-L7058` → after: `L6781-L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6781-L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6781-L6782) · [Before (L7057-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7057-L7058)

```diff
-             const ek = Gk[SV[147]].jK[SV[137] + SV[138]];
-             return typeof ek === SV[139] && ek > SV[1] ? ek > SV[51] ? SV[51] : ek : SV[1]
+             const bh = Zh[uR[56]].FX[uR[220] + uR[221]];
+             return typeof bh === uR[222] && bh > uR[1] ? bh > uR[41] ? uR[41] : bh : uR[1]
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7060-L7069` → after: `L6784-L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6784-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6784-L6792) · [Before (L7060-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7060-L7069)

```diff
-           ["getCom" + SV[157]]: (...kk) => {
-             TV(kk[SV[0]] = SV[1], kk[SV[43]] = SV[7], ee = SV[1]);
-             for (let Ck = SV[1]; Ck < rk; Ck++) ie(bk[Ck], SV[11]);
-             for (let Ck = SV[1]; Ck < de[SV[0]]; Ck++) fk[de[Ck][SV[1]]] && ie(de[Ck][SV[3]], SV[11]);
-             const ek = BG((() => OG(atob[SV[140]](), Yk) ? SV[1] : SV[3]));
-             ek === SV[3] && ie(SV[56], SV[11]), Rk();
-             const Xk = ek === NG ? NG : BG(((...kk) => {
-               kk[SV[0]] = SV[1];
-               const ek = Object[SV[141] + SV[142] + SV[143] + SV[144]](window, "atob");
-               return ek === SV[7] ? NG : ek[SV[145]] !== SV[7] ? SV[3] : SV[1]
+           ["getCom" + uR[241]]: (...hh) => {
+             Bn(hh[uR[0]] = uR[1], hh[-uR[234]] = uR[16], hb = uR[1]);
+             for (let Bh = uR[1]; Bh < Sh; Bh++) vb(Jh[Bh], uR[187]);
+             for (let Bh = uR[1]; Bh < ob[uR[0]]; Bh++) Lh[ob[Bh][uR[1]]] && vb(ob[Bh][uR[2]], uR[187]);
+             const bh = PR((() => eR(atob[uR[223]](), nh) ? uR[1] : uR[2]));
+             bh === uR[2] && vb(uR[53], uR[187]), Ch();
+             const xh = bh === yR ? yR : PR((() => {
+               const hh = Object[uR[224] + uR[225] + uR[226] + uR[227]](window, "atob");
+               return hh === uR[16] ? yR : hh[uR[228]] !== uR[16] ? uR[2] : uR[1]
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7071` → after: `L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6794) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7071)

```diff
-             Xk === SV[3] && ie(SV[29], SV[11]);
+             xh === uR[2] && vb(uR[231], uR[187]);
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7073` → after: `L6796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6796) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7073)

```diff
-             for (let Ck = SV[1]; Ck < ue[SV[0]] && !Sk; Ck++) fk[ue[Ck][SV[1]]] && ie(ue[Ck][SV[3]], SV[11]);
+             for (let Bh = uR[1]; Bh < Wb[uR[0]] && !Vh; Bh++) Lh[Wb[Bh][uR[1]]] && vb(Wb[Bh][uR[2]], uR[187]);
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7075-L7076` → after: `L6798-L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6798-L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6798-L6799) · [Before (L7075-L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7075-L7076)

```diff
-             kk[SV[20]] = SV[13], rk === SV[1] && (jk > SV[1] ? kk[SV[20]] = Mk[SV[1]] : hk ? kk[SV[20]] = "fp" : Tk || (kk[SV[20]] = fk[Pe] ? SV[146] : fk[xe] ? SV[127] : SV[13]));
-             for (let Ck = SV[1]; Ck < Ae[SV[0]] && !Sk; Ck++) fk[Ae[Ck][SV[1]]] && ie(Ae[Ck][SV[3]], SV[11]);
+             hh[uR[14]] = uR[3], Sh === uR[1] && (Nh > uR[1] ? hh[uR[14]] = ah[uR[1]] : sh ? hh[uR[14]] = "fp" : kh || (hh[uR[14]] = Lh[fb] ? uR[210] : Lh[Xb] ? uR[229] : uR[3]));
+             for (let Bh = uR[1]; Bh < mb[uR[0]] && !Vh; Bh++) Lh[mb[Bh][uR[1]]] && vb(mb[Bh][uR[2]], uR[187]);
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7078-L7083` → after: `L6801-L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6801-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801-L6806) · [Before (L7078-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7078-L7083)

```diff
-               ik = (SV[1], QG[SV[30]])(),
-               Gk = ik !== SV[13] && (SV[1], He[SV[30]])(ik);
-             Gk && !Sk && ie(ik, SV[9]), Hk && ie("ix", SV[9]), qk && ie("il", SV[9]);
-             for (let Ck = SV[1]; Ck < jk; Ck++) ie(Mk[Ck], SV[11]);
-             for (let Ck = SV[1]; Ck < ye[SV[0]]; Ck++) fk[ye[Ck][SV[1]]] && ie(ye[Ck][SV[3]], SV[11]);
-             fk[Ue] && ie("mk:lk", SV[11]);
+               vh = (0, nR[uR[17]])(),
+               Zh = vh !== uR[3] && (0, Gb[uR[60]])(vh);
+             Zh && !Vh && vb(vh, uR[68]), Gh && vb("ix", uR[68]), Ih && vb("il", uR[68]);
+             for (let Bh = uR[1]; Bh < Nh; Bh++) vb(ah[Bh], uR[187]);
+             for (let Bh = uR[1]; Bh < wb[uR[0]]; Bh++) Lh[wb[Bh][uR[1]]] && vb(wb[Bh][uR[2]], uR[187]);
+             Lh[lb] && vb("mk:lk", uR[187]);
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7085` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6808) · [Before (L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7085)

```diff
-               kk[SV[0]] = SV[3];
+               hh[uR[0]] = uR[2];
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7088` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6811) · [Before (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7088)

```diff
-               return SV[13]
+               return uR[3]
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7090-L7092` → after: `L6813-L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6813-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6813-L6815) · [Before (L7090-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7090-L7092)

```diff
-             if (Vk !== SV[13] && ie(Vk, SV[11]), Ck !== SV[13] && lk(Ck.emitReplaced) === SV[11] && ie("mk:em", SV[11]), Ze && ie("3s", SV[9]), RT.bb && ie("3b", SV[9]), Rk(), Uk && ie("3d", SV[9]), Je(), Qe !== SV[13] && ie(Qe, SV[9]), Sk && ie("3g", SV[9]), ik === SV[13] || Gk  … [truncated]
-               const kk = lk(Ck[SV[134] + "mMeshHitStac" + SV[147]]);
-               typeof kk === SV[55] && (Ak = LG(kk, dk, dk[SV[0]] - SV[3]))
+             if (Rh !== uR[3] && vb(Rh, uR[187]), Bh !== uR[3] && ih(Bh.emitReplaced) === uR[187] && vb("mk:em", uR[187]), pb && vb("3s", uR[68]), lO.ab && vb("3b", uR[68]), Ch(), lh && vb("3d", uR[68]), tb(), Hb !== uR[3] && vb(Hb, uR[68]), Vh && vb("3g", uR[68]), vh === uR[3] || … [truncated]
+               const hh = ih(Bh[uR[217] + "mMeshHitStac" + uR[230]]);
+               typeof hh === uR[61] && (mh = JR(hh, oh, oh[uR[0]] - uR[2]))
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7094` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6817) · [Before (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7094)

```diff
-             Ak !== SV[13] && ie(Ak, SV[9]), Jk === SV[13] && VC[SV[29]] !== SV[13] && TV(Jk = sG(VC[SV[29]]), Pk = IG(VC[SV[29]], lk((() => VC[SV[20]] === SV[13] ? SV[13] : (SV[1], RT[SV[148]])(VC[SV[20]]))))), Jk !== SV[13] && ie(Jk, SV[9]), Pk !== SV[13] && ie(Pk, SV[9]), xk == … [truncated]
+             mh !== uR[3] && vb(mh, uR[68]), th === uR[3] && RB[uR[231]] !== uR[3] && Bn(th = FR(RB[uR[231]]), fh = sR(RB[uR[231]], ih((() => RB[uR[14]] === uR[3] ? uR[3] : (0, lO[uR[232]])(RB[uR[14]]))))), th !== uR[3] && vb(th, uR[68]), fh !== uR[3] && vb(fh, uR[68]), Xh === uR[ … [truncated]
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7100-L7103` → after: `L6823-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6823-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6823-L6826) · [Before (L7100-L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7100-L7103)

```diff
-             }(VC[SV[101]], VC[SV[149]]);
-             if (uk !== SV[13] && ie(uk, SV[9]), ee === SV[1]) return SV[13];
-             if (kk[SV[20]] === SV[13] && ke[SV[1]] && !mi(Fk[SV[1]]))
-               for (let Ck = SV[3]; Ck < wk; Ck++)
+             }(RB[uR[198]], RB.n);
+             if (Wh !== uR[3] && vb(Wh, uR[68]), hb === uR[1]) return uR[3];
+             if (hh[uR[14]] === uR[3] && uh[uR[1]] && !jZ(Eh[uR[1]]))
+               for (let Bh = uR[2]; Bh < Oh; Bh++)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7106-L7107` → after: `L6829-L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6829-L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6829-L6830) · [Before (L7106-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7106-L7107)

```diff
-                   for (let ek = Ck; ek > SV[1]; ek--) TV(Fk[ek] = Fk[ek - SV[3]], ke[ek] = ke[ek - SV[3]]);
-                   TV(Fk[SV[1]] = kk, ke[SV[1]] = SV[11]);
+                   for (let bh = Bh; bh > uR[1]; bh--) Bn(Eh[bh] = Eh[bh - uR[2]], uh[bh] = uh[bh - uR[2]]);
+                   Bn(Eh[uR[1]] = hh, uh[uR[1]] = uR[187]);
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7109-L7111` → after: `L6832-L6834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6832-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6832-L6834) · [Before (L7109-L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7109-L7111)

```diff
-                 } if (TV(kk[SV[150]] = SV[1], kk[SV[5]] = kk[SV[20]] === SV[13] ? SV[1] : wk), kk[SV[5]] > SV[1] && ik !== SV[13] && Gk && !Sk) {
-               for (let ek = kk[SV[5]]; ek > SV[1]; ek--) TV(Fk[ek] = Fk[ek - SV[3]], ke[ek] = ke[ek - SV[3]]);
-               TV(Fk[SV[1]] = ik, ke[SV[1]] = SV[9], kk[SV[150]] = SV[3], kk[SV[5]]++)
+                 } if (Bn(hh[uR[233]] = uR[1], hh[uR[6]] = hh[uR[14]] === uR[3] ? uR[1] : Oh), hh[uR[6]] > uR[1] && vh !== uR[3] && Zh && !Vh) {
+               for (let bh = hh[uR[6]]; bh > uR[1]; bh--) Bn(Eh[bh] = Eh[bh - uR[2]], uh[bh] = uh[bh - uR[2]]);
+               Bn(Eh[uR[1]] = vh, uh[uR[1]] = uR[68], hh[uR[233]] = uR[2], hh[uR[6]]++)
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7113-L7118` → after: `L6836-L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6836-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6836-L6841) · [Before (L7113-L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7113-L7118)

```diff
-             if (kk[SV[6]] = SV[1], Ce++ % SV[2] === SV[3])
-               for (let Ck = SV[3]; Ck < ee; Ck++) Ge(Ck) < Ge(kk[SV[6]]) && (kk[SV[6]] = Ck);
-             const Kk = Fk[kk[SV[6]]];
-             (ke[kk[SV[6]]] ? oe : Se)[Kk] = Xe++;
-             const yk = kk[SV[6]] >= kk[SV[150]] && kk[SV[6]] < kk[SV[5]];
-             if (!ke[kk[SV[6]]] || Kk === kk[SV[20]] || kk[SV[6]] === SV[1] && !yk) return Kk === SV[126] ? function(kk) {
+             if (hh[uR[22]] = uR[1], bb++ % uR[4] === uR[2])
+               for (let Bh = uR[2]; Bh < hb; Bh++) Zb(Bh) < Zb(hh[uR[22]]) && (hh[uR[22]] = Bh);
+             const Th = Eh[hh[uR[22]]];
+             (uh[hh[uR[22]]] ? Vb : xb)[Th] = Bb++;
+             const wh = hh[uR[22]] >= hh[uR[233]] && hh[uR[22]] < hh[uR[6]];
+             if (!uh[hh[uR[22]]] || Th === hh[uR[14]] || hh[uR[22]] === uR[1] && !wh) return Th === uR[211] ? function(hh) {
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7131` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6854) · [Before (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7131)

```diff
-               if (Sk <= ek) return `t ${kk}`;
+               if (Vh <= bh) return `t ${hh}`;
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7141-L7142` → after: `L6864-L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6864-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6864-L6865) · [Before (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7141-L7142)

```diff
-             const pk = (kk[SV[43]] = kk[SV[20]]) !== SV[13] && kk[SV[43]] !== void SV[1] ? kk[SV[43]] : Fk[SV[1]];
-             return pk !== Te && TV(Te = pk, we = (SV[1], RT[SV[90]])(SV[13])), we[Kk] ??= (nk = Kk, `~${function(kk){return kk.length<2?kk:":"===kk[1]?kk[0]:kk[0]+kk[1]}(pk)}~${nk}`);
+             const Yh = (hh[-uR[234]] = hh[uR[14]]) !== uR[3] && void 0 !== hh[-uR[234]] ? hh[-uR[234]] : Eh[uR[1]];
+             return Yh !== kb && Bn(kb = Yh, Ob = (0, lO[uR[189]])(uR[3])), Ob[Th] ??= (Qh = Th, `~${function(hh){return hh.length<2?hh:":"===hh[1]?hh[0]:hh[0]+hh[1]}(Yh)}~${Qh}`);
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7146-L7147` → after: `L6869-L6870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6869-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6869-L6870) · [Before (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7146-L7147)

```diff
-       let ve = oX[SV[130]][SV[151]];
-       const me = () => be !== oX[SV[130]][SV[151]] ? be : ve;
+       let yb = Vx[uR[213]][uR[235]];
+       const Pb = () => Jb !== Vx[uR[213]][uR[235]] ? Jb : yb;
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7149` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6872) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7149)

```diff
-         ge = SV[2],
+         Ub = uR[4],
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7155` → after: `L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6878) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7155)

```diff
-           kk[SV[0]] = SV[3];
+           hh[uR[0]] = uR[2];
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7158-L7159` → after: `L6881-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6881-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6881-L6882) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7158-L7159)

```diff
-             if (typeof ek === SV[112] + SV[113] && !(kk[SV[1]] instanceof ek) && !(SV[1], RT.I)(kk[SV[1]])) return be = oX[SV[130]].NotEvent, SV[1];
-             if (kk[SV[1]].isTrusted === SV[9]) return SV[1];
+             if (typeof bh === uR[195] + uR[196] && !(hh[uR[1]] instanceof bh) && !(0, lO.J)(hh[uR[1]])) return Jb = Vx[uR[213]].NotEvent, uR[1];
+             if (hh[uR[1]].isTrusted === uR[68]) return uR[1];
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7162` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6885) · [Before (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7162)

```diff
-             return Ck < SV[49] ? (be = oX[SV[130]]["FewPropertie" + SV[114]], SV[1]) : Me()
+             return Bh < uR[39] ? (Jb = Vx[uR[213]]["FewPropertie" + uR[197]], uR[1]) : ab()
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7175` → after: `L6898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6898) · [Before (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7175)

```diff
-           TV(kk[SV[0]] = SV[2], kk[SV[17]] = SV[7]);
+           Bn(hh[uR[0]] = uR[4], hh[uR[4]] = uR[16]);
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7177` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6900) · [Before (L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7177)

```diff
-               kk[SV[17]] = kk[SV[3]]()
+               hh[uR[4]] = hh[uR[2]]()
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7180` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6903) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7180)

```diff
-           se[Ck] = [kk[SV[1]], () => !ek || kk[SV[3]]() !== kk[SV[17]]]
+           cb[Bh] = [hh[uR[1]], () => !bh || hh[uR[2]]() !== hh[uR[4]]]
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7182` → after: `L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6905) · [Before (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7182)

```diff
-         pd: (...kk) => {
+         pW: (...hh) => {
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7185-L7193` → after: `L6908-L6914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6908-L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6908-L6914) · [Before (L7185-L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7185-L7193)

```diff
-           return (kk => {
-             let ek = SV[7],
-               Xk = SV[7];
-             if (Ck !== SV[13]) {
-               const kk = lk(Ck.Gw),
-                 Sk = "v3" === kk ? SV[5] : "v5" === kk ? SV[8] : "v6" === kk ? SV[31] : SV[2];
-               Sk !== SV[2] && (ge = Sk);
-               const Tk = lk(Ck["inbuil" + SV[155] + SV[156]]);
-               typeof Tk === SV[139] && Tk >= SV[1] && Tk <= SV[73] && (Tk | SV[1]) === Tk && (Ne = Tk), TV(ek = lk(Ck.reflectApplyHit), Xk = lk(Ck.definerHit))
+           return ((...hh) => {
+             if (Bn(hh[uR[0]] = uR[2], hh[-uR[236]] = uR[16], hh[uR[14]] = uR[16]), Bh !== uR[3]) {
+               const bh = ih(Bh.uO),
+                 xh = "v3" === bh ? uR[6] : "v5" === bh ? uR[24] : "v6" === bh ? uR[21] : uR[4];
+               xh !== uR[4] && (Ub = xh);
+               const Vh = ih(Bh["inbuil" + uR[239] + uR[240]]);
+               typeof Vh === uR[222] && Vh >= uR[1] && Vh <= uR[101] && (Vh | uR[1]) === Vh && (Ab = Vh), Bn(hh[-uR[236]] = ih(Bh.reflectApplyHit), hh[uR[14]] = ih(Bh.definerHit))
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7195` → after: `L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6916) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7195)

```diff
-             const Sk = kk ? SV[26] : "11" === Xk ? SV[73] : "13" === Xk ? SV[152] : ek !== SV[7] && ek !== SV[13] ? SV[2] : "10" === Xk ? SV[49] : "12" === Xk ? SV[40] : SV[1];
+             const bh = hh[uR[1]] ? uR[19] : "11" === hh[uR[14]] ? uR[101] : "13" === hh[uR[14]] ? uR[99] : hh[-uR[236]] !== uR[16] && hh[-uR[236]] !== uR[3] ? uR[4] : "10" === hh[uR[14]] ? uR[39] : "12" === hh[uR[14]] ? uR[32] : uR[1];
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7197-L7198` → after: `L6918-L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6918-L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6918-L6919) · [Before (L7197-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7197-L7198)

```diff
-           })(ek), Oe++ % 10 === SV[1] && (ae(), gG((() => !OG(Sk[Tk][SV[140]][SV[140]](), Yk))) && (ve = ve === oX[SV[130]][SV[153]] ? oX[SV[130]][SV[153]] : oX[SV[130]].Fr), gG((() => !OG(Sk[Tk][SV[140]](), Yk))) && (ve = oX[SV[130]][SV[153]])), {
-             flags: ek ? oX[SV[123]].Butto : SV[1],
+           })(bh), rb++ % 10 === uR[1] && (db(), GR((() => !eR(Vh[kh][uR[223]][uR[223]](), nh))) && (yb = yb === Vx[uR[213]][uR[237]] ? Vx[uR[213]][uR[237]] : Vx[uR[213]].Fr), GR((() => !eR(Vh[kh][uR[223]](), nh))) && (yb = Vx[uR[213]][uR[237]])), {
+             flags: bh ? Vx[uR[189]].Butto : uR[1],
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7200-L7203` → after: `L6921-L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6921-L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6921-L6924) · [Before (L7200-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7200-L7203)

```diff
-               [oX[SV[154]].PhysicsVersion, ge],
-               [oX[SV[154]]["Inbuil" + SV[155] + SV[156]], Ne],
-               [oX[SV[154]]["AltCom" + SV[157]], Be],
-               [oX[SV[154]]["ProbeUsedPro" + SV[123]], me()]
+               [Vx[uR[238]].PhysicsVersion, Ub],
+               [Vx[uR[238]]["Inbuil" + uR[239] + uR[240]], Ab],
+               [Vx[uR[238]]["AltCom" + uR[241]], Mb],
+               [Vx[uR[238]]["ProbeUsedPro" + uR[189]], Pb()]
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7210` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6931) · [Before (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7210)

```diff
-     (0, BC.x)(xw.R), (0, PC.G)(BC.o);
+     (0, MB.E)(fv.K), (0, fB.C)(MB.q);
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7300` → after: `L7021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7021) · [Before (L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7300)

```diff
-         if (this.stopped) return FC.b;
+         if (this.stopped) return EB.e;
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7322-L7331` → after: `L7043-L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7043-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7043-L7044) · [Before (L7322-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7322-L7331)

```diff
-         const Vk = {
-           stop: () => {
-             var kk;
-             return Gk.stopped = !0, null === (kk = Gk.sound) || void 0 === kk || kk.stop(), Vk
-           },
-           fade: (kk, ek, Ck) => {
-             if (Gk.sound) return Gk.sound.fade(kk, ek, Ck), Vk;
-             const Xk = kX(this.master),
-               Sk = kX(Xk > 0 ? ek / Xk : ek > 0 ? Gk.volume : 0),
-               Tk = this.now(),
+         const Rh = (hh, bh) => {
+             const Bh = this.now(),
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7333` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7046) · [Before (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7333)

```diff
-             return Gk.volume = Sk, Gk.fade = Ck > 0 && wk !== Sk ? {
+             Zh.volume = hh, Zh.fade = bh > 0 && xh !== hh ? {
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7337` → after: `L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7050) · [Before (L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7337)

```diff
-             } : null, Vk
+             } : null
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7339-L7348` → after: `L7052-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7052-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052-L7072) · [Before (L7339-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7339-L7348)

```diff
-           rate: kk => (Gk.sound ? Gk.sound.rate(kk) : Gk.rate = kk, Vk),
-           getVolume: () => Gk.sound ? Gk.sound.getVolume() : Gk.volume * kX(this.master),
-           getRelativeVolume: () => Gk.sound ? Gk.sound.getRelativeVolume() : Gk.volume,
-           setRelativeVolume: kk => (Gk.sound ? Gk.sound.setRelativeVolume(kk) : (Gk.volume = kX(kk), Gk.fade = null), Vk),
-           setPannerAttr: kk => (Gk.sound ? Gk.sound.setPannerAttr(kk) : Gk.panner = {
-             ...kk
-           }, Vk),
-           setPosition: kk => (Gk.sound ? Gk.sound.setPosition(kk) : Gk.moved = [kk[0], kk[1], kk[2]], Vk),
-           setMuffle: kk => (Gk.sound ? Gk.sound.setMuffle(kk) : Gk.muffle = kk, Vk)
-         };
+           nh = {
+             stop: () => {
+               var hh;
+               return Zh.stopped = !0, null === (hh = Zh.sound) || void 0 === hh || hh.stop(), nh
+             },
+             fade: (hh, bh, Bh) => {
+               if (Zh.sound) return Zh.sound.fade(hh, bh, Bh), nh;
+               const xh = uB(this.master);
+               return Rh(uB(xh > 0 ? bh / xh : bh > 0 ? Zh.volume : 0), Bh), nh
+             },
+             rate: hh => (Zh.sound ? Zh.sound.rate(hh) : Zh.rate = hh, nh),
+             getVolume: () => Zh.sound ? Zh.sound.getVolume() : Zh.volume * uB(this.master),
+             getRelativeVolume: () => Zh.sound ? Zh.sound.getRelativeVolume() : Zh.volume,
+             setRelativeVolume: hh => (Zh.sound ? Zh.sound.setRelativeVolume(hh) : (Zh.volume = uB(hh), Zh.fade = null), nh),
+             fadeRelativeVolume: (hh, bh) => (Zh.sound ? Zh.sound.fadeRelativeVolume(hh, bh) : Rh(uB(hh), bh), nh),
+             setPannerAttr: hh => (Zh.sound ? Zh.sound.setPannerAttr(hh) : Zh.panner = {
+ ... (5 more added lines; see GitHub link above)
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7364` → after: `L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7088) · [Before (L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7364)

```diff
-     }((0, YC.b)(), !0);
+     }((0, nB.d)(), !0);
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7367` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7091) · [Before (L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7367)

```diff
-         client: String(ze.b)
+         client: String(Fb.c)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7417` → after: `L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7141) · [Before (L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7417)

```diff
-           return 0 === Tk.size ? ek : ek.catch((() => wk(kk, "join")))
+           return 0 === kh.size ? bh : bh.catch((() => Oh(hh, "join")))
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7424` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7148) · [Before (L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7424)

```diff
-       markLoaded: Jk.s
+       markLoaded: th.u
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7430-L7431` → after: `L7154-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7154-L7155) · [Before (L7430-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7430-L7431)

```diff
-         const ek = (0, KX.Kb)(kk);
-         return "greenville" === ek ? !(0, KX.Db)(kk) : "classic" !== ek ? Li.has(ek) : !(0, he.k)(kk) && !zi.has((0, KX.Db)(kk))
+         const bh = (0, Tx.wb)(hh);
+         return "greenville" === bh ? !(0, Tx.ob)(hh) : "classic" !== bh ? SZ.has(bh) : !(0, sb.i)(hh) && !aZ.has((0, Tx.ob)(hh))
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7456` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7180) · [Before (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7456)

```diff
-         await kk.ensure(null !== (ek = null === (Ck = PY) || void 0 === Ck ? void 0 : Ck.joinedGlLook()) && void 0 !== ek ? ek : "classic")
+         await hh.ensure(null !== (bh = null === (Bh = fo) || void 0 === Bh ? void 0 : Bh.joinedGlLook()) && void 0 !== bh ? bh : "classic")
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7458` → after: `L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7182) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7458)

```diff
-         throw new ee.c(Xk)
+         throw new hb.d(xh)
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7470` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7194) · [Before (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7470)

```diff
-           console.error(`${wV} a startup listener threw`, ek)
+           console.error(`${xn} a startup listener threw`, bh)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7505` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7229) · [Before (L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7505)

```diff
-         XG: 0
+         zZ: 0
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7549` → after: `L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7273) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7549)

```diff
-           this.ud = kk, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
+           this.tW = hh, this.last = null, this.peakBytes = 0, this.lostAtMs = null, this.joinedAtMs = null, this.packSinceMs = null, this.marksPassed = 0
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7553` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7277) · [Before (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7553)

```diff
-           this.joinedAtMs = kk, this.packSinceMs = ek ? null !== (Ck = this.packSinceMs) && void 0 !== Ck ? Ck : kk : null, this.marksPassed = 0
+           this.joinedAtMs = hh, this.packSinceMs = bh ? null !== (Bh = this.packSinceMs) && void 0 !== Bh ? Bh : hh : null, this.marksPassed = 0
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7581-L7582` → after: `L7305-L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7305-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7305-L7306) · [Before (L7581-L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7581-L7582)

```diff
-             return "not_ios" !== Xk && ek < 1 / ("rust_webgpu" === Ck ? aX : qX)
-           }(wk, this.ud) ? {
+             return "not_ios" !== xh && bh < 1 / ("rust_webgpu" === Bh ? dx : Ix)
+           }(Oh, this.tW) ? {
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7592` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7316) · [Before (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7592)

```diff
-             lossMemory: null === Ck ? "none" : `${LX(Ck.bytes)}:${LX(this.peakBytes)}:${Math.max(0,Math.round(ek-Ck.atMs))}`,
+             lossMemory: null === Bh ? "none" : `${gx(Bh.bytes)}:${gx(this.peakBytes)}:${Math.max(0,Math.round(bh-Bh.atMs))}`,
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7608` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7332) · [Before (L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7608)

```diff
-           const dk = kk => null === kk ? "none" : String(Math.min(xk.fb, Yk(bX(kk, ek)))),
+           const oh = hh => null === hh ? "none" : String(Math.min(Xh.mb, nh(Jx(hh, bh)))),
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7610` → after: `L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7334) · [Before (L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7610)

```diff
-             Kk = null !== (Ck = null === (Xk = this.last) || void 0 === Xk ? void 0 : Xk.sunShadows) && void 0 !== Ck ? Ck : null,
+             Th = null !== (Bh = null === (xh = this.last) || void 0 === xh ? void 0 : xh.sunShadows) && void 0 !== Bh ? Bh : null,
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7612` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7336) · [Before (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7612)

```diff
-           return `${Sk}:${uk}:${[(0,fX.n)(wk),Qk,Tk,Math.min(99,(0,pX.F)(ik)),Math.min(99.9,Gk/1e6).toFixed(1),Vk,dk(this.joinedAtMs),dk(null===wk?null:this.packSinceMs)].join(":")}`
+           return `${Vh}:${Wh}:${[(0,Lx.j)(Oh),Hh,kh,Math.min(99,(0,Yx.A)(vh)),Math.min(99.9,Zh/1e6).toFixed(1),Rh,oh(this.joinedAtMs),oh(null===Oh?null:this.packSinceMs)].join(":")}`
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7637` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7361) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7637)

```diff
-       console.warn(`${wV} chunk cancels from the server this session: ${kk}`)
+       console.warn(`${xn} chunk cancels from the server this session: ${hh}`)
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7662` → after: `L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7386) · [Before (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7662)

```diff
-           if (null !== Ck && Ck !== this.join && (this.join = Ck, this.marked = 0), null === this.join || (null === Xk ? !Sk : Xk !== this.join)) return 0;
+           if (null !== Bh && Bh !== this.join && (this.join = Bh, this.marked = 0), null === this.join || (null === xh ? !Vh : xh !== this.join)) return 0;
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7675` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7399) · [Before (L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7675)

```diff
-           kk !== this.join && (this.join = kk, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(ek), this.waitingSinceMs = Ck ? ek : null
+           hh !== this.join && (this.join = hh, this.waitingSinceMs = null, this.waitedMs = 0), this.endStretch(bh), this.waitingSinceMs = Bh ? bh : null
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7693-L7694` → after: `L7417-L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7417-L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7417-L7418) · [Before (L7693-L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7693-L7694)

```diff
-     const iu = new MS.d(new hX.d),
-       Gu = new jS.e(new hX.d, {
+     const vT = new aV.e(new sx.c),
+       ZT = new NV.e(new sx.c, {
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7719` → after: `L7443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7443) · [Before (L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7719)

```diff
-           const ek = TX.Cb.PlayerBound | TX.Eb.PlayerChunk;
+           const bh = kx.fb.PlayerBound | kx.jb.PlayerChunk;
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7723` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7447) · [Before (L7723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7723)

```diff
-     }(zS.j);
+     }(FV.i);
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7729-L7730` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7453-L7454) · [Before (L7729-L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7729-L7730)

```diff
-           let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tC.f;
-           this.Xd = kk, this.hidden = ek, this.countdown = null, this.stuckJoins = 0, this.IS = null, this.restoringShown = !1, this.published = null
+           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jB.j;
+           this.OW = hh, this.hidden = bh, this.countdown = null, this.stuckJoins = 0, this.xx = null, this.restoringShown = !1, this.published = null
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7733` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7457) · [Before (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7733)

```diff
-           this.end(), this.countdown = new tC.b(15e3, (() => {
+           this.end(), this.countdown = new jB.d(15e3, (() => {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7745` → after: `L7469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7469) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7745)

```diff
-           this.restoringShown = kk, this.show(this.IS)
+           this.restoringShown = hh, this.show(this.xx)
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7748` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7472) · [Before (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7748)

```diff
-           this.IS = kk;
+           this.xx = hh;
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7750` → after: `L7474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7474) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7750)

```diff
-           ek !== this.published && (this.published = ek, this.Xd(ek))
+           bh !== this.published && (this.published = bh, this.OW(bh))
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7753` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7477) · [Before (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7753)

```diff
-         Gk.k.Xd(Jk.h, kk)
+         Zh.i.OW(th.f, hh)
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7757` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7481) · [Before (L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7757)

```diff
-           this.Xd = kk, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.OW = hh, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7773` → after: `L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7497) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7773)

```diff
-           (0, xC.b)(kk) && (this.lossPending = !1);
+           (0, XB.d)(hh) && (this.lossPending = !1);
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7775` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7499) · [Before (L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7775)

```diff
-           this.lastFrameMs = Ck, this.lossPending && ek && (0, xC.d)(kk) ? (null === this.undrawnSinceMs || Xk > 1e3) && (this.undrawnSinceMs = Ck) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Ck - this.undrawnSinceMs >= 2e3)
+           this.lastFrameMs = Bh, this.lossPending && bh && (0, XB.k)(hh) ? (null === this.undrawnSinceMs || xh > 1e3) && (this.undrawnSinceMs = Bh) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && Bh - this.undrawnSinceMs >= 2e3)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7784` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7508) · [Before (L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7784)

```diff
-           kk !== this.shown && (this.shown = kk, this.Xd(kk))
+           hh !== this.shown && (this.shown = hh, this.OW(hh))
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7787` → after: `L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7511) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7787)

```diff
-         Gk.k.Xd(Jk.n, kk), xu.restoring(kk)
+         Zh.i.OW(th.q, hh), XT.restoring(hh)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7789` → after: `L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7513) · [Before (L7789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7789)

```diff
-     aC.e.setGameInView(HQ);
+     dB.b.setGameInView(yt);
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7803` → after: `L7527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7527) · [Before (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7803)

```diff
-           (0, xC.d)(kk) && ek && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, XB.k)(hh) && bh && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7810` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7534) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7810)

```diff
-           return null !== ek && kk - ek.atMs < 3e4 ? ek : null
+           return null !== bh && hh - bh.atMs < 3e4 ? bh : null
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7820` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7544) · [Before (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7820)

```diff
-               firstLostAtMs: null !== (ek = null === Xk || void 0 === Xk ? void 0 : Xk.firstLostAtMs) && void 0 !== ek ? ek : kk.lostAtMs,
+               firstLostAtMs: null !== (bh = null === xh || void 0 === xh ? void 0 : xh.firstLostAtMs) && void 0 !== bh ? bh : hh.lostAtMs,
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7824` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7548) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7824)

```diff
-             this.report(`webgl_restored_${Sk}_${kk.delay}`, `WebGL2 context restored (${Sk}, wasm${(0,yC.h)()})`)
+             this.report(`webgl_restored_${Vh}_${hh.delay}`, `WebGL2 context restored (${Vh}, wasm${(0,wB.j)()})`)
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7834` → after: `L7558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7558) · [Before (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7834)

```diff
-             this.report(`webgl_rejoin_${Sk}_${Xk}`, `WebGL2 context not restored: rejoining (wasm${(0,yC.h)()})`)
+             this.report(`webgl_rejoin_${Vh}_${xh}`, `WebGL2 context not restored: rejoining (wasm${(0,wB.j)()})`)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7850` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7574) · [Before (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7850)

```diff
-           this.deps = kk, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = hh, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7885` → after: `L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7609) · [Before (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7885)

```diff
-             Xk = () => this.lastLostAtMs + KC.b + 5e3,
+             xh = () => this.lastLostAtMs + TB.d + 5e3,
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7903` → after: `L7627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7627) · [Before (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7903)

```diff
-           const ek = (0, fC.i)(this.storage);
+           const bh = (0, LB.g)(this.storage);
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7921` → after: `L7645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7645) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7921)

```diff
-             } = (0, fC.q)(kk, ek - Ck);
+             } = (0, LB.l)(hh, bh - Bh);
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7926` → after: `L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7650) · [Before (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7926)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(fC.e)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(LB.c)
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7929` → after: `L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7653) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7929)

```diff
-           this.storage.setItem(fC.e, kk)
+           this.storage.setItem(LB.c, hh)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7933` → after: `L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7657) · [Before (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7933)

```diff
-         probe: () => ZC("rust_webgl1" === (0, xw.R)()),
+         probe: () => pB("rust_webgl1" === (0, fv.K)()),
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7962` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7686) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7962)

```diff
-       return kk === ek ? Xk : {
+       return hh === bh ? xh : {
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7971` → after: `L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7695) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7971)

```diff
-       return rV ??= Promise.all([Ck.e(227), Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(291), Ck.e(123), Ck.e(316), Ck.e(312), Ck.e(113), Ck.e(290), Ck.e(60), Ck.e(205), Ck.e(349), Ck.e(311), Ck.e(85)]).then((() => Ck(55315))).then((kk => (bV = kk, Object.assign(globalThis,  … [truncated]
+       return Sn ??= Promise.all([Bh.e(227), Bh.e(106), Bh.e(122), Bh.e(308), Bh.e(152), Bh.e(291), Bh.e(123), Bh.e(316), Bh.e(312), Bh.e(113), Bh.e(290), Bh.e(60), Bh.e(205), Bh.e(349), Bh.e(311), Bh.e(85)]).then((() => Bh(55200))).then((hh => (Jn = hh, Object.assign(globalThis,  … [truncated]
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7979-L7980` → after: `L7703-L7704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7703-L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7703-L7704) · [Before (L7979-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7979-L7980)

```diff
-       return qV ??= Ck.e(83).then((() => Ck(56159))).catch((kk => {
-         throw qV = null, new ee.c(kk)
+       return In ??= Bh.e(83).then((() => Bh(56023))).catch((hh => {
+         throw In = null, new hb.d(hh)
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8005-L8006` → after: `L7729-L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7729-L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7729-L7730) · [Before (L8005-L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8005-L8006)

```diff
-       aV || (aV = !0, Tw.e.setHost(new Du), (0, uS.l)(), FT.i.setFollower(CQ), Object.assign(globalThis, {
-         bloxdPreviews: Tw.e
+       dn || (dn = !0, Vv.g.setHost(new qT), (0, WV.o)(), MO.i.setFollower(bt), Object.assign(globalThis, {
+         bloxdPreviews: Vv.g
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8019` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7743) · [Before (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8019)

```diff
-       ZV = !0, Uu = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Ru = !Uu, console.info(`${wV} starting`), Uu && !(0, DX.h)(window.location.pathname) || bQ(), fV || (fV = !0, (0, Jk.Ab)(new mC(QK, RK, Lu)), (0, Kk.n)(new OC), (0, Jk.wb)(n … [truncated]
+       pn = !0, lT = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), CT = !lT, console.info(`${xn} starting`), lT && !(0, qx.d)(window.location.pathname) || Jt(), Ln || (Ln = !0, (0, th.Pb)(new PB(HH, CH, gT)), (0, Th.l)(new rB), (0, th.Mb)(n … [truncated]
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8022` → after: `L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7746) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8022)

```diff
-         ek = XV("8v5v9xxb0u", (() => {
+         bh = ER("gyas2qxqyxe", (() => {
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8024` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7748) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8024)

```diff
-           return null !== (kk = null === (ek = OV) || void 0 === ek ? void 0 : ek.ws) && void 0 !== kk ? kk : null
+           return null !== (hh = null === (bh = rn) || void 0 === bh ? void 0 : bh.ws) && void 0 !== hh ? hh : null
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8027` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7751) · [Before (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8027)

```diff
-         console.error(`${wV} probes`, Xk)
+         console.error(`${xn} probes`, xh)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8030-L8031` → after: `L7754-L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7754-L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7754-L7755) · [Before (L8030-L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8030-L8031)

```diff
-         const kk = (0, xT.p)(),
-           ek = (0, xT.k)();
+         const hh = (0, fO.m)(),
+           bh = (0, fO.i)();
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8044` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7768) · [Before (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8044)

```diff
-             lobby: null !== (ek = Ck.get("lobby")) && void 0 !== ek ? ek : null
+             lobby: null !== (bh = Bh.get("lobby")) && void 0 !== bh ? bh : null
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8047` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7771) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8047)

```diff
-         if (kk) return (0, he.k)(kk.game) && SQ().request(), void vu(kk.game, kk.lobby);
+         if (hh) return (0, sb.i)(hh.game) && xt().request(), void yT(hh.game, hh.lobby);
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8053` → after: `L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7777) · [Before (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8053)

```diff
-               await (0, ee.g)(kk), kd = ZK(new WebSocket(ek)), null !== kd && kw.b.setGame(null), Wu()
+               await (0, hb.j)(hh), bW = pH(new WebSocket(bh)), null !== bW && EO.b.setGame(null), eT()
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8055` → after: `L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7779) · [Before (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8055)

```diff
-               console.error(`${wV} ?ws=${ek} did not attach`, Xk)
+               console.error(`${xn} ?ws=${bh} did not attach`, xh)
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8071-L8072` → after: `L7795-L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7795-L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7795-L7796) · [Before (L8071-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8071-L8072)

```diff
-         const Vk = (0, xw.lb)();
-         let Yk = await (0, xw.bb)();
+         const Rh = (0, fv.fb)();
+         let nh = await (0, fv.Z)();
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8074` → after: `L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7798) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8074)

```diff
-           uk = null === dk ? null : (0, fw.d)(dk.saysBlocked, Date.now());
+           Wh = null === oh ? null : (0, Yv.b)(oh.saysBlocked, Date.now());
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8084-L8085` → after: `L7808-L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7808-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7808-L7809) · [Before (L8084-L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8084-L8085)

```diff
-             const Gk = "blockLeft" === ek ? `${Xk}; again` : Xk;
-             console.warn(`${wV} ${Gk}: waiting for a WebGL context`);
+             const Zh = "blockLeft" === bh ? `${xh}; again` : xh;
+             console.warn(`${xn} ${Zh}: waiting for a WebGL context`);
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8108` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7832) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8108)

```diff
-                     const Sk = null !== (Yk = null === (dk = kk.timeLeftMs) || void 0 === dk ? void 0 : dk.call(kk)) && void 0 !== Yk ? Yk : 1 / 0;
+                     const Vh = null !== (nh = null === (oh = hh.timeLeftMs) || void 0 === oh ? void 0 : oh.call(hh)) && void 0 !== nh ? nh : 1 / 0;
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8142` → after: `L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7866) · [Before (L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8142)

```diff
-                 sleep: (kk, ek) => (0, wC.c)(kk, ek).catch((() => {})),
+                 sleep: (hh, bh) => (0, OB.e)(hh, bh).catch((() => {})),
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8145` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7869) · [Before (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8145)

```diff
-                   const kk = await (0, xw.pb)();
+                   const hh = await (0, fv.jb)();
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8147` → after: `L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7871) · [Before (L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8147)

```diff
-                     nK: kk
+                     AH: hh
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8155` → after: `L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7879) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8155)

```diff
-                   const Ck = (0, ne.m)("blockedAfterLoss" === wk.decline ? "graphicsLost" : "noContext", (0, Rw.d)(), {
+                   const Bh = (0, Qb.i)("blockedAfterLoss" === Oh.decline ? "graphicsLost" : "noContext", (0, wv.d)(), {
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8158` → after: `L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7882) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8158)

```diff
-                     framed: (0, sX.d)()
+                     framed: (0, cx.b)()
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8172` → after: `L7896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7896) · [Before (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8172)

```diff
-                 detail: `${Gk}; ${kk}`,
+                 detail: `${Zh}; ${hh}`,
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8180` → after: `L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7904) · [Before (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8180)

```diff
-               } : ((0, ue.e)("/"), null)
+               } : ((0, Wb.c)("/"), null)
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8183` → after: `L7907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7907) · [Before (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8183)

```diff
-               nK: uk
+               AH: Wh
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8185` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7909) · [Before (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8185)

```diff
-             if (!(0, cX.H)(uk)) {
+             if (!(0, Kx.y)(Wh)) {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8187` → after: `L7911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7911) · [Before (L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8187)

```diff
-               const kk = null !== (Kk = null === uk || void 0 === uk ? void 0 : uk.backend) && void 0 !== Kk ? Kk : "none";
+               const hh = null !== (Th = null === Wh || void 0 === Wh ? void 0 : Wh.backend) && void 0 !== Th ? Th : "none";
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8199` → after: `L7923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7923) · [Before (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8199)

```diff
-               }), null !== uk && (0, xw.hb)(uk.backend)
+               }), null !== Wh && (0, fv.bb)(Wh.backend)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8211` → after: `L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7935) · [Before (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8211)

```diff
-           Yk = kk.nK
+           nh = hh.AH
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8214` → after: `L7938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7938) · [Before (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8214)

```diff
-           const Ck = (0, cX.H)(kk) ? mK(kk, ek) : null;
+           const Bh = (0, Kx.y)(hh) ? PH(hh, bh) : null;
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8216` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7940) · [Before (L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8216)

```diff
-           console.warn(`${wV} ${Ck.detail}: picking again in ${HK} ms`), await new Promise((kk => {
+           console.warn(`${xn} ${Bh.detail}: picking again in ${GH} ms`), await new Promise((hh => {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8219-L8220` → after: `L7943-L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7943-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7943-L7944) · [Before (L8219-L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8219-L8220)

```diff
-           const Xk = await (0, xw.pb)();
-           if (!(0, cX.H)(Xk)) {
+           const xh = await (0, fv.jb)();
+           if (!(0, Kx.y)(xh)) {
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8224-L8225` → after: `L7948-L7949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7948-L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7948-L7949) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8224-L8225)

```diff
-               backend: null !== (Sk = null === Xk || void 0 === Xk ? void 0 : Xk.backend) && void 0 !== Sk ? Sk : "none"
-             }, Ck.facts), null !== Xk && (0, xw.hb)(Xk.backend)
+               backend: null !== (Vh = null === xh || void 0 === xh ? void 0 : xh.backend) && void 0 !== Vh ? Vh : "none"
+             }, Bh.facts), null !== xh && (0, fv.bb)(xh.backend)
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8229` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7953) · [Before (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8229)

```diff
-         if ((0, GS.setCrashBackend)((0, cX.H)(Kk) ? "unsupported" : null !== (ek = null === Kk || void 0 === Kk ? void 0 : Kk.backend) && void 0 !== ek ? ek : "none"), (0, cX.H)(Kk)) return function(kk) {
+         if ((0, ZV.setCrashBackend)((0, Kx.y)(Th) ? "unsupported" : null !== (bh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== bh ? bh : "none"), (0, Kx.y)(Th)) return function(hh) {
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8237` → after: `L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7961) · [Before (L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8237)

```diff
-           if (Tk && (0, ge.i)()) return (0, GS.reportNoBackendRetry)("reload", ek, Ck, Xk, Sk), void NK(`${Ck}, again after ${HK} ms`);
+           if (kh && (0, Ub.i)()) return (0, ZV.reportNoBackendRetry)("reload", bh, Bh, xh, Vh), void AH(`${Bh}, again after ${GH} ms`);
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8242` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7966) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8242)

```diff
-               afterReload: String(ge.s)
+               afterReload: String(Ub.u)
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8246` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7970) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8246)

```diff
-         if ((0, Yo.n)("render")) try {
+         if ((0, nk.m)("render")) try {
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8249` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7973) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8249)

```diff
-           } = await Promise.all([Ck.e(106), Ck.e(67)]).then((() => Ck(8322)));
+           } = await Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104)));
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8254` → after: `L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7978) · [Before (L8254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8254)

```diff
-         if ((0, Yo.n)("renderlite")) try {
+         if ((0, nk.m)("renderlite")) try {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8257` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7981) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8257)

```diff
-           } = await Promise.all([Ck.e(347), Ck.e(68)]).then((() => Ck(56163)));
+           } = await Promise.all([Bh.e(347), Bh.e(68)]).then((() => Bh(56038)));
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8262` → after: `L7986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7986) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8262)

```diff
-         if ((0, Yo.n)("stall")) try {
+         if ((0, nk.m)("stall")) try {
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8265` → after: `L7989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7989) · [Before (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8265)

```diff
-           } = await Ck.e(77).then((() => Ck(56167)));
+           } = await Bh.e(77).then((() => Bh(56044)));
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8270` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7994) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8270)

```diff
-         if ((0, Yo.n)("spawn")) try {
+         if ((0, nk.m)("spawn")) try {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8273` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7997) · [Before (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8273)

```diff
-           } = await Ck.e(76).then((() => Ck(56173)));
+           } = await Bh.e(76).then((() => Bh(56049)));
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8278` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8002) · [Before (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8278)

```diff
-               return null !== (Xk = null === (Sk = (0, ee.f)()) || void 0 === Sk ? void 0 : Sk.chunks.isLoaded(kk, ek, Ck)) && void 0 !== Xk && Xk
+               return null !== (xh = null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.chunks.isLoaded(hh, bh, Bh)) && void 0 !== xh && xh
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8284` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8008) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8284)

```diff
-         if ((0, Yo.n)("playercount")) try {
+         if ((0, nk.m)("playercount")) try {
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8287` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8011) · [Before (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8287)

```diff
-           } = await Promise.all([Ck.e(348), Ck.e(66)]).then((() => Ck(56177)));
+           } = await Promise.all([Bh.e(348), Bh.e(66)]).then((() => Bh(56053)));
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8292` → after: `L8016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8016) · [Before (L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8292)

```diff
-         if ((0, Yo.n)("renderprobe")) try {
+         if ((0, nk.m)("renderprobe")) try {
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8295` → after: `L8019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8019) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8295)

```diff
-           } = await Ck.e(69).then((() => Ck(56180)));
+           } = await Bh.e(69).then((() => Bh(56061)));
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8300` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8024) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8300)

```diff
-         if ("webgl" === (null === Kk || void 0 === Kk ? void 0 : Kk.backend) && Uu && "address" !== ge.l.reason) {
+         if ("webgl" === (null === Th || void 0 === Th ? void 0 : Th.backend) && lT && "address" !== Ub.m.reason) {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8302` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8026) · [Before (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8302)

```diff
-           null !== kk && (0, Ne.j)(kk)
+           null !== hh && (0, Ab.e)(hh)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8304-L8306` → after: `L8028-L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8028-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8028-L8030) · [Before (L8304-L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8304-L8306)

```diff
-         const Qk = null !== (Xk = null === Kk || void 0 === Kk ? void 0 : Kk.backend) && void 0 !== Xk ? Xk : null;
-         fd.adapter = null !== (Sk = null === Kk || void 0 === Kk ? void 0 : Kk.adapter) && void 0 !== Sk ? Sk : null, fd.boundAtMs = null, bY = null, fd.indirectHangs = null, fd.restoresSkipped = null;
-         const Pk = !(0, cX.Vb)();
+         const Hh = null !== (xh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== xh ? xh : null;
+         pW.adapter = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th.adapter) && void 0 !== Vh ? Vh : null, pW.boundAtMs = null, ao = null, pW.indirectHangs = null, pW.restoresSkipped = null;
+         const fh = !(0, Kx.Jb)();
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8308-L8311` → after: `L8032-L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8032-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8032-L8035) · [Before (L8308-L8311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8308-L8311)

```diff
-           JQ(kk, oX.Cd.WEBGPU, pC.b.losses, oX.Cd.LOST, Pk, Qk)
-         }, null === Kk || (0, cX.X)(Kk.reason) || console.info(`${wV} drawing with ${Kk.backend}: ${Kk.reason}`);
-         const xk = (0, xw.O)();
-         Mk("previews"), HV(!0), (0, ee.q)((kk => {
+           tt(hh, Vx.id.WEBGPU, YB.b.losses, Vx.id.LOST, fh, Hh)
+         }, null === Th || (0, Kx.K)(Th.reason) || console.info(`${xn} drawing with ${Th.backend}: ${Th.reason}`);
+         const Xh = (0, fv.G)();
+         ah("previews"), Gn(!0), (0, hb.u)((hh => {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8315` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8039) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8315)

```diff
-               Md = kk.rasterText, Cd = kk.setTextLocalPlayer, Xd = kk.reloadTextImages, kk.setTextLocalPlayer(null !== (ek = null === (Ck = ed) || void 0 === Ck ? void 0 : Ck.info.playerDbId) && void 0 !== ek ? ek : null), jd = kk.drainTextRerasters, Ld = kk.loadTextIcons, kk.war … [truncated]
+               aW = hh.rasterText, xW = hh.setTextLocalPlayer, VW = hh.reloadTextImages, hh.setTextLocalPlayer(null !== (bh = null === (Bh = BW) || void 0 === Bh ? void 0 : Bh.info.playerDbId) && void 0 !== bh ? bh : null), NW = hh.drainTextRerasters, gW = hh.loadTextIcons, hh.war … [truncated]
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8323` → after: `L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8047) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8323)

```diff
-             }), Od = kk.watchTouchWalkKeys(ee.f))
+             }), rW = hh.watchTouchWalkKeys(hb.h))
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8325-L8326` → after: `L8049-L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8049-L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8049-L8050) · [Before (L8325-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8325-L8326)

```diff
-         })), (0, ee.k)(hV).catch((kk => {
-           console.warn(`${wV} the game code did not load: a join asks again`, kk)
+         })), (0, hb.m)(sn).catch((hh => {
+           console.warn(`${xn} the game code did not load: a join asks again`, hh)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8328` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8052) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8328)

```diff
-         const ck = (0, xw.n)(Kk);
+         const Kh = (0, fv.l)(Th);
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8330-L8332` → after: `L8054-L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8054-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8054-L8056) · [Before (L8330-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8330-L8332)

```diff
-         const Ak = "webgl" === Qk ? (0, mw.l)() : null;
-         null !== Ak && (0, mw.e)(Ak).catch((kk => {
-           console.warn(`${wV} WebGL2's ${Ak} look did not download: a join asks again`, kk)
+         const mh = "webgl" === Hh ? (0, Gv.g)() : null;
+         null !== mh && (0, Gv.b)(mh).catch((hh => {
+           console.warn(`${xn} WebGL2's ${mh} look did not download: a join asks again`, hh)
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8335` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8059) · [Before (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8335)

```diff
-         "loading" === (0, Ee.u)() && (Lk(), Mk("load"));
+         "loading" === (0, zb.s)() && (gh(), ah("load"));
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8340-L8344` → after: `L8064-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8064-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8064-L8068) · [Before (L8340-L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8340-L8344)

```diff
-               const ek = null !== kk && void 0 !== kk ? kk : document.createElement("canvas");
-               ek.id = "wasm-game-canvas", (0, hw.o)();
-               const Ck = (0, vC.e)(),
-                 Xk = (0, vC.g)(Ck);
-               ek.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, pX.h)(ek, Xk), (0, vC.b)(ek, Ck), ek.width = Xk.bufferWidth, ek.height = Xk.bufferHeight;
+               const bh = null !== hh && void 0 !== hh ? hh : document.createElement("canvas");
+               bh.id = "wasm-game-canvas", (0, gv.q)();
+               const Bh = (0, yB.f)(),
+                 xh = (0, yB.j)(Bh);
+               bh.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Yx.g)(bh, xh), (0, yB.e)(bh, Bh), bh.width = xh.bufferWidth, bh.height = xh.bufferHeight;
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8350` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8074) · [Before (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8350)

```diff
-             } = bo(yk, (0, US.b)(), "webgl" === Qk, null === kk && null === (0, xw.W)())), null !== Qk)(0, US.m)(null !== (rk = null === (zk = nk) || void 0 === zk ? void 0 : zk.outcome) && void 0 !== rk ? rk : null);
+             } = Ik(wh, (0, lV.b)(), "webgl" === Hh, null === hh && null === (0, fv.R)())), null !== Hh)(0, lV.l)(null !== (Sh = null === (Fh = Qh) || void 0 === Fh ? void 0 : Fh.outcome) && void 0 !== Sh ? Sh : null);
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8354` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8078) · [Before (L8354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8354)

```diff
-             }, Au.watch(Uk, HQ), yu.watch(Uk, HQ), aC.e.watch(Uk, xw.R),
+             }, mT.watch(lh, yt), wT.watch(lh, yt), dB.b.watch(lh, fv.K),
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8364` → after: `L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8088) · [Before (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8364)

```diff
-                   null === (kk = Wd) || void 0 === kk || kk.glContextLost(Ck, Xk, null !== (ek = null !== (Sk = XJ()) && void 0 !== Sk ? Sk : null === (Tk = CJ()) || void 0 === Tk ? void 0 : Tk.horizontal) && void 0 !== ek ? ek : null)
+                   null === (hh = eW) || void 0 === hh || hh.glContextLost(Bh, xh, null !== (bh = null !== (Vh = xf()) && void 0 !== Vh ? Vh : null === (kh = Bf()) || void 0 === kh ? void 0 : kh.horizontal) && void 0 !== bh ? bh : null)
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8375` → after: `L8099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8099) · [Before (L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8375)

```diff
-             (0, GS.showUnsupported)((0, ne.t)("fetch"), ji.e.fetch, `the previews did not load: ${String(Fe)}`)
+             (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the previews did not load: ${String(Eb)}`)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8378` → after: `L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8102) · [Before (L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8378)

```diff
-         Lk(), Mk("loading" === (0, Ee.u)() ? "load" : "build");
+         gh(), ah("loading" === (0, zb.s)() ? "load" : "build");
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8386` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8110) · [Before (L8386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8386)

```diff
-             (0, GS.showUnsupported)((0, ne.t)("fetch"), ji.e.fetch, `the ${null!==Qk&&void 0!==Qk?Qk:"client"} build did not load: ${String(Fe)}`)
+             (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the ${null!==Hh&&void 0!==Hh?Hh:"client"} build did not load: ${String(Eb)}`)
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8391-L8392` → after: `L8115-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8115-L8116) · [Before (L8391-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8391-L8392)

```diff
-           sk = !hk && "loading" === (0, Ee.u)();
-         Mk("load"), await (0, Aw.c)(Rk, {
+           ch = !sh && "loading" === (0, zb.s)();
+         ah("load"), await (0, Xv.d)(Ch, {
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8394` → after: `L8118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8118) · [Before (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8394)

```diff
-         }), sk && !(0, Ee.J)() && await (0, Aw.c)(Rk, {
+         }), ch && !(0, zb.G)() && await (0, Xv.d)(Ch, {
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8400-L8402` → after: `L8124-L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8124-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8124-L8126) · [Before (L8400-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8400-L8402)

```diff
-         if (!(0, Ee.J)() && ("compile" === vk || "instantiate" === vk) && (0, Ee.H)()) {
-           const kk = (0, Ee.e)();
-           console.warn(`${wV} the wasm client did not ${vk} here (${kk}): loading it again`);
+         if (!(0, zb.G)() && ("compile" === yh || "instantiate" === yh) && (0, zb.C)()) {
+           const hh = (0, zb.d)();
+           console.warn(`${xn} the wasm client did not ${yh} here (${hh}): loading it again`);
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8429-L8432` → after: `L8153-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8153-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8153-L8156) · [Before (L8429-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8429-L8432)

```diff
-             sleep: kk => (0, wC.c)(kk),
-             outOfMemory: () => (0, iX.e)((0, Ee.h)()),
-             retryable: Ee.H,
-             stepDownMemory: () => "instantiate" !== (0, Ee.l)() || !BK() || (0, oS.o)() ? "none" : "halve" === (0, oS.n)() ? "halved" : "spent",
+             sleep: hh => (0, OB.e)(hh),
+             outOfMemory: () => (0, vx.c)((0, zb.j)()),
+             retryable: zb.C,
+             stepDownMemory: () => "instantiate" !== (0, zb.l)() || !MH() || (0, VV.v)() ? "none" : "halve" === (0, VV.r)() ? "halved" : "spent",
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8439` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8163) · [Before (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8439)

```diff
-           } = ek, Sk = Xk ? kk : (0, Ee.e)();
+           } = bh, Vh = xh ? hh : (0, zb.d)();
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8451-L8452` → after: `L8175-L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8175-L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8175-L8176) · [Before (L8451-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8451-L8452)

```diff
-         if (!(0, Ee.J)()) {
-           (0, Ee.I)() && "compile" !== vk && "instantiate" !== vk && Hk.g.setItem(iV, !0);
+         if (!(0, zb.G)()) {
+           (0, zb.F)() && "compile" !== yh && "instantiate" !== yh && Gh.g.setItem(Vn, !0);
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8454-L8456` → after: `L8178-L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8178-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8178-L8180) · [Before (L8454-L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8454-L8456)

```diff
-           if (Dk("instantiate" === kk || null === kk ? `instantiate_${jk((0,Ee.h)())}` : kk), "call" === kk) NQ({
-             site: zX.s,
-             error: (0, Ee.h)(),
+           if (qh("instantiate" === hh || null === hh ? `instantiate_${Nh((0,zb.j)())}` : hh), "call" === hh) Mt({
+             site: Fx.t,
+             error: (0, zb.j)(),
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8460` → after: `L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8184) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8460)

```diff
-             const ek = null !== kk && void 0 !== kk ? kk : "instantiate",
+             const bh = null !== hh && void 0 !== hh ? hh : "instantiate",
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8462` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8186) · [Before (L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8462)

```diff
-                 (0, GS.showUnsupported)((0, ne.t)(ek), ji.e[ek], (0, Ee.e)())
+                 (0, ZV.showUnsupported)((0, Qb.m)(bh), JZ.h[bh], (0, zb.d)())
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8464` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8188) · [Before (L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8464)

```diff
-               Xk = "compile" === vk || "instantiate" === vk ? vk : kk;
+               xh = "compile" === yh || "instantiate" === yh ? yh : hh;
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8466-L8470` → after: `L8190-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8190-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8190-L8194) · [Before (L8466-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8466-L8470)

```diff
-               const kk = Ik || (0, iX.e)((0, Ee.h)());
-               if (Uu && (kk && BK() ? !Wk && "spent" !== (0, oS.n)(Date.now(), !0) : (0, ge.i)())) {
-                 const ek = (0, Ee.e)();
-                 return (0, GS.reportLoadReload)((0, ne.t)(Xk), ji.e[Xk], ek), NK(`the wasm client ${kk?"ran out of memory to":"did not"} ${Xk} here (${ek})`), null
-               }(0, GS.showUnsupported)(kk ? "memory" : (0, ne.t)(Xk), ji.e[Xk], (0, Ee.e)())
+               const hh = Dh || (0, vx.c)((0, zb.j)());
+               if (lT && (hh && MH() ? !eh && "spent" !== (0, VV.r)(Date.now(), !0) : (0, Ub.i)())) {
+                 const bh = (0, zb.d)();
+                 return (0, ZV.reportLoadReload)((0, Qb.m)(xh), JZ.h[xh], bh), AH(`the wasm client ${hh?"ran out of memory to":"did not"} ${xh} here (${bh})`), null
+               }(0, ZV.showUnsupported)(hh ? "memory" : (0, Qb.m)(xh), JZ.h[xh], (0, zb.d)())
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8472` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8196) · [Before (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8472)

```diff
-               const kk = [Rk.url().href, me.e.url().href];
+               const hh = [Ch.url().href, Pb.f.url().href];
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8475` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8199) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8475)

```diff
-                 error: (0, Ee.e)(),
+                 error: (0, zb.d)(),
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8484` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8208) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8484)

```diff
-         0 === ju && (0, Ie.M)(Rk.url()) && (0, GS.reportUnstreamedCoreLoad)();
+         0 === NT && (0, Db.R)(Ch.url()) && (0, ZV.reportUnstreamedCoreLoad)();
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8491` → after: `L8215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8215) · [Before (L8491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8491)

```diff
-             wasm: Ok.eu()
+             wasm: rh.nT()
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8494-L8498` → after: `L8218-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8218-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8218-L8222) · [Before (L8494-L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8494-L8498)

```diff
-             eK: kk
-           } = Rk.bindings, ek = kk.zN();
-           if (ek !== oX.X) return Dk("core_other"), NQ({
-             site: zX.c,
-             error: `core ABI ${ek}, page ABI ${oX.X}`,
+             YH: hh
+           } = Ch.bindings, bh = hh.WU();
+           if (bh !== Vx.M) return qh("core_other"), Mt({
+             site: Fx.e,
+             error: `core ABI ${bh}, page ABI ${Vx.M}`,
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8501` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8225) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501)

```diff
-           const [Ck, Xk] = (0, oX.cf)();
+           const [Bh, xh] = (0, Vx.Be)();
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8504-L8505` → after: `L8228-L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8228-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8228-L8229) · [Before (L8504-L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8504-L8505)

```diff
-           return Dk(`core_${jk(Fe)}`), NQ({
-             site: zX.c,
+           return qh(`core_${Nh(Eb)}`), Mt({
+             site: Fx.e,
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8511` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8235) · [Before (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8511)

```diff
-         const Bk = new zX.g(gk, Ee.p, {
+         const Mh = new Fx.g(Uh, zb.m, {
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8516-L8517` → after: `L8240-L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8240-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8240-L8241) · [Before (L8516-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8516-L8517)

```diff
-                 if ("webgpu" !== ek || (0, xw.g)()) return !1;
-                 const Sk = (0, cX.Zb)(kk.site, kk.error);
+                 if ("webgpu" !== bh || (0, fv.d)()) return !1;
+                 const Vh = (0, Kx.Nb)(hh.site, hh.error);
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8519-L8520` → after: `L8243-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8243-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8243-L8244) · [Before (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8519-L8520)

```diff
-                 if (null !== (0, cX.Nb)(Sk, Xk, (0, UX.b)(kk.error))) return (0, GS.countRenderLost)(Sk, kk.error, fd), !1;
-                 return KC.A.reloaded(null, !1), (0, GS.reportRenderReload)("webgpu", "start_failed" === Sk ? 0 : 1, Ck, {
+                 if (null !== (0, Kx.yb)(Vh, xh, (0, lx.b)(hh.error))) return (0, ZV.countRenderLost)(Vh, hh.error, pW), !1;
+                 return TB.I.reloaded(null, !1), (0, ZV.reportRenderReload)("webgpu", "start_failed" === Vh ? 0 : 1, Bh, {
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8539-L8541` → after: `L8263-L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8263-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8263-L8265) · [Before (L8539-L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8539-L8541)

```diff
-                 return ek === oX.bb.RenderDeviceLost
-               })) && ((0, xw.D)(), (0, QC.f)(), (0, ve.m)((0, KC.g)((0, dC.h)())), cu.deviceLost(), Tk = Zd.lossContext(wJ(Qk), performance.now()), Zd.lost(performance.now()), "webgpu" === Qk)) {
-               const kk = (0, UX.f)(bd);
+                 return bh === Vx.X.RenderDeviceLost
+               })) && ((0, fv.A)(), (0, HB.g)(), (0, yb.m)((0, TB.n)((0, oB.e)())), KT.deviceLost(), kh = dW.lossContext(vf(Hh), performance.now()), dW.lost(performance.now()), "webgpu" === Hh)) {
+               const hh = (0, lx.d)(JW);
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8548` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8272) · [Before (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8548)

```diff
-                   visibilityChangedAtMs: (0, dC.f)(),
+                   visibilityChangedAtMs: (0, oB.d)(),
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8550` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8274) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550)

```diff
-                   animationFrameAtMs: Number.isFinite(qY) ? qY : null
+                   animationFrameAtMs: Number.isFinite(So) ? So : null
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8552` → after: `L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8276) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8552)

```diff
-               }, KC.A.lost(), wk = pC.b.lost(EV, null === kk || void 0 === kk ? void 0 : kk.message) ? pC.b.restored : 0, Sk = wk > 0 ? `hiddenRestore${wk}` : void 0
+               }, TB.I.lost(), Oh = YB.b.lost(zn, null === hh || void 0 === hh ? void 0 : hh.message) ? YB.b.restored : 0, Vh = Oh > 0 ? `hiddenRestore${Oh}` : void 0
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8558` → after: `L8282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8282) · [Before (L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8558)

```diff
-                 return kk === oX.bb.EnvUnknownSky ? (0, GS.unknownSkyWords)(Be.c.get("skyBox")) : kk === oX.bb.RenderDeviceLost ? (0, GS.deviceLossWords)(ek, fd.boundAtMs, performance.now(), wk, (0, ve.i)()) : kk === oX.bb.PresentationStateFull ? (0, ew.h)(ek) : (0, IC.v)(null == … [truncated]
+                 return hh === Vx.X.EnvUnknownSky ? (0, ZV.unknownSkyWords)(Mb.c.get("skyBox")) : hh === Vx.X.RenderDeviceLost ? (0, ZV.deviceLossWords)(bh, pW.boundAtMs, performance.now(), Oh, (0, yb.j)()) : hh === Vx.X.PresentationStateFull ? (0, uO.e)(bh) : (0, DB.D)(null === ( … [truncated]
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8565` → after: `L8289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8289) · [Before (L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8565)

```diff
-               return ek === oX.bb.EnvUnknownSky
+               return bh === Vx.X.EnvUnknownSky
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8573` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8297) · [Before (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8573)

```diff
-             kk.kind === oX.sb.SkyImages ? null === (ek = dY) || void 0 === ek || ek.onEvent(kk.payload) : kk.kind === oX.sb.EnvLighting && (uY = 1 === kk.payload[0])
+             hh.kind === Vx.lb.SkyImages ? null === (bh = oo) || void 0 === bh || bh.onEvent(hh.payload) : hh.kind === Vx.lb.EnvLighting && (Wo = 1 === hh.payload[0])
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8595` → after: `L8319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8319) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8595)

```diff
-                   !1 !== ek || kk.isStopped ? !0 === ek && console.info(`${wV} terrain textures handed over again after the renderer lost them`) : console.warn(`${wV} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== bh || hh.isStopped ? !0 === bh && console.info(`${xn} terrain textures handed over again after the renderer lost them`) : console.warn(`${xn} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8619` → after: `L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8343) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8619)

```diff
-           Bk.setAntiCheatProbes(FG(Ee.p, kk.checks)), kk.watchHeld(eV.CoreFrame, (() => Bk.frame)), kk.watchHeld(eV.GlueFrame, (() => gk.frame));
+           Mh.setAntiCheatProbes(rR(zb.m, hh.checks)), hh.watchHeld(AR.CoreFrame, (() => Mh.frame)), hh.watchHeld(AR.GlueFrame, (() => Uh.frame));
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8623-L8625` → after: `L8347-L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8347-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8347-L8349) · [Before (L8623-L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8623-L8625)

```diff
-             Ck.pd(kk.pd());
-             const Sk = (0, RT.eb)((() => {
-               Ck.pd(kk.pd())
+             Bh.pW(hh.pW());
+             const Vh = (0, lO.bb)((() => {
+               Bh.pW(hh.pW())
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8627` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8351) · [Before (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8627)

```diff
-             let Tk = 6 * (0, RT.W)() | 0;
+             let kh = 6 * (0, lO.V)() | 0;
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8631` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8355) · [Before (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8631)

```diff
-             (0, KG.e)(wk);
+             (0, RR.h)(Oh);
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8636` → after: `L8360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8360) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8636)

```diff
-             return (0, uG.g)(ik), {
+             return (0, ZR.f)(vh), {
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8643` → after: `L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8367) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8643)

```diff
-                 Ck.value(oX.y.ProbeUsedProp, kk.usedProp()), 0 !== Xk && Ck.setFlags(Xk)
+                 Bh.value(Vx.w.ProbeUsedProp, hh.usedProp()), 0 !== xh && Bh.setFlags(xh)
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8646` → after: `L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8370) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8646)

```diff
-                 (0, RT.fb)(Sk), (0, KG.d)(wk), (0, uG.e)(ik)
+                 (0, lO.db)(Vh), (0, RR.f)(Oh), (0, ZR.d)(vh)
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8652` → after: `L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8376) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8652)

```diff
-               Xk = Bk.rings.input.writeRecord(oX.Wb.AntiCheat, kk, ek, Ck, 0)
+               xh = Mh.rings.input.writeRecord(Vx.Kb.AntiCheat, hh, bh, Bh, 0)
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8657` → after: `L8381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8381) · [Before (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8657)

```diff
-         pV = (kk, ek, Ck) => Bk.rings.cmd.writeCmd(kk, ek, Ck), nV = kk => Bk.rings.cmd.growForCmd(kk), EY = !1, kQ(), (0, ee.r)(Bk, {
+         Yn = (hh, bh, Bh) => Mh.rings.cmd.writeCmd(hh, bh, Bh), Qn = hh => Mh.rings.cmd.growForCmd(hh), Do = !1, uH(), (0, hb.w)(Mh, {
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8659` → after: `L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8383) · [Before (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8659)

```diff
-           memory: Ee.p,
+           memory: zb.m,
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8684` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8408) · [Before (L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8684)

```diff
-             return null !== (null !== (ek = null === (Ck = eQ()) || void 0 === Ck ? void 0 : Ck.modelUrl(kk)) && void 0 !== ek ? ek : null)
+             return null !== (null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null)
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8692` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8416) · [Before (L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8692)

```diff
-         }), (0, HC.I)({
+         }), (0, GB.z)({
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8703` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8427) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8703)

```diff
-             (0, pe.c)()
+             (0, Yb.d)()
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8709` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8433) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8709)

```diff
-         }), iY = (0, HC.w)((() => {
+         }), vo = (0, GB.r)((() => {
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8711-L8712` → after: `L8435-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8435-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8435-L8436) · [Before (L8711-L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8711-L8712)

```diff
-           const ek = (0, ee.f)();
-           null === (kk = (0, ee.o)()) || void 0 === kk || kk.followCursorAim(!0 === (null === ek || void 0 === ek ? void 0 : ek.isSessionLive) ? ek : null)
+           const bh = (0, hb.h)();
+           null === (hh = (0, hb.q)()) || void 0 === hh || hh.followCursorAim(!0 === (null === bh || void 0 === bh ? void 0 : bh.isSessionLive) ? bh : null)
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8718-L8720` → after: `L8442-L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8442-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8442-L8444) · [Before (L8718-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8718-L8720)

```diff
-         const ke = (0, oS.i)(),
-           Ce = (0, oS.e)(Bk, ke);
-         oY = ke.basis, (0, qS.g)((0, KS.d)(null === Ce ? null : (0, SS.u)(Ce), (0, KS.j)())), SY = Ce;
+         const uh = (0, VV.j)(),
+           bb = (0, VV.g)(Mh, uh);
+         Vo = uh.basis, (0, IV.g)((0, TV.c)(null === bb ? null : (0, xV.r)(bb), (0, TV.h)())), xo = bb;
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8725` → after: `L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8449) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8725)

```diff
-         const we = new ET.c(Xe, (() => gk.fK()), (kk => {
+         const Ob = new qO.b(Bb, (() => Uh.uH()), (hh => {
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8728` → after: `L8452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8452) · [Before (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8728)

```diff
-         CY = we, XY = we, (0, JS.j)(YJ), null !== Ce && we.setCeiling(Math.min((0, ET.j)(Ce), Se, (0, oS.l)()));
+         bo = Ob, Bo = Ob, (0, tV.h)(of), null !== bb && Ob.setCeiling(Math.min((0, qO.k)(bb), xb, (0, VV.n)()));
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8732` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8456) · [Before (L8732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8732)

```diff
-             return null !== ek && (null === SY || ek < SY) && (SY = ek, (0, qS.g)((0, KS.d)((0, SS.u)(ek), (0, KS.j)()))), ek
+             return null !== bh && (null === xo || bh < xo) && (xo = bh, (0, IV.g)((0, TV.c)((0, xV.r)(bh), (0, TV.h)()))), bh
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8734` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8458) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8734)

```diff
-             1 === ek ? (0, GS.reportMemoryShed)(kk, Ck, DV) : console.warn(`${wV} wasm memory: shed again (${kk}): shed ${ek}`, Ck.wasmMemoryShed)
+             1 === bh ? (0, ZV.reportMemoryShed)(hh, Bh, qn) : console.warn(`${xn} wasm memory: shed again (${hh}): shed ${bh}`, Bh.wasmMemoryShed)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8736-L8738` → after: `L8460-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8460-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8460-L8462) · [Before (L8736-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8736-L8738)

```diff
-           const kk = (0, cX.ub)(Ok),
-             ek = new Ti.d(Te, {
-               storedChunks: () => gk.vN(),
+           const hh = (0, Kx.bb)(rh),
+             bh = new xZ.c(kb, {
+               storedChunks: () => Uh.YM(),
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8741-L8742` → after: `L8465-L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8465-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8465-L8466) · [Before (L8741-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8741-L8742)

```diff
-                 (0, Pw.c)(kk);
-                 const Ck = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.lN()) && void 0 !== ek ? ek : 0;
+                 (0, tv.e)(hh);
+                 const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.Fy()) && void 0 !== bh ? bh : 0;
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8745` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8469) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8745)

```diff
-                   null !== Xk && (0, Jk.E)(Xk)
+                   null !== xh && (0, th.G)(xh)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8748-L8749` → after: `L8472-L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8472-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8472-L8473) · [Before (L8748-L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8748-L8749)

```diff
-               jsHeapBytes: Ti.l,
-               jsHeapFloorBytes: (0, Ti.j)((0, AS.b)())
+               jsHeapBytes: xZ.h,
+               jsHeapFloorBytes: (0, xZ.f)((0, mV.b)())
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8751` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8475) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8751)

```diff
-           we.setFootprint(ek), (0, Sw.h)({
+           Ob.setFootprint(bh), (0, Bv.j)({
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8754` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8478) · [Before (L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8754)

```diff
-               return null !== (kk = null === (Ck = ek.last()) || void 0 === Ck ? void 0 : Ck.totalBytes) && void 0 !== kk ? kk : null
+               return null !== (hh = null === (Bh = bh.last()) || void 0 === Bh ? void 0 : Bh.totalBytes) && void 0 !== hh ? hh : null
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8757` → after: `L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8481) · [Before (L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8757)

```diff
-           }), (0, yS.i)("wasm", we, OQ)
+           }), (0, wV.m)("wasm", Ob, Ut)
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8760-L8762` → after: `L8484-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8484-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8484-L8486) · [Before (L8760-L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8760-L8762)

```diff
-         const [ie, Ge] = (0, dS.f)(), Ve = (0, Sw.b)();
-         gd = (0, KS.l)((kk => {
-           const ek = (0, KS.r)(kk, (0, KS.j)());
+         const [vb, Zb] = (0, oV.f)(), Rb = (0, Bv.e)();
+         UW = (0, TV.i)((hh => {
+           const bh = (0, TV.m)(hh, (0, TV.h)());
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8764` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8488) · [Before (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8764)

```diff
-           const Ck = (0, Xw.k)(ek, Ve.distanceCeiling());
+           const Bh = (0, bv.f)(bh, Rb.distanceCeiling());
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8769-L8774` → after: `L8493-L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8493-L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8493-L8498) · [Before (L8769-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8769-L8774)

```diff
-         }), Bk.setAmbientOcclusion(!0 !== Hk.f.getItem("disableAmbientOcclusion")), Bk.setPoseLod(!0 !== Hk.f.getItem(tk.bb)), Bk.setReleaseHiddenDayNight(function(kk, ek, Ck) {
-           return null !== Ck && void 0 !== Ck ? Ck : "ios" === kk || "rust_webgl1" === ek
-         }((0, PS.pageOperatingSystem)(), (0, xw.R)(), (0, Di.g)())), Bk.setDebugLog(oX.gb.Look, !0), Bk.setDebugLog(oX.gb.CameraSet, !0), (0, ii.startLookDebug)("wasm", {
-           look: () => Bk.takeDebugLog(oX.gb.Look),
-           cameraSets: () => Bk.takeDebugLog(oX.gb.CameraSet)
-         }), (0, BC.w)((() => Bk.takeDebugLog(oX.gb.Break))), (0, Yo.n)("remesh") && (Bk.setDebugLog(oX.gb.Remesh, !0), qi((() => Bk.takeDebugLog(oX.gb.Remesh))));
+         }), Mh.setAmbientOcclusion(!0 !== Gh.e.getItem("disableAmbientOcclusion")), Mh.setPoseLod(!0 !== Gh.e.getItem(jh.gb)), Mh.setReleaseHiddenDayNight(function(hh, bh, Bh) {
+           return null !== Bh && void 0 !== Bh ? Bh : "ios" === hh || "rust_webgl1" === bh
+         }((0, fV.pageOperatingSystem)(), (0, fv.K)(), (0, NZ.f)())), Mh.setDebugLog(Vx.ab.Look, !0), Mh.setDebugLog(Vx.ab.CameraSet, !0), (0, kZ.startLookDebug)("wasm", {
+           look: () => Mh.takeDebugLog(Vx.ab.Look),
+           cameraSets: () => Mh.takeDebugLog(Vx.ab.CameraSet)
+         }), (0, MB.A)((() => Mh.takeDebugLog(Vx.ab.Break))), (0, nk.m)("remesh") && (Mh.setDebugLog(Vx.ab.Remesh, !0), LZ((() => Mh.takeDebugLog(Vx.ab.Remesh))));
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8777-L8779` → after: `L8501-L8503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8501-L8503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501-L8503) · [Before (L8777-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8777-L8779)

```diff
-             Tk = kk => Hk.f.getItem(kk);
-           Sk.sync(Tk, ek), (0, PC.bb)();
-           const wk = (0, Gk.l)("customBindingsChanged", (() => {
+             kh = hh => Gh.e.getItem(hh);
+           Vh.sync(kh, bh), (0, fB.T)();
+           const Oh = (0, Zh.m)("customBindingsChanged", (() => {
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8782` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8506) · [Before (L8782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8782)

```diff
-           (0, DS.l)(ek);
+           (0, qV.n)(bh);
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8784` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8508) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8784)

```diff
-             Vk = (0, HC.w)((() => {
+             Rh = (0, GB.r)((() => {
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8786` → after: `L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8510) · [Before (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8786)

```diff
-               ik.size > 0 && (0, ES.n)() && !0 === (null === (kk = (0, ee.f)()) || void 0 === kk ? void 0 : kk.localPlayerAlive()) && Gk.k.Xd("usedKeyboard")
+               vh.size > 0 && (0, zV.r)() && !0 === (null === (hh = (0, hb.h)()) || void 0 === hh ? void 0 : hh.localPlayerAlive()) && Zh.i.OW("usedKeyboard")
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8788` → after: `L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8512) · [Before (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8788)

```diff
-             Yk = No.c.heldSizer((() => (0, vC.k)(kk))),
+             nh = Uk.d.heldSizer((() => (0, yB.p)(hh))),
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8790` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8514) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8790)

```diff
-               prevents: kk => Sk.prevents(kk) && !(0, ES.F)(),
+               prevents: hh => Vh.prevents(hh) && !(0, zV.H)(),
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8792` → after: `L8516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8516) · [Before (L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8792)

```diff
-                 Sk.moves(kk) && (ik.add(kk), (0, ES.n)() ? Gk.k.Xd("usedKeyboard") : zS.j && (0, Ke.j)(Ke.b.get("gameState")) && !(0, ES.u)() && Gk.k.Xd(Jk.eb))
+                 Vh.moves(hh) && (vh.add(hh), (0, zV.r)() ? Zh.i.OW("usedKeyboard") : FV.i && (0, Tb.i)(Tb.d.get("gameState")) && !(0, zV.u)() && Zh.i.OW(th.vb))
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8801` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525) · [Before (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8801)

```diff
-                 iT.l.measure(kk.getBoundingClientRect()), (0, Bo.s)()
+                 OO.j.measure(hh.getBoundingClientRect()), (0, Ak.y)()
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8805-L8806` → after: `L8529-L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8529-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8529-L8530) · [Before (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8805-L8806)

```diff
-                 const Ck = (0, vC.l)(kk, ek),
-                   Xk = No.c.onRelease(ek),
+                 const Bh = (0, yB.t)(hh, bh),
+                   xh = Uk.d.onRelease(bh),
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8814` → after: `L8538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8538) · [Before (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8814)

```diff
-                 iT.l.measure(kk.getBoundingClientRect())
+                 OO.j.measure(hh.getBoundingClientRect())
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8817-L8818` → after: `L8541-L8542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8541-L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8541-L8542) · [Before (L8817-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8817-L8818)

```diff
-               touchUiShown: () => Ke.b.get("isTouchScreen"),
-               ctrlCombosAreGames: ES.n,
+               touchUiShown: () => Tb.d.get("isTouchScreen"),
+               ctrlCombosAreGames: zV.r,
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8824` → after: `L8548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8548) · [Before (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8824)

```diff
-             uk = (0, OX.c)(ek);
+             Wh = (0, rx.b)(bh);
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8826` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550) · [Before (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8826)

```diff
-             wk(), Vk(), (0, DS.l)(null), uk(), dk()
+             Oh(), Rh(), (0, qV.n)(null), Wh(), oh()
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8831` → after: `L8555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555) · [Before (L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8831)

```diff
-           })), !LY && (0, KT.c)(kk, Sk) && (0, KT.b)((() => {
+           })), !so && (0, WO.e)(hh, Vh) && (0, WO.d)((() => {
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8842-L8843` → after: `L8566-L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8566-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8566-L8567) · [Before (L8842-L8843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8842-L8843)

```diff
-         bu = (0, Ee.P)((() => {
-           "call" === (0, Ee.l)() && Bk.crash(zX.s, (0, Ee.h)())
+         JT = (0, zb.J)((() => {
+           "call" === (0, zb.l)() && Mh.crash(Fx.t, (0, zb.j)())
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8857` → after: `L8581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8581) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8857)

```diff
-               const ek = (0, ee.o)();
+               const bh = (0, hb.q)();
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8887-L8888` → after: `L8611-L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8611-L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8611-L8612) · [Before (L8887-L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8887-L8888)

```diff
-                   site: zX.E,
-                   error: new Error(`a world-gen worker's load failed (${kk}): ${Tk}`),
+                   site: Fx.D,
+                   error: new Error(`a world-gen worker's load failed (${hh}): ${kh}`),
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8903-L8904` → after: `L8627-L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8627-L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8627-L8628) · [Before (L8903-L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8903-L8904)

```diff
-                     build: (0, xT.k)(),
-                     ageMs: (0, QS.E)()
+                     build: (0, fO.i)(),
+                     ageMs: (0, HV.H)()
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8914` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8638) · [Before (L8914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8914)

```diff
-               (0, GS.reportWorkerStartTimeout)(zX.E, kk, DV)
+               (0, ZV.reportWorkerStartTimeout)(Fx.D, hh, qn)
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8929` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8653) · [Before (L8929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8929)

```diff
-                 kk.rings.worker.writeWorkerRecord(Ck, Xk, Sk, 0, Tk, wk) || kk.crash(zX.E, `a world-gen record of kind ${Xk} did not fit the worker-in ring`)
+                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, 0, kh, Oh) || hh.crash(Fx.D, `a world-gen record of kind ${xh} did not fit the worker-in ring`)
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8939` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8663) · [Before (L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8939)

```diff
-               }, ek] = await Promise.all([Ck.e(59).then((() => Ck(56230))), Promise.resolve().then((() => Ck(116))).then((kk => {
+               }, bh] = await Promise.all([Bh.e(59).then((() => Bh(56109))), Promise.resolve().then((() => Bh(87))).then((hh => {
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8947` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8671) · [Before (L8947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8947)

```diff
-                 count: (0, GC.c)(ek),
+                 count: (0, ZB.e)(bh),
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8952-L8953` → after: `L8676-L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8676-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676-L8677) · [Before (L8952-L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8952-L8953)

```diff
-               (0, Bo.r)(), KJ(kk, (() => {
-                 kk.rings.worker.writeWorkerRecord(Ck, Xk, Sk, Tk, wk, ik) || kk.crash(zX.o, `a meshing record of kind ${Xk} did not fit the worker-in ring`)
+               (0, Ak.x)(), Hf(hh, (() => {
+                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, kh, Oh, vh) || hh.crash(Fx.p, `a meshing record of kind ${xh} did not fit the worker-in ring`)
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8957` → after: `L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8681) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8957)

```diff
-               (0, GS.reportWorkerLost)(zX.o, kk, DV)
+               (0, ZV.reportWorkerLost)(Fx.p, hh, qn)
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8963` → after: `L8687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8687) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8963)

```diff
-               (0, GS.reportWorkerStartTimeout)(zX.o, kk, DV)
+               (0, ZV.reportWorkerStartTimeout)(Fx.p, hh, qn)
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8975` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699) · [Before (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8975)

```diff
-                 kk.crash(zX.o, void 0 === Ck ? ek : new Error(ek, {
+                 hh.crash(Fx.p, void 0 === Bh ? bh : new Error(bh, {
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8980` → after: `L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8704) · [Before (L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8980)

```diff
-                 site: zX.o,
+                 site: Fx.p,
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8986` → after: `L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8710) · [Before (L8986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8986)

```diff
-         const Pe = (0, Cw.u)(oC.clientSideServerUrls.staticUrl, {
+         const fb = (0, hv.s)(VB.clientSideServerUrls.staticUrl, {
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8997` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8721) · [Before (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8997)

```diff
-               return null !== (ek = null === (Ck = eQ()) || void 0 === Ck ? void 0 : Ck.modelUrl(kk)) && void 0 !== ek ? ek : null
+               return null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9003` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8727) · [Before (L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9003)

```diff
-               return null !== (Xk = null === (Sk = ek()) || void 0 === Sk ? void 0 : Sk.drawnUrl(Ck)) && void 0 !== Xk ? Xk : kk.url(Ck)
+               return null !== (xh = null === (Vh = bh()) || void 0 === Vh ? void 0 : Vh.drawnUrl(Bh)) && void 0 !== xh ? xh : hh.url(Bh)
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9005` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8729) · [Before (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9005)

```diff
-             return (0, FT.p)((0, IT.m)(Xk), Ck)
+             return (0, MO.n)((0, cO.n)(xh), Bh)
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9008-L9009` → after: `L8732-L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8732-L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8732-L8733) · [Before (L9008-L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9008-L9009)

```diff
-           Ae = new IT.h(xe, (kk => {
-             console.warn(`${wV} image ${kk.key.kind}:${kk.key.index}:${kk.key.word} failed`, kk.error)
+           mb = new cO.f(Xb, (hh => {
+             console.warn(`${xn} image ${hh.key.kind}:${hh.key.index}:${hh.key.word} failed`, hh.error)
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9014` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8738) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9014)

```diff
-           void 0 === ek ? console.warn(`${wV} ${kk}`) : XQ(kk, ek)
+           void 0 === bh ? console.warn(`${xn} ${hh}`) : Bt(hh, bh)
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9016` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8740) · [Before (L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9016)

```diff
-         const ye = new BT.j(Pe, function(kk, ek) {
+         const wb = new AO.i(fb, function(hh, bh) {
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9039` → after: `L8763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8763) · [Before (L9039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9039)

```diff
-             ik = Ck.e(61).then((() => Ck(56235))).then((kk => {
+             vh = Bh.e(61).then((() => Bh(56115))).then((hh => {
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9052-L9053` → after: `L8776-L8777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8776-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8776-L8777) · [Before (L9052-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9052-L9053)

```diff
-             return null !== (Xk = null === Ck || void 0 === Ck ? void 0 : Ck.build(kk, ek)) && void 0 !== Xk ? Xk : (0, ow.v)(kk, "the model workers did not load")
-           })).then((kk => null !== Tk && (0, ow.l)(kk) ? Tk.then((() => kk)) : kk))
+             return null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.build(hh, bh)) && void 0 !== xh ? xh : (0, xv.t)(hh, "the model workers did not load")
+           })).then((hh => null !== kh && (0, xv.j)(hh) ? kh.then((() => hh)) : hh))
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9071` → after: `L8795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8795) · [Before (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9071)

```diff
-             console.warn(`${wV} the texture pack's model file ${kk} failed: the shipped one loads`, ek)
+             console.warn(`${xn} the texture pack's model file ${hh} failed: the shipped one loads`, bh)
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9075` → after: `L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8799) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9075)

```diff
-         const Ue = new vT.e(Bk);
+         const lb = new GO.h(Mh);
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9084` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9084)

```diff
-             site: zX.D,
+             site: Fx.A,
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9091` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8815) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9091)

```diff
-           null !== kk && (kk || Bk.isStopped || console.warn(`${wV} the core refused the terrain textures: terrain draws untextured`), RY(Bk))
+           null !== hh && (hh || Mh.isStopped || console.warn(`${xn} the core refused the terrain textures: terrain draws untextured`), io(Mh))
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9094` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9094)

```diff
-           console.warn(`${wV} ${kk}`, ...void 0 === ek ? [] : [ek])
+           console.warn(`${xn} ${hh}`, ...void 0 === bh ? [] : [bh])
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9108` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8832) · [Before (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9108)

```diff
-             null !== Vk && Promise.all([Ck.e(300), Ck.e(64)]).then((() => Ck(56188))).then((Ck => {
+             null !== Rh && Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56078))).then((Bh => {
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9125-L9126` → after: `L8849-L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8849-L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8849-L8850) · [Before (L9125-L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9125-L9126)

```diff
-                   }(Kk.assets))), (0, NT.i)(Kk.files()), Tk.refresh().then((kk => {
-                     null !== kk && console.info(`${wV} texture pack models: ${kk.resent} of ${kk.delivered} files written again, ${kk.refetched} refetched`)
+                   }(Th.assets))), (0, UO.n)(Th.files()), kh.refresh().then((hh => {
+                     null !== hh && console.info(`${xn} texture pack models: ${hh.resent} of ${hh.delivered} files written again, ${hh.refetched} refetched`)
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9135` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8859) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9135)

```diff
-                     const Xk = null === kk.gameSource && (0, VS.g)(kk.pack);
+                     const xh = null === hh.gameSource && (0, RV.h)(hh.pack);
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9137` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8861) · [Before (L9137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9137)

```diff
-                     const Sk = (0, iS.i)(ek.error),
+                     const Vh = (0, vV.j)(bh.error),
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9139` → after: `L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8863) · [Before (L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9139)

```diff
-                     Gk.k.Xd(iS.d, {
+                     Zh.i.OW(vV.c, {
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9147` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8871) · [Before (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9147)

```diff
-                       ek && kk && console.info(`${wV} the texture pack's animations are in (${Object.keys(kk).length} files)`)
+                       bh && hh && console.info(`${xn} the texture pack's animations are in (${Object.keys(hh).length} files)`)
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9155` → after: `L8879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8879) · [Before (L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9155)

```diff
-                 maxTextureSize: () => Promise.resolve((0, cX.$b)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, Kx.Sb)(document.createElement("canvas")))
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9159` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8883) · [Before (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9159)

```diff
-               console.warn(`${wV} the texture pack's terrain didn't load: the built atlas stays`, kk)
+               console.warn(`${xn} the texture pack's terrain didn't load: the built atlas stays`, hh)
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9168` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8892) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9168)

```diff
-               Bk.setTextureLayers(kk) || Bk.isStopped || (console.warn(`${wV} the core refused the texture names: textured Boxes draw textureNotFound`), le())
+               Mh.setTextureLayers(hh) || Mh.isStopped || (console.warn(`${xn} the core refused the texture names: textured Boxes draw textureNotFound`), ib())
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9176` → after: `L8900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8900) · [Before (L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9176)

```diff
-                 console.warn(`${wV} the texture names didn't load, so textured Boxes draw textureNotFound`, ek), le()
+                 console.warn(`${xn} the texture names didn't load, so textured Boxes draw textureNotFound`, bh), ib()
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9186-L9187` → after: `L8910-L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8910-L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8910-L8911) · [Before (L9186-L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9186-L9187)

```diff
-             const ik = (0, cX.ub)(Ck);
-             if (null === ik) return kk.crash(GV, new Error(`this ${Xk} build has no openRenderer`)), !1;
+             const vh = (0, Kx.bb)(Bh);
+             if (null === vh) return hh.crash(kn, new Error(`this ${xh} build has no openRenderer`)), !1;
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9189` → after: `L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8913) · [Before (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9189)

```diff
-             bd = ik, (0, cC.d)(ik);
+             JW = vh, (0, KB.e)(vh);
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9192-L9193` → after: `L8916-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8916-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8916-L8917) · [Before (L9192-L9193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9192-L9193)

```diff
-               const wk = null !== (Vk = null === (Yk = bV) || void 0 === Yk ? void 0 : Yk.pagePreviews()) && void 0 !== Vk ? Vk : null,
-                 Kk = null !== (dk = null === (uk = bV) || void 0 === uk ? void 0 : uk.previewModule(Ck)) && void 0 !== dk ? dk : null;
+               const Oh = null !== (Rh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Rh ? Rh : null,
+                 Th = null !== (oh = null === (Wh = Jn) || void 0 === Wh ? void 0 : Wh.previewModule(Bh)) && void 0 !== oh ? oh : null;
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9195-L9197` → after: `L8919-L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8919-L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8919-L8921) · [Before (L9195-L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9195-L9197)

```diff
-                 null === wk || void 0 === wk || wk.endSession(!1), Gk = (0, vC.e)().sampleCount, await (0, cX.m)(ek, ik, Tk, FK, Gk, await Sk), uC.b.noteOpened();
-                 const kk = (0, cX.D)(Ck);
-                 null === kk && console.warn(`${wV} this ${Xk} build has no image registry: sky and model images won't show`), (0, HT.e)(kk)
+                 null === Oh || void 0 === Oh || Oh.endSession(!1), Zh = (0, yB.f)().sampleCount, await (0, Kx.g)(bh, vh, kh, EH, Zh, await Vh), WB.e.noteOpened();
+                 const hh = (0, Kx.x)(Bh);
+                 null === hh && console.warn(`${xn} this ${xh} build has no image registry: sky and model images won't show`), (0, eO.i)(hh)
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9199-L9200` → after: `L8923-L8924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8923-L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8923-L8924) · [Before (L9199-L9200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9199-L9200)

```diff
-                 (0, xw.g)() && await (0, ue.m)();
-                 const Ck = (0, xw.V)();
+                 (0, fv.d)() && await (0, Wb.g)();
+                 const Bh = (0, fv.N)();
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9202-L9203` → after: `L8926-L8927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8926-L8927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8926-L8927) · [Before (L9202-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9202-L9203)

```diff
-                   const ek = (0, UX.l)(ik),
-                     Xk = `${Ck.why}${void 0===ek?"":` (${ek.message})`}`;
+                   const bh = (0, lx.k)(vh),
+                     xh = `${Bh.why}${void 0===bh?"":` (${bh.message})`}`;
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9206` → after: `L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8930) · [Before (L9206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9206)

```diff
-                 Gk = await wk.bindSession(Kk, ek, (async kk => (0, cX.Q)(ik, GV, Tk, kk, FK, await Sk)))
+                 Zh = await Oh.bindSession(Th, bh, (async hh => (0, Kx.G)(vh, kn, kh, hh, EH, await Vh)))
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9209` → after: `L8933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8933) · [Before (L9209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9209)

```diff
-               return (0, yX.i)(Fe) && !(0, xw.g)() && (0, GS.noteGlOpenFailure)("webgl1" === Xk ? "webgl" : "webgl2", (0, vC.e)().sampleCount > 1),
+               return (0, wx.k)(Eb) && !(0, fv.d)() && (0, ZV.noteGlOpenFailure)("webgl1" === xh ? "webgl" : "webgl2", (0, yB.f)().sampleCount > 1),
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9211-L9214` → after: `L8935-L8938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8935-L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8935-L8938) · [Before (L9211-L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9211-L9214)

```diff
-                   if (!Uu || !(0, yX.m)(kk) || (0, xw.g)()) return !1;
-                   if (!(0, ge.i)()) return ge.q && (kk.message += OK), !1;
-                   (0, ge.t)(), (0, yX.i)(kk) && (0, AX.f)();
-                   return (0, GS.reportGlOpenReload)(kk.message), gK(), NK(`the renderer couldn't open (${kk.message})`), !0
+                   if (!lT || !(0, wx.o)(hh) || (0, fv.d)()) return !1;
+                   if (!(0, Ub.i)()) return Ub.r && (hh.message += rH), !1;
+                   (0, Ub.v)(), (0, wx.k)(hh) && (0, mx.i)();
+                   return (0, ZV.reportGlOpenReload)(hh.message), UH(), AH(`the renderer couldn't open (${hh.message})`), !0
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9229` → after: `L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8953) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9229)

```diff
-                   return null !== (kk = Sk.call(Ck)) && void 0 !== kk ? kk : null
+                   return null !== (hh = Vh.call(Bh)) && void 0 !== hh ? hh : null
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9233` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8957) · [Before (L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9233)

```diff
-             })(ek, Gk), Ed = Gk, (0, Dw.g)(Gk), pd = !0;
+             })(bh, Zh), zW = Zh, (0, Fv.h)(Zh), QW = !0;
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9235` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8959) · [Before (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9235)

```diff
-             return fd.boundAtMs = null !== (wk = (0, xw.W)()) && void 0 !== wk ? wk : Kk, bY = Kk, fd.indirectHangs = (0, xw.H)(), fd.restoresSkipped = (0, xw.$)(), console.info(`${wV} ${Xk} renderer bound at ${Math.round(Kk)} ms`), !kk.isStopped
+             return pW.boundAtMs = null !== (Oh = (0, fv.R)()) && void 0 !== Oh ? Oh : Th, ao = Th, pW.indirectHangs = (0, fv.B)(), pW.restoresSkipped = (0, fv.Y)(), console.info(`${xn} ${xh} renderer bound at ${Math.round(Th)} ms`), !hh.isStopped
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9237` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8961) · [Before (L9237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9237)

```diff
-         xY = "webgl" === Qk ? (0, mw.h)(Ok) : null;
+         Xo = "webgl" === Hh ? (0, Gv.f)(rh) : null;
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9239` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8963) · [Before (L9239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9239)

```diff
-         null !== Ze && (0, Ow.k)((() => Ze.vx()));
+         null !== pb && (0, yv.k)((() => pb.Jm()));
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9241` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965) · [Before (L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9241)

```diff
-           console.warn(`${wV} WebGL2's ${Ak} look did not load: a join asks again`, kk)
+           console.warn(`${xn} WebGL2's ${mh} look did not load: a join asks again`, hh)
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9244-L9245` → after: `L8968-L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8968-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8968-L8969) · [Before (L9244-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9244-L9245)

```diff
-           runMid: kk => Zu || LY ? oX.pc.Refused : Bk.renderMid(kk),
-           midRefusal: kk => Zu || LY ? nY : Bk.midRefusal(kk),
+           runMid: hh => pT || so ? Vx.bc.Refused : Mh.renderMid(hh),
+           midRefusal: hh => pT || so ? Lo : Mh.midRefusal(hh),
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9255` → after: `L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8979) · [Before (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9255)

```diff
-               yd: Ck,
+               iW: Bh,
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9257` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8981) · [Before (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9257)

```diff
-                 (0, DS.q)(oX.Wb.Resize, 0, kk / Ck, ek / Ck, (0, DS.h)(Ck))
+                 (0, qV.w)(Vx.Kb.Resize, 0, hh / Bh, bh / Bh, (0, qV.j)(Bh))
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9260-L9261` → after: `L8984-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8984-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8984-L8985) · [Before (L9260-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9260-L9261)

```diff
-                 const ek = (0, vC.k)(kk);
-                 null !== ek && (0, DS.q)(oX.Wb.Resize, 0, ek.cssWidth, ek.cssHeight, (0, DS.h)(ek.renderScale))
+                 const bh = (0, yB.p)(hh);
+                 null !== bh && (0, qV.w)(Vx.Kb.Resize, 0, bh.cssWidth, bh.cssHeight, (0, qV.j)(bh.renderScale))
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9268` → after: `L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8992) · [Before (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9268)

```diff
-           nd = kk, Ck.e(286).then((() => Ck(39917))).then((ek => {
+           LW = hh, Bh.e(286).then((() => Bh(39579))).then((bh => {
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9274` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8998) · [Before (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9274)

```diff
-             console.warn(`${wV} the developer tools didn't load: no captures this session`, kk)
+             console.warn(`${xn} the developer tools didn't load: no captures this session`, hh)
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9276` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9000) · [Before (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9276)

```diff
-           const ek = "webgpu" === Qk && null !== (ae = null === Kk || void 0 === Kk || null === (qe = Kk.adapter) || void 0 === qe ? void 0 : qe.vendor) && void 0 !== ae ? ae : null;
+           const bh = "webgpu" === Hh && null !== (db = null === Th || void 0 === Th || null === (Ib = Th.adapter) || void 0 === Ib ? void 0 : Ib.vendor) && void 0 !== db ? db : null;
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9281` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9005) · [Before (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9281)

```diff
-             fallbackReason: null !== (be = null === Kk || void 0 === Kk ? void 0 : Kk.reason) && void 0 !== be ? be : null,
+             fallbackReason: null !== (Jb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Jb ? Jb : null,
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9285` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9009) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9285)

```diff
-             (0, Bo.A)(Qk, Uk, ek)
+             (0, Ak.J)(Hh, lh, bh)
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9287` → after: `L9011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9011) · [Before (L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9287)

```diff
-             (0, Bo.B)("start", Fe), console.error(`${wV} the quality steps didn't start`, Fe)
+             (0, Ak.K)("start", Eb), console.error(`${xn} the quality steps didn't start`, Eb)
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9294` → after: `L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9018) · [Before (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9294)

```diff
-         Me && console.warn(`${wV} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         ab && console.warn(`${xn} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9297` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9021) · [Before (L9297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9297)

```diff
-           const Sk = null !== (Xk = null === kk || void 0 === kk ? void 0 : kk.reason) && void 0 !== Xk ? Xk : "none";
+           const Vh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.reason) && void 0 !== xh ? xh : "none";
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9311-L9312` → after: `L9035-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9035-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9035-L9036) · [Before (L9311-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9311-L9312)

```diff
-         }(Kk, (0, KC.e)(), (0, JC.c)());
-         if ((0, Yo.n)("webgpuloss")) {
+         }(Th, (0, TB.m)(), (0, tB.c)());
+         if ((0, nk.m)("webgpuloss")) {
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9316-L9317` → after: `L9040-L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9040-L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9040-L9041) · [Before (L9316-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9316-L9317)

```diff
-             reason: null !== (ze = null === Kk || void 0 === Kk ? void 0 : Kk.reason) && void 0 !== ze ? ze : null,
-             source: null !== (he = null === Kk || void 0 === Kk ? void 0 : Kk.source) && void 0 !== he ? he : null,
+             reason: null !== (Fb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Fb ? Fb : null,
+             source: null !== (sb = null === Th || void 0 === Th ? void 0 : Th.source) && void 0 !== sb ? sb : null,
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9325-L9327` → after: `L9049-L9051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9049-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9049-L9051) · [Before (L9325-L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9325-L9327)

```diff
-         const De = "webgpu" === Qk || "webgl" === Qk && (vw.d || (0, Hw.s)());
-         if (PY = (0, de.i)(De ? Bk : null, De && null !== (wk = null === (ik = bV) || void 0 === ik ? void 0 : ik.pagePreviews().Wu) && void 0 !== wk ? wk : null, Le, XQ, Kk, De ? xY : null), Zu) return null;
-         if (we.reserveAtJoin((0, ET.h)(null !== Ce && void 0 !== Ce ? Ce : SS.j)), Bk.isStopped) return null;
+         const qb = "webgpu" === Hh || "webgl" === Hh && (ev.g || (0, jv.m)());
+         if (fo = (0, ob.f)(qb ? Mh : null, qb && null !== (Oh = null === (vh = Jn) || void 0 === vh ? void 0 : vh.pagePreviews().oH) && void 0 !== Oh ? Oh : null, gb, Bt, Th, qb ? Xo : null), pT) return null;
+         if (Ob.reserveAtJoin((0, qO.g)(null !== bb && void 0 !== bb ? bb : xV.l)), Mh.isStopped) return null;
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9329` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9053) · [Before (L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9329)

```diff
-             const kk = (0, sw.h)();
+             const hh = (0, qv.l)();
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9352` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9076) · [Before (L9352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9352)

```diff
-               yQ(Bk, Ru, "budget", !0, "animationFrame") && (iu.animationFrame(ZY, Bk.lastFrameKind, Ru), (0, xC.d)(Bk.lastFrameKind) && EQ() && (0, HC.g)(kk, UQ), YQ(Ru && Ju, kk), cu.frame(Bk.lastFrameKind, Ru && EQ(), kk), Au.frame(Bk.lastFrameKind, Ru && EQ()), (0, xC.b)(Bk.l … [truncated]
+               wt(Mh, CT, "budget", !0, "animationFrame") && (vT.animationFrame(Io, Mh.lastFrameKind, CT), (0, XB.k)(Mh.lastFrameKind) && ct() && (0, GB.g)(hh, lt), nt(CT && tT, hh), KT.frame(Mh.lastFrameKind, CT && ct(), hh), mT.frame(Mh.lastFrameKind, CT && ct()), (0, XB.d)(Mh.l … [truncated]
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9355-L9356` → after: `L9079-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9079-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9079-L9080) · [Before (L9355-L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9355-L9356)

```diff
-         requestAnimationFrame(te), Bk.warmBeforeJoin((0, cT.e)(null), yT.c.Home), 0 === ju && function(kk) {
-           if (kk.has("inputLog") && (0, wT.g)((kk => {
+         requestAnimationFrame(jb), Mh.warmBeforeJoin((0, XO.c)(null), mO.e.Home), 0 === NT && function(hh) {
+           if (hh.has("inputLog") && (0, kO.i)((hh => {
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9362` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9086) · [Before (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9362)

```diff
-               console.info(`${GT} input ${ek} ${Ck?"down":"up"} press ${Xk} at ${performance.now().toFixed(1)}`)
+               console.info(`${vO} input ${bh} ${Bh?"down":"up"} press ${xh} at ${performance.now().toFixed(1)}`)
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9404` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9128) · [Before (L9404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9404)

```diff
-         console.warn(`${wV} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, kk)
+         console.warn(`${xn} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, hh)
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9422` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9146) · [Before (L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9422)

```diff
-         if ((null === (Xk = this.held) || void 0 === Xk ? void 0 : Xk.module) === kk && (0, KX.cd)(this.held.files, ek)) return !1;
+         if ((null === (xh = this.held) || void 0 === xh ? void 0 : xh.module) === hh && (0, Tx.Wc)(this.held.files, bh)) return !1;
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9438` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9162) · [Before (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9438)

```diff
-                 ("error" === kk[ek] ? console.error : console.warn)(`Animation for the texture pack: ${kk[ek+1]}: ${kk[ek+2]}`)
+                 ("error" === hh[bh] ? console.error : console.warn)(`Animation for the texture pack: ${hh[bh+1]}: ${hh[bh+2]}`)
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9445-L9446` → after: `L9169-L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9169-L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9169-L9170) · [Before (L9445-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9445-L9446)

```diff
-           const Xk = (null !== (wk = this.deps.retryAfterMs) && void 0 !== wk ? wk : JX)[Ck];
-           return void 0 === Xk || ik instanceof PX || (0, QX.j)(kk) || setTimeout((() => {
+           const xh = (null !== (Oh = this.deps.retryAfterMs) && void 0 !== Oh ? Oh : tx)[Bh];
+           return void 0 === xh || vh instanceof fx || (0, Hx.h)(hh) || setTimeout((() => {
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9453` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9177) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9453)

```diff
-           return kk.yN(ek)
+           return hh.Sy(bh)
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9455` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9179) · [Before (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9455)

```diff
-           throw (0, QX.k)(kk, Ck), Ck
+           throw (0, Hx.l)(hh, Bh), Bh
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9463` → after: `L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9187) · [Before (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9463)

```diff
-         if (this.held = null, (null === ek || void 0 === ek ? void 0 : ek.module) === kk && !(0, QX.j)(kk)) try {
+         if (this.held = null, (null === bh || void 0 === bh ? void 0 : bh.module) === hh && !(0, Hx.h)(hh)) try {
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9468` → after: `L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9192) · [Before (L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9468)

```diff
-       compiler: VX.b,
+       compiler: Rx.e,
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9484` → after: `L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9208) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9484)

```diff
-           } = await Ck.e(160).then((() => Ck(56161)));
+           } = await Bh.e(160).then((() => Bh(56029)));
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9508-L9509` → after: `L9232-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9232-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9232-L9233) · [Before (L9508-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9508-L9509)

```diff
-       BY = null, bQ(), (0, xS.d)();
-       const uk = (0, QS.nb)("wasm", VJ);
+       uo = null, Jt(), (0, XV.g)();
+       const Wh = (0, HV.hb)("wasm", nf);
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9517` → after: `L9241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9241) · [Before (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9517)

```diff
-           kind: "ik"
+           kind: "Zh"
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9522` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9246) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9522)

```diff
-         if (Qk = performance.now(), !Vk()) GJ(null !== (Pk = null === (xk = kk.target.session) || void 0 === xk ? void 0 : xk.gameNameWithVariation) && void 0 !== Pk ? Pk : null);
+         if (Hh = performance.now(), !Rh()) Rf(null !== (fh = null === (Xh = hh.target.session) || void 0 === Xh ? void 0 : Xh.gameNameWithVariation) && void 0 !== fh ? fh : null);
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9529` → after: `L9253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9253) · [Before (L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9529)

```diff
-             kind: "ik"
+             kind: "Zh"
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9535` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9259) · [Before (L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9535)

```diff
-           Ek(), kk || ak || null !== Zk && "ok" !== Zk || (ak = !0, (0, Jk.cb)("wasm_boot_wait", performance.now(), `${fk}:${ek()}:${(0,Ak.i)()}`)), rk++;
+           zh(), hh || dh || null !== ph && "ok" !== ph || (dh = !0, (0, th.rb)("wasm_boot_wait", performance.now(), `${Lh}:${bh()}:${(0,mh.f)()}`)), Sh++;
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9540` → after: `L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9264) · [Before (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9540)

```diff
-         }(sV, se.i), null === Gk || void 0 === Gk || Gk.addEventListener("abort", wk, {
+         }(cn, cb.j), null === Zh || void 0 === Zh || Zh.addEventListener("abort", Oh, {
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9550` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9274) · [Before (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9550)

```diff
-             if (yk.d.markGameEngineConstructed(), nk) return;
+             if (wh.c.markGameEngineConstructed(), Qh) return;
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9552-L9554` → after: `L9276-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9276-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9276-L9278) · [Before (L9552-L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9552-L9554)

```diff
-             const Xk = Math.max(kk, null !== (ek = Rk) && void 0 !== ek ? ek : kk);
-             (0, Uk.f)("ready", Math.max(0, (null !== (Ck = lk) && void 0 !== Ck ? Ck : Xk) - Xk) / 1e3)
-           }(Sk), Vk() || (null !== lk && null !== pk ? (0, Jk.cb)("wasm_core_ready", pk) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), kk.target.session && kY(kk.target.session.gameNameWithVariation)), await Xk, !ek() && !Vk()) null === … [truncated]
+             const xh = Math.max(hh, null !== (bh = Ch) && void 0 !== bh ? bh : hh);
+             (0, lh.f)("ready", Math.max(0, (null !== (Bh = ih) && void 0 !== Bh ? Bh : xh) - xh) / 1e3)
+           }(Vh), Rh() || (null !== ih && null !== Yh ? (0, th.rb)("wasm_core_ready", Yh) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), hh.target.session && un(hh.target.session.gameNameWithVariation)), await xh, !bh() && !Rh()) null === … [truncated]
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9556` → after: `L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9280) · [Before (L9556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9556)

```diff
-           kind: "ik"
+           kind: "Zh"
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9571` → after: `L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9295) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9571)

```diff
-             uk = null !== (ek = null === (Ck = kk.session) || void 0 === Ck ? void 0 : Ck.gameNameWithVariation) && void 0 !== ek ? ek : null;
+             Wh = null !== (bh = null === (Bh = hh.session) || void 0 === Bh ? void 0 : Bh.gameNameWithVariation) && void 0 !== bh ? bh : null;
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9577` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9301) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9577)

```diff
-             (0, TC.p)(dk, (0, TC.h)(Sk))
+             (0, kB.m)(oh, (0, kB.i)(Vh))
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9586-L9588` → after: `L9310-L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9310-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9310-L9312) · [Before (L9586-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9586-L9588)

```diff
-             const Ck = (0, cT.e)(null !== (Qk = null === (Pk = kk.session) || void 0 === Pk ? void 0 : Pk.gameNameWithVariation) && void 0 !== Qk ? Qk : null);
-             let Xk = Ou(null !== (xk = null === wk || void 0 === wk ? void 0 : wk.answered()) && void 0 !== xk ? xk : null);
-             if (ek.warmBeforeJoin(Ck, yT.c.Play, Xk), kk.session && null !== PY) {
+             const Bh = (0, XO.c)(null !== (Hh = null === (fh = hh.session) || void 0 === fh ? void 0 : fh.gameNameWithVariation) && void 0 !== Hh ? Hh : null);
+             let xh = rT(null !== (Xh = null === Oh || void 0 === Oh ? void 0 : Oh.answered()) && void 0 !== Xh ? Xh : null);
+             if (bh.warmBeforeJoin(Bh, mO.e.Play, xh), hh.session && null !== fo) {
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9590` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9314) · [Before (L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9590)

```diff
-               if ((0, Yo.n)("webgpuloss")) {
+               if ((0, nk.m)("webgpuloss")) {
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9595` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9319) · [Before (L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9595)

```diff
-               if (null !== ek) throw new de.e(ek)
+               if (null !== bh) throw new ob.b(bh)
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9598-L9599` → after: `L9322-L9323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9322-L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9322-L9323) · [Before (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9598-L9599)

```diff
-               flagOn: (0, lS.i)(),
-               forced: (0, lS.j)(),
+               flagOn: (0, iV.j)(),
+               forced: (0, iV.m)(),
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9603-L9605` → after: `L9327-L9329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9327-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9327-L9329) · [Before (L9603-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9603-L9605)

```diff
-               debug: (0, lS.g)(),
-               tier: (0, lS.l)(),
-               armB: (0, lS.e)()
+               debug: (0, iV.h)(),
+               tier: (0, iV.q)(),
+               armB: (0, iV.d)()
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9609-L9610` → after: `L9333-L9334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9333-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9333-L9334) · [Before (L9609-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9609-L9610)

```diff
-             }] = await Fu((0, eC.e)(Promise.all([(0, ee.g)(ek), Nu(kk), null === ik || void 0 === ik ? void 0 : ik(), hu(), cY()]), dk.signal), dk.signal);
-             (0, Jk.cb)("wasm_join_ready", performance.now());
+             }] = await ET((0, hB.b)(Promise.all([(0, hb.j)(bh), AT(hh), null === vh || void 0 === vh ? void 0 : vh(), sT(), Ko()]), oh.signal), oh.signal);
+             (0, th.rb)("wasm_join_ready", performance.now());
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9624` → after: `L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9348) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9624)

```diff
-               uk = (0, eC.h)(dk.signal),
+               Wh = (0, hB.d)(oh.signal),
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9630` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9354) · [Before (L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9630)

```diff
-                   NY === dk && Sk !== Xk && (Xk = Sk, ek.warmBeforeJoin(Ck, yT.c.Play, Sk))
+                   Eo === oh && Vh !== xh && (xh = Vh, bh.warmBeforeJoin(Bh, mO.e.Play, Vh))
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9641` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9365) · [Before (L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9641)

```diff
-                   return void 0 === ek ? kk : gu(new Xe.d(kk.message, kk.stage, ek.code, null, kk.socketOpened), kk)
+                   return void 0 === bh ? hh : UT(new Bb.d(hh.message, hh.stage, bh.code, null, hh.socketOpened), hh)
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9645` → after: `L9369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9369) · [Before (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9645)

```diff
-             iK(pk), (0, Sw.b)().join(), null === (Ak = eY) || void 0 === Ak || Ak.newGame();
+             vH(Yh), (0, Bv.e)().join(), null === (mh = ho) || void 0 === mh || mh.newGame();
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9653-L9654` → after: `L9377-L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9377-L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377-L9378) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9653-L9654)

```diff
-                 game: null !== (Ck = null === Sk || void 0 === Sk ? void 0 : Sk.gameNameWithVariation) && void 0 !== Ck ? Ck : kk.roomName,
-                 lobby: String(null !== Tk && void 0 !== Tk ? Tk : null),
+                 game: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.gameNameWithVariation) && void 0 !== Bh ? Bh : hh.roomName,
+                 lobby: String(null !== kh && void 0 !== kh ? kh : null),
```
